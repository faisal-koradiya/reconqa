#!/usr/bin/env node
// Makes the CSV copy of a steps-table cases file (layout: templates/cases.csv.md), so the model does not
// write every case twice. Run it after check-cases passes; re-run it after any later edit of the .md.
//   node cases-csv.mjs <cases.md> [--out <file.csv>]      (default: same name, .csv)
// Exit 0 = written, 1 = no cases found or a case without steps.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { looksSecret } from './lib/kit.mjs';
import { isMain, inside, realPath, relPath } from './lib/paths.mjs';

const HEADER = ['id', 'title', 'priority', 'area', 'preconditions', 'step_no', 'step', 'expected', 'source'];
// A cell starting with = + - @ (or a tab/CR) runs as a formula in spreadsheets: prefix it with '.
const q = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const cells = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));

export function casesToCsv(md) {
  const text = md.replace(/\r\n?/g, '\n');
  const head = text.match(/^Ticket:\s*([^·\n]+?)\s*·\s*Atlas:\s*([^·\n]+?)\s*(?:·|$)/m);
  const source = head ? `${head[1].trim()} + ${head[2].trim()}` : '';
  const problems = [];
  const out = [HEADER.join(',')];
  // A case ends at the next section: the numbered rows of "## Mismatches" are not steps of the last case.
  const blocks = text.split(/^### /m).slice(1).map((b) => b.split(/^#{1,2}\s/m)[0]);
  let n = 0;
  for (const b of blocks) {
    const first = b.split('\n')[0].trim();
    const m = first.match(/^(\S+)\s+(.+)$/);
    if (!m) continue;
    const [, id, title] = m;
    const field = (name) => (b.match(new RegExp(`\\*\\*${name}:\\*\\*\\s*([^·\\n]+)`))?.[1] ?? '').trim();
    const steps = b.split('\n').filter((l) => /^\|\s*\d+\s*\|/.test(l)).map(cells);
    if (!steps.length) { problems.push(`${id}: no step rows (| 1 | step | expected |)`); continue; }
    const secret = [title, field('Preconditions'), ...steps.flat()].find((c) => looksSecret(c) || /\b(password|passwd|token|secret)\s*[:=]\s*\S/i.test(c));
    if (secret) { problems.push(`${id}: a cell looks like a password or token; remove it from the cases file first`); continue; }
    n++;
    steps.forEach((s, i) => {
      const caseCols = i === 0 ? [id, title, field('Priority'), field('Area'), field('Preconditions')] : ['', '', '', '', ''];
      out.push([...caseCols, s[0], s[1] ?? '', s[2] ?? '', i === 0 ? source : ''].map(q).join(','));
    });
  }
  if (!n) problems.push('no cases found (each case starts with "### <id> <title>")');
  return { csv: out.join('\n') + '\n', cases: n, problems };
}

if (isMain(import.meta.url)) {
  const file = process.argv[2];
  if (!file || !file.endsWith('.md')) { console.error('usage: cases-csv.mjs <cases.md> [--out <file.csv>]'); process.exit(2); }
  const i = process.argv.indexOf('--out');
  if (i > 0 && !process.argv[i + 1]) { console.error('--out needs a file name'); process.exit(2); }
  const dest = resolve(i > 0 ? process.argv[i + 1] : file.replace(/\.md$/, '.csv'));
  // Only a .csv inside the project, never under .reconqa (config, created list) or a knowledge-base folder.
  const real = realPath(dest);
  if (!dest.endsWith('.csv') || !inside(process.cwd(), dest) || relPath(realPath(process.cwd()), real).split('/').some((p) => p === '.reconqa' || p === 'kb')) {
    console.error(`refused: ${dest} (write a .csv inside the project, next to the cases file)`); process.exit(2);
  }
  const r = casesToCsv(readFileSync(file, 'utf8'));
  if (r.problems.length) { for (const p of r.problems) console.error(p); process.exit(1); }
  // The mark at the start tells Excel the file is UTF-8; without it «» and accents come out wrong.
  writeFileSync(dest, `\uFEFF${r.csv}`);
  console.log(`wrote ${dest} (${r.cases} cases)`);
}
