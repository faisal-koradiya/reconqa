#!/usr/bin/env node
// Puts a short "## Summary" at the top of a cases file: how many questions, likely bugs and cases, and
// what to do next. Everything is counted and copied from the file itself, so nothing here is invented and
// no AI is used. Run it after check-cases passes; running it again replaces the old summary.
//   node summary.mjs <cases.md> [--check]      --check: only say whether the summary is up to date
// Exit 0 = written or up to date, 1 = no cases, or (--check) missing or out of date, 2 = usage.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { acList, parseCases, mismatchRows } from './check-cases.mjs';
import { isMain, inside, realPath, relPath } from './lib/paths.mjs';
import { START, END, stripSummary } from './lib/summary-block.mjs';

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const section = (text, name) => (text.match(new RegExp(`^##\\s+${name}[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|(?![\\s\\S]))`, 'im'))?.[1] ?? '');
const items = (s) => s.split('\n').filter((l) => /^\s*[-*]\s+\S/.test(l)).map((l) => l.replace(/^\s*[-*]\s+/, '').trim());
// Whole sentences where they fit, else a cut at a word with "…".
const short = (s, max = 220) => (s.length <= max ? s : `${s.slice(0, max).replace(/\s+\S*$/, '')} …`);

const isBug = (s) => /likely defect/i.test(s) && !/\b(?:not|no) (?:a )?likely defect/i.test(s);
// The row's own question: its last cell, unless that is the kind or one of the two sides.
const asks = (r) => { const q = r.cells.at(-1) ?? ''; return /[\p{L}\p{N}]/u.test(q) && ![r.label, r.ticket.toLowerCase(), r.app.toLowerCase()].includes(q.toLowerCase()); };
// What the team has to look at. A row with a question stays a question, also when it may be a bug (`bug: true`);
// `bugs` holds the likely bugs nobody is asked about: rows without a question, and those from "Also seen".
export function findings(text) {
  const rows = mismatchRows(text).map((r) => ({ ...r, bug: isBug(r.label) }));
  return {
    questions: rows.filter((r) => !r.bug || asks(r)),
    bugs: [...rows.filter((r) => r.bug && !asks(r)).map((r) => r.app || r.ticket), ...items(section(text, 'Also seen')).filter(isBug)],
  };
}

export function buildSummary(md) {
  const text = stripSummary(md.replace(/\r\n?/g, '\n'));
  const cases = parseCases(text);
  if (!cases.length) return null;
  const { questions, bugs } = findings(text);
  const likely = bugs.length + questions.filter((r) => r.bug).length;
  const failing = cases.filter((k) => k.rows.some((r) => /currently fails/i.test(r.expected))).length;
  const covered = items(section(text, 'Already covered'));
  const update = covered.filter((l) => /:\s*update\b/i.test(l)).length;
  const reuse = covered.filter((l) => /:\s*reuse\b/i.test(l)).length;
  const old = [reuse && `${reuse} to reuse`, update && `${update} to update`].filter(Boolean).join(', ');

  const notChecked = new Set([...items(section(text, 'Not checked')).flatMap((l) => acList(l.split(/:\s/)[0])), ...mismatchRows(text).filter((r) => /^open\b/.test(r.label)).flatMap((r) => acList(r.ticket))]).size;
  const head = [questions.length ? plural(questions.length, 'question') + ' for the team' : 'No open questions', likely ? plural(likely, 'likely bug') : null,
    plural(cases.length, 'test case') + (failing ? ` (${failing} expected to fail today)` : ''),
    notChecked ? `${plural(notChecked, 'criterion', 'criteria')} not checked` : null,
    reuse + update ? `${plural(reuse + update, 'old case')} (${old})` : null].filter(Boolean);
  const out = [START, '## Summary', '', `**${head.join(' · ')}**`, ''];
  let n = 0;
  if (questions.length) {
    out.push(`${++n}. **Ask your team:**`);
    // Likely bugs first: they matter most.
    for (const r of [...questions.filter((x) => x.bug), ...questions.filter((x) => !x.bug)]) {
      const q = r.cells.at(-1) || r.ticket;
      // The question alone ("Which wording is correct?") says nothing: give both sides with it.
      out.push(`   - ${r.bug ? '**May be a bug.** ' : ''}Ticket: ${short(r.ticket, 120)} **App:** ${short(r.app || 'nothing seen', 120)} **→ ${short(q)}**`);
    }
  }
  if (bugs.length) { out.push(`${++n}. **Also look at these, they may be bugs:**`); for (const b of bugs) out.push(`   - ${short(b)}`); }
  if (notChecked) out.push(`${++n}. **Not checked:** ${plural(notChecked, 'criterion', 'criteria')}. The reasons are under "Not checked, and why".`);
  if (update) out.push(`${++n}. **Update ${plural(update, 'old case')}:** see "Already covered".`);
  out.push(`${++n}. **Run the test cases** with \`/reconqa:run-cases\`.`, '', END);
  return out.join('\n');
}

// After the header lines, before the first section or case.
export function withSummary(md) {
  const eol = md.includes('\r\n') ? '\r\n' : '\n';
  const text = stripSummary(md.replace(/\r\n?/g, '\n'));
  const block = buildSummary(text);
  if (!block) return null;
  const at = text.search(/^#{2,3}\s/m);
  return `${text.slice(0, at).trimEnd()}\n\n${block}\n\n${text.slice(at)}`.replace(/\n/g, eol);
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2); const check = args.includes('--check');
  const file = args.find((a) => !a.startsWith('--'));
  if (!file || !file.endsWith('.md')) { console.error('usage: summary.mjs <cases.md> [--check]'); process.exit(2); }
  const dest = resolve(file);
  if (!inside(process.cwd(), dest) || relPath(realPath(process.cwd()), realPath(dest)).split('/').some((p) => p === '.reconqa' || p === 'kb')) {
    console.error(`refused: ${dest} (give a cases file inside the project)`); process.exit(2);
  }
  const md = readFileSync(dest, 'utf8'); const next = withSummary(md);
  if (!next) { console.error('no cases found (each case starts with "### <id> <title>")'); process.exit(1); }
  if (check) { console.log(next === md ? 'summary is up to date' : 'summary is missing or out of date'); process.exit(next === md ? 0 : 1); }
  if (next !== md) writeFileSync(dest, next);
  console.log(buildSummary(md).split('\n').slice(3, -2).join('\n').trim());
}
