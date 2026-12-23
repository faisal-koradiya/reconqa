#!/usr/bin/env node
// One-page test summary for people who don't read test cases: counted from the cases files, run reports and bug
// drafts. No AI, no verdict; nothing is sent.
//   node test-summary.mjs --project <dir> [--title "Release 4.2"] [--since YYYY-MM-DD] [<cases.md> ...]
// --since: only cases checked, runs and bugs from that day on. Writes <output.reports>/test-summary-<date>.md and .html.
// Exit 0 = written, 1 = nothing to report, or refused (a secret or real email in the text), 2 = usage/config.
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { load, looksSecret, looksAssignedSecret } from './lib/kit.mjs';
import { kbContext } from './lib/kb.mjs';
import { sensitive } from './lib/import.mjs';
import { parseCases } from './check-cases.mjs';
import { parseRun } from './check-run.mjs';
import { findings } from './summary.mjs';
import { stripSummary } from './lib/summary-block.mjs';
import { isMain, inside, relPath } from './lib/paths.mjs';
import { today } from './lib/today.mjs';

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const short = (s, max = 180) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length <= max ? t : `${t.slice(0, max).replace(/\s+\S*$/, '')} …`; };
const listed = (text, name) => (text.match(new RegExp(`^##\\s+${name}[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|(?![\\s\\S]))`, 'im'))?.[1] ?? '').split('\n').filter((l) => /^\s*[-*]\s+\S/.test(l)).map((l) => l.replace(/^\s*[-*]\s+/, '').trim());

// files: [{ file, text }] for cases, runs and bugs; fixed: Set of bug files the known-issues lists call fixed.
// missed: missed-bug reports (/reconqa:missed-bug); the ones that are still in the app count as open.
export function collect({ cases, runs, bugs, missed = [], fixed = new Set() }) {
  const parsed = runs.map((r) => ({ file: r.file, ...parseRun(r.text) })).sort((a, b) => (a.header.date ?? '').localeCompare(b.header.date ?? '') || a.file.localeCompare(b.file));
  const tickets = cases.map(({ file, text: raw }) => {
    const text = stripSummary(raw.replace(/\r\n?/g, '\n')), ks = parseCases(text), f = findings(text);
    const mine = parsed.filter((r) => (r.header.cases ?? '').replace(/[`[\]]/g, '').split(/[\s(]/)[0].split('/').pop() === file.split('/').pop());
    const last = new Map();
    for (const r of mine) for (const s of r.summary) if (s.result !== 'not run' || !last.has(s.id)) last.set(s.id, { ...s, date: r.header.date, version: r.header.version });
    const n = { passed: 0, failed: 0, blocked: 0, 'not run': 0 };
    for (const k of ks) n[last.get(k.id)?.result ?? 'not run']++;
    return {
      file, title: (text.match(/^#\s+(?:Test cases:\s*)?(.+)$/m)?.[1] ?? file.split('/').pop().replace(/\.md$/, '')).trim(),
      checked: text.match(/Checked live:\s*([\d-]+)/)?.[1] ?? null, cases: ks.length, n,
      failed: ks.filter((k) => last.get(k.id)?.result === 'failed').map((k) => ({ id: k.id, title: k.title, note: last.get(k.id).note })),
      blocked: ks.filter((k) => last.get(k.id)?.result === 'blocked').map((k) => ({ id: k.id, title: k.title, note: last.get(k.id).note })),
      expected: ks.filter((k) => !['failed', 'passed'].includes(last.get(k.id)?.result) && k.rows.some((r) => /currently fails/i.test(r.expected))).map((k) => ({ id: k.id, title: k.title })),
      runs: [...new Set([...last.values()].filter((x) => x.result !== 'not run').map((x) => `${x.date}${x.version && !/not shown/i.test(x.version) ? `, version ${x.version}` : ''}`))],
      versions: [...new Set([...last.values()].map((x) => x.version).filter((v) => v && !/not shown/i.test(v)))],
      questions: f.questions.filter((q) => !q.bug), likely: [...f.questions.filter((q) => q.bug).map((q) => q.app || q.ticket), ...f.bugs],
      notChecked: listed(text, 'Not checked').filter((l) => !/^(none|nothing)\b/i.test(l)),
    };
  }).filter((t) => t.cases);
  const open = bugs.filter((b) => !fixed.has(b.file)).map((b) => ({
    file: b.file, title: (b.text.match(/^#\s+(.+)$/m)?.[1] ?? b.file).trim(), severity: b.text.match(/\*\*Severity:\*\*\s*([^·\n]+)/)?.[1].trim() ?? '?', filed: /^Filed:\s*\S/m.test(b.text),
  }));
  const escaped = missed.filter((m) => /^Still there:/m.test(m.text)).map((m) => ({ id: m.text.match(/\*\*Bug:\*\*\s*([^\s·]+)/)?.[1] ?? '?', title: (m.text.match(/^#\s+(?:Missed bug:\s*)?(.+)$/m)?.[1] ?? m.file).trim() }));
  return { tickets, bugs: open, escaped, fixed: bugs.length - open.length };
}

export function toMarkdown(d, { title = '', date, scale = [] } = {}) {
  const sum = (f) => d.tickets.reduce((s, t) => s + f(t), 0), T = d.tickets;
  const cases = sum((t) => t.cases), ran = cases - sum((t) => t.n['not run']);
  const cell = (s) => short(s, 120).replace(/\|/g, '/');
  const rank = (b) => { const i = scale.indexOf(b.severity); return i < 0 ? 99 : i; };
  const bugs = [...d.bugs].sort((a, b) => rank(a) - rank(b));
  const out = [`# Test summary${title ? `: ${title}` : ''}`, '', `${date} · ${plural(T.length, 'ticket')} · made from the team's test files, nothing added`, '',
    `**${ran} of ${cases} test cases run: ${sum((t) => t.n.passed)} passed, ${sum((t) => t.n.failed)} failed, ${sum((t) => t.n.blocked)} blocked. ${cases - ran} not run yet.**`,
    `**${plural(bugs.length, 'written-up bug')} open, ${plural(sum((t) => t.likely.length), 'more finding')} that may be ${sum((t) => t.likely.length) === 1 ? 'a bug' : 'bugs'}, ${plural(sum((t) => t.questions.length), 'question')} for the team.${d.escaped?.length ? ` ${plural(d.escaped.length, 'bug')} that reached users ${d.escaped.length === 1 ? 'is' : 'are'} still in the app.` : ''}**`, ''];
  const first = [];
  for (const e of d.escaped ?? []) first.push(`Reached users and still in the app when last checked: ${e.id} ${short(e.title, 140)}`);
  for (const t of T) for (const f of t.failed) first.push(`Failed: ${f.id} ${short(f.title, 90)} (${t.title})${f.note ? `: ${short(f.note, 140)}` : ''}`);
  for (const t of T) for (const f of t.expected) first.push(`Expected to fail, not run yet: ${f.id} ${short(f.title, 90)} (${t.title})`);
  for (const t of T) for (const l of t.likely) first.push(`May be a bug (${t.title}): ${short(l)}`);
  for (const t of T) for (const f of t.blocked) first.push(`Could not be tested: ${f.id} ${short(f.title, 90)}${f.note ? `: ${short(f.note, 140)}` : ''}`);
  out.push('## Look at this first', '');
  if (!first.length && bugs.length) first.push('No failed or blocked case; see the open bugs below.');
  out.push(...(first.length ? first.slice(0, 12).map((l) => `- ${l}`) : ['- The test files show no failed or blocked case and no open bug.']));
  if (first.length > 12) out.push(`- … and ${first.length - 12} more in the cases files.`);
  out.push('', '## By ticket', '', '| Ticket | Cases | Passed | Failed | Blocked | Not run | Questions | Last run |', '|---|---|---|---|---|---|---|---|',
    ...T.map((t) => `| ${cell(t.title)} | ${t.cases} | ${t.n.passed} | ${t.n.failed} | ${t.n.blocked} | ${t.n['not run']} | ${t.questions.length} | ${t.runs.at(-1) ? cell(t.runs.at(-1)) : 'never'} |`));
  const mixed = T.filter((t) => t.versions.length > 1);
  if (mixed.length) out.push('', `Results come from different app versions for: ${mixed.map((t) => `${t.title} (${t.versions.join(', ')})`).join('; ')}. An older pass may no longer be true.`);
  if (bugs.length) out.push('', '## Open bugs', '', '| Severity | Bug | In the tracker |', '|---|---|---|', ...bugs.map((b) => `| ${cell(b.severity)} | ${cell(b.title)} | ${b.filed ? 'yes' : 'not yet'} |`));
  if (d.fixed) out.push('', `${plural(d.fixed, 'earlier bug')} marked as fixed.`);
  const qs = T.flatMap((t) => t.questions.map((q) => `- ${t.title}: ${short(q.cells.at(-1) || q.ticket)}`));
  if (qs.length) out.push('', '## Questions the team has to answer', '', ...qs, '', 'Some may be answered already; the files don\'t show that.');
  const gaps = [...T.filter((t) => t.n['not run']).map((t) => `- ${t.title}: ${t.n['not run'] === t.cases ? `none of its ${plural(t.cases, 'case')} was run` : `${plural(t.n['not run'], 'case')} not run`}`), ...T.flatMap((t) => t.notChecked.map((l) => `- ${t.title}: ${short(l)}`))];
  out.push('', '## Not tested', '', ...(gaps.length ? gaps : ['- Nothing listed in the test files.']), '- Anything that has no cases file here.');
  out.push('', '---', '*Counted by ReconQA from the test files. It gives no verdict: whether to release is the team\'s decision.*', '');
  return out.join('\n');
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Only the Markdown that toMarkdown writes: headings, bold lines, lists, tables, one footer line.
export function toHtml(md) {
  const lines = md.split('\n'), out = []; let list = false, table = false, head = false;
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  for (const l of lines) {
    if (list && !l.startsWith('- ')) { out.push('</ul>'); list = false; }
    if (table && !l.startsWith('|')) { out.push('</tbody></table></div>'); table = false; }
    if (l.startsWith('# ')) out.push(`<h1>${inline(l.slice(2))}</h1>`);
    else if (l.startsWith('## ')) out.push(`<h2>${inline(l.slice(3))}</h2>`);
    else if (l.startsWith('- ')) { if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${inline(l.slice(2))}</li>`); }
    else if (/^\|[-|]+\|$/.test(l)) continue;
    else if (l.startsWith('|')) {
      const cs = l.slice(1, -1).split('|').map((c) => inline(c.trim())); head = !table;
      if (head) { out.push('<div class="wide"><table><thead>'); table = true; }
      out.push(`<tr>${cs.map((c) => (head ? `<th scope="col">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`); if (head) out.push('</thead><tbody>');
    } else if (l === '---') out.push('<hr>');
    else if (l.trim()) out.push(`<p>${inline(l.replace(/^\*(?!\*)(.+)\*$/, '$1'))}</p>`);
  }
  if (list) out.push('</ul>'); if (table) out.push('</tbody></table></div>');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>${esc(md.match(/^# (.+)$/m)?.[1] ?? 'Test summary')}</title>
<style>
:root{--bg:#fff;--ink:#1c2430;--soft:#5a6676;--line:#dde2e9;--head:#f3f5f8}
@media (prefers-color-scheme:dark){:root{--bg:#12161c;--ink:#e8ecf1;--soft:#a3aebc;--line:#303946;--head:#1b212a}}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:900px;margin:0 auto;padding:32px 16px 56px;overflow-wrap:anywhere}
h1{font-size:1.7rem;line-height:1.25;margin:0 0 4px}h1+p{color:var(--soft);margin:0 0 20px}h2{font-size:1.15rem;margin:32px 0 8px}p{margin:6px 0}ul{margin:0;padding-left:20px}li{margin:4px 0}
.wide{overflow-x:auto}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}th{background:var(--head);font-weight:600}
hr{border:0;border-top:1px solid var(--line);margin:32px 0 12px}hr+p{color:var(--soft);font-size:.9rem}
@media print{:root{--bg:#fff;--ink:#000;--soft:#444;--line:#bbb;--head:#eee}main{padding:0;max-width:none}h2{break-after:avoid}tr,li{break-inside:avoid}}
</style></head><body><main>
${out.join('\n')}
</main></body></html>
`;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2); const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
  const project = opt('--project') ?? '.', title = opt('--title') ?? '', since = opt('--since');
  if ((since !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(since)) || args.some((a) => !a.endsWith('.md'))) { console.error('usage: test-summary.mjs --project <dir> [--title "…"] [--since YYYY-MM-DD] [<cases.md> ...]'); process.exit(2); }
  const { config, errors } = load(project);
  if (errors.length) { console.error('Config has errors; run the validator first.'); process.exit(2); }
  const o = config.output ?? {}, dirOf = (k, d) => resolve(project, o[k] ?? d);
  const read = (f) => ({ file: relPath(project, f), text: readFileSync(f, 'utf8') });
  const all = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => read(join(dir, f))) : []);
  for (const a of args) if (!inside(project, resolve(a)) || !existsSync(a)) { console.error(`not found in the project: ${a}`); process.exit(2); }
  const day = (t, re) => t.match(re)?.[1] ?? null, late = (d) => !since || !d || d >= since;
  const cases = (args.length ? args.map((a) => read(resolve(a))) : all(dirOf('cases', 'qa/cases'))).filter((f) => late(day(f.text, /Checked live:\s*(\d{4}-\d{2}-\d{2})/)));
  const runs = all(dirOf('runs', 'qa/runs')).filter((f) => late(day(f.text, /\*\*Date:\*\*\s*(\d{4}-\d{2}-\d{2})/)));
  const bugs = all(dirOf('bugs', 'qa/bugs')).filter((f) => late(day(f.text, /Reproduced:[^\n]*?(\d{4}-\d{2}-\d{2})/)));
  const missed = all(dirOf('reports', 'qa/reports')).filter((f) => /(^|\/)missed-[^/]*\.md$/.test(f.file));
  const ctx = kbContext(project, config), fixed = new Set();
  if (existsSync(ctx.root)) for (const d of readdirSync(ctx.root, { withFileTypes: true }).filter((x) => x.isDirectory())) {
    const f = join(ctx.root, d.name, 'known-issues.md'); if (!existsSync(f)) continue;
    for (const e of readFileSync(f, 'utf8').split(/^## /m)) { const b = e.match(/\[src: bug:([^\]\s]+)\]/)?.[1]; if (b && /^- Status:\s*(fixed|wont-fix)/m.test(e)) fixed.add(b); }
  }
  const d = collect({ cases, runs, bugs, missed, fixed });
  if (!d.tickets.length) { console.error('No cases files to report on. Write some with /reconqa:write-cases.'); process.exit(1); }
  const date = today(), md = toMarkdown(d, { title, date, scale: config.bugs?.severity_scale ?? [] });
  // Meant to be passed on, so it is checked like anything that leaves the computer.
  const bad = md.split('\n').find((s) => looksSecret(s) || looksAssignedSecret(s) || sensitive(s, ctx.testDomain).length);
  if (bad) { console.error('refused: a text in the test files holds something like a password, a token or a real email address. Remove it there first.'); process.exit(1); }
  const dir = dirOf('reports', 'qa/reports'), base = join(dir, `test-summary-${date}`);
  if (!inside(project, base)) { console.error('refused: output.reports is outside the project'); process.exit(2); }
  mkdirSync(dir, { recursive: true }); writeFileSync(`${base}.md`, md); writeFileSync(`${base}.html`, toHtml(md));
  console.log(md.split('\n## By ticket')[0].trim());
  console.log(`\nwrote ${relPath(project, base)}.md and .html (${plural(d.tickets.length, 'ticket')}). Nothing was sent. Read it before you pass it on.`);
}
