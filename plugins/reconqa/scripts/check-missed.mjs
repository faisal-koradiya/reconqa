#!/usr/bin/env node
// Checks a missed-bug report (/reconqa:missed-bug): one clear reason, seen in the app or an honest "no", and a real
// change: a case that exists and a risk that exists.
//   node check-missed.mjs --project <dir> <report.md>
// Exit 0 = complete, 1 = problems, 2 = usage/config.
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { load } from './lib/kit.mjs';
import { kbContext } from './lib/kb.mjs';
import { parseCases } from './check-cases.mjs';
import { sensitive } from '../hooks/lib/gate-core.mjs';
import { isMain, inside } from './lib/paths.mjs';

export const REASONS = ['no rule in the ticket', 'rule known, no case', 'case existed, not run', 'case existed, too weak', 'seen, not reported', 'other data or state', 'other device, role or setting', 'came later', 'unknown'];
const SECTIONS = ['What went wrong', 'In the app now', 'What we had', 'Why it was missed', 'What changes'];

export function checkMissed(md, { project = '.', ctx = null, testDomain } = {}) {
  const text = md.replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, ''), p = [];
  const head = (n) => text.match(new RegExp(`\\*\\*${n}:\\*\\*\\s*([^·\\n]+)`))?.[1].trim();
  const section = (n) => text.match(new RegExp(`^## ${n}\\s*$([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'))?.[1].trim();
  if (!/^# Missed bug: \S/m.test(text)) p.push('the first line must be "# Missed bug: <what is wrong, where>"');
  for (const n of ['Bug', 'Found by', 'Date']) if (!head(n)) p.push(`header: **${n}:** is missing`);
  const why = head('Reason');
  if (!REASONS.includes(why)) p.push(`header: **Reason:** must be one of: ${REASONS.join(' | ')}`);
  for (const s of SECTIONS) if (!section(s)) p.push(`"## ${s}" is missing or empty`);
  const app = section('In the app now') ?? '';
  if (app && !/^(Still there|Not there any more|Not checked):/m.test(app)) p.push('"In the app now" must start a line with "Still there:", "Not there any more:" or "Not checked:" and say what was done');
  if (/^Still there:/m.test(app) && !/\.(png|jpe?g|webp)\b/i.test(app)) p.push('"Still there:" needs a screenshot');
  for (const m of app.matchAll(/(?:^|[\s,;(`[])((?:[\w.-]+\/)*[\w.-]+\.(?:png|jpe?g|webp))(?=$|[\s,;)`\]])/gim)) if (!existsSync(resolve(project, m[1]))) p.push(`screenshot not found: ${m[1]}`);
  const ch = section('What changes') ?? '';
  const c = ch.match(/^- Case: (\S+) in (\S+\.md)\b/m), r = ch.match(/^- Risk: (\S+)\/(R\d+)\b/m);
  if (ch && !c && !/^- Case: none, because \S/m.test(ch)) p.push('"What changes" needs "- Case: <id> in <file>.md" (or "- Case: none, because …")');
  if (c) {
    const f = resolve(project, c[2]);
    if (!inside(project, f) || !existsSync(f)) p.push(`${c[2]} does not exist`);
    else if (!parseCases(readFileSync(f, 'utf8')).some((k) => k.id === c[1])) p.push(`${c[1]} is not in ${c[2]}`);
  }
  if (ch && !r && !/^- Risk: none, because \S/m.test(ch)) p.push('"What changes" needs "- Risk: <feature>/R<n>" (or "- Risk: none, because …")');
  if (r && ctx) {
    const f = r[1] === 'cross-area' ? join(ctx.root, 'risks.md') : join(ctx.root, r[1], 'risks.md');
    if (!existsSync(f) || !new RegExp(`^- ${r[2]}\\b`, 'm').test(readFileSync(f, 'utf8'))) p.push(`${r[1]}/${r[2]} is not in the knowledge base (kb.mjs add-risk)`);
  }
  if (/\{\{|<[a-z][^>\n]*…[^>\n]*>/i.test(text)) p.push('template text is left in the report');
  const leak = sensitive({ text }, testDomain);
  if (leak) p.push(`privacy: ${leak}`);
  return p;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2); const pi = args.indexOf('--project'); const project = pi >= 0 ? args.splice(pi, 2)[1] : '.';
  if (!args[0]?.endsWith('.md') || !existsSync(args[0])) { console.error('usage: check-missed.mjs --project <dir> <report.md>'); process.exit(2); }
  const { config, errors } = load(project);
  if (errors.length) { console.error('Config has errors; run the validator first.'); process.exit(2); }
  const p = checkMissed(readFileSync(args[0], 'utf8'), { project, ctx: kbContext(project, config), testDomain: config.app?.test_data?.email_domain });
  for (const x of p) console.log(`- ${x}`);
  console.log(p.length ? `${p.length} problem(s)` : 'Missed-bug report complete.');
  process.exit(p.length ? 1 : 0);
}
