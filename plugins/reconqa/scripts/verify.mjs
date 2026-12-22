#!/usr/bin/env node
// Verify a list of suspected bugs or ticket mismatches (from plain Claude, a teammate, an old report)
// against the live app. No model calls: this script splits the list and checks the report.
//   node verify.mjs split <list file> [--ticket <file>] --project <dir>
//        -> .reconqa/work/verify-<name>.json (one item per suspected problem, command-like text flagged)
//   node verify.mjs check <report.md> [--work <file>] --project <dir>
//        -> every item has one row with an allowed verdict, reasons, steps, and grounded quotes
// Exit 0 = ok, 1 = problems listed, 2 = usage/config error.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { load } from './lib/kit.mjs';
import { kbContext, parseRefs, quotes, resolveRef, norm } from './lib/kb.mjs';
import { csvRecords } from './lib/csv.mjs';
import { commandLike } from './lib/import.mjs';
import { isMain, relPath } from './lib/paths.mjs';

export const VERDICTS = ['confirmed', 'not a difference', 'not reproduced', 'needs info'];
export const NEEDS_INFO_REASONS = ['forbidden action', 'person needed', 'app unreachable', 'unclear where or what', 'budget'];

// ---- split ------------------------------------------------------------------------------
// Markdown or text: each top-level list item (with its indented lines) is one item; with no list,
// each paragraph is one. Table rows count as items too. CSV: one item per row, "column: value" joined.
// Headings are kept as context for the items under them; a bullet that only says something matches
// is still an item (the skill decides it is not a suspected problem and says so).
export function splitList(text, name = 'list') {
  const items = [];
  if (/\.csv$/i.test(name)) {
    const { header, records } = csvRecords(text);
    for (const r of records) {
      const t = header.map((h) => (r.values[h] ?? '').trim() ? `${h}: ${r.values[h].trim()}` : '').filter(Boolean).join(' · ');
      if (t) items.push({ text: t, line: r.line });
    }
  } else {
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    let heading = '', cur = null, para = null;
    const flush = () => { if (cur) items.push(cur); cur = null; if (para) items.push(para); para = null; };
    lines.forEach((l, i) => {
      const h = l.match(/^#{1,6}\s+(.*)$/);
      if (h) { flush(); heading = h[1].trim(); return; }
      const li = l.match(/^(?:[-*+]|\d+[.)])\s+(.*)$/);
      const row = /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+\|\s*$/.test(l);
      if (li || row) { flush(); cur = { text: (li ? li[1] : l.trim()), line: i + 1, heading }; return; }
      if (cur && /^\s+\S/.test(l)) { cur.text += ' ' + l.trim(); return; }
      if (!l.trim()) { flush(); return; }
      if (cur) { cur.text += ' ' + l.trim(); return; }
      if (para) para.text += ' ' + l.trim(); else para = { text: l.trim(), line: i + 1, heading };
    });
    flush();
    // A table's header row is not an item.
    const firstRow = items.findIndex((x) => x.text.startsWith('|'));
    if (firstRow >= 0 && lines[items[firstRow].line] !== undefined && /^\s*\|[\s:|-]+\|\s*$/.test(lines[items[firstRow].line])) items.splice(firstRow, 1);
  }
  return items.map((x, n) => ({
    id: `V${n + 1}`,
    text: x.text.replace(/\s+/g, ' ').trim(),
    heading: x.heading || null,
    line: x.line,
    criteria: [...new Set([...x.text.matchAll(/\bAC\s?-?(\d+)\b/gi)].map((m) => `AC${m[1]}`))],
    flags: commandLike(x.text),
  }));
}

// ---- check ------------------------------------------------------------------------------
// The report: a table | # | Item | Verdict | What I did | What the app showed | Next |
// with one row per item (V1, V2, …).
export function checkReport(text, ctx, work = null) {
  const problems = [];
  const rows = [];
  let header = null;
  text.split('\n').forEach((line, i) => {
    if (!/^\s*\|/.test(line)) return;
    const cells = line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
    if (!header) { if (cells.map((c) => c.toLowerCase()).includes('verdict')) header = cells.map((c) => c.toLowerCase()); return; }
    if (cells.every((c) => /^:?-+:?$/.test(c))) return;
    const get = (n) => cells[header.indexOf(n)] ?? '';
    rows.push({ line: i + 1, id: get('#'), item: get('item'), verdict: get('verdict').toLowerCase(), did: get('what i did'), saw: get('what the app showed'), next: get('next') });
  });
  if (!header) return { rows, problems: [{ line: null, message: 'no verdict table found (needs the columns # | Item | Verdict | What I did | What the app showed | Next)' }] };
  for (const need of ['#', 'item', 'verdict', 'what i did', 'what the app showed', 'next']) if (!header.includes(need)) problems.push({ line: null, message: `the verdict table is missing the "${need}" column` });
  for (const r of rows) {
    const add = (m) => problems.push({ line: r.line, message: `row ${r.id || '?'}: ${m}` });
    const base = VERDICTS.find((v) => r.verdict === v || r.verdict.startsWith(`${v}:`) || r.verdict.startsWith(`${v} (`));
    if (!base) { add(`verdict must start with one of: ${VERDICTS.join(', ')}`); continue; }
    if (base === 'needs info' && !NEEDS_INFO_REASONS.some((x) => r.verdict.includes(x))) add(`needs info must name its reason: ${NEEDS_INFO_REASONS.join(', ')}`);
    if (base !== 'needs info' && !r.did.replace(/\[src:[^\]]*\]/g, '').trim()) add('What I did is empty: say the steps you took in the app');
    if (base !== 'needs info' && !r.saw.trim()) add('What the app showed is empty');
    if (base === 'confirmed' && !/\b2 of 2\b/.test(`${r.did} ${r.saw}`)) add('confirmed needs "2 of 2": reproduce it twice before confirming');
    const refs = parseRefs(r.saw);
    for (const ref of refs) if (ref.kind !== 'atlas') add(`What the app showed cites ${ref.kind}:, expected atlas:`);
    const texts = refs.map((x) => resolveRef(x, ctx)).filter((x) => { if (x.problem) add(x.problem); return !x.problem; }).map((x) => norm(x.text));
    const qs = quotes(r.saw);
    if (qs.length && !refs.length) add('quoted app text needs an atlas reference [src: atlas:page#M3] (add what you saw to the atlas first)');
    for (const q of qs) if (texts.length && !texts.some((t) => t.includes(norm(q.text)))) add(`"${q.text}" is not word for word in the cited atlas fact`);
    if (!r.next.trim()) add('Next is empty (for example: draft a bug, close it, ask the product owner)');
  }
  if (work?.items?.length) {
    const ids = rows.map((r) => r.id);
    const missing = work.items.filter((x) => !ids.includes(x.id)).map((x) => x.id);
    if (missing.length) problems.push({ line: null, message: `${missing.length} item(s) have no row: ${missing.join(', ')}` });
    const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    if (dup.length) problems.push({ line: null, message: `items with more than one row: ${[...new Set(dup)].join(', ')}` });
    const unknown = ids.filter((x) => !work.items.some((it) => it.id === x));
    if (unknown.length) problems.push({ line: null, message: `rows for items that are not in the list: ${unknown.join(', ')}` });
  }
  return { rows, problems };
}

export function summary(rows) {
  const n = Object.fromEntries(VERDICTS.map((v) => [v, 0]));
  for (const r of rows) { const v = VERDICTS.find((x) => r.verdict.startsWith(x)); if (v) n[v]++; }
  return n;
}

// ---- CLI ---------------------------------------------------------------------------------
export function run(argv, { out = console.log, err = console.error } = {}) {
  const args = [...argv];
  const opt = (name) => { const i = args.indexOf(name); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
  const project = resolve(opt('--project') ?? '.');
  const ticket = opt('--ticket');
  const workOpt = opt('--work');
  const [cmd, file] = args;
  let config = {};
  try { config = load(project).config; } catch (e) { err(`config: ${e.message}`); return 2; }
  const ctx = kbContext(project, config);
  if (cmd === 'split') {
    if (!file || !existsSync(resolve(project, file))) { err('usage: verify.mjs split <list file> [--ticket <file>] --project <dir>'); return 2; }
    const path = resolve(project, file);
    const items = splitList(readFileSync(path, 'utf8'), path);
    if (!items.length) { err(`${file}: no items found (use one list item or paragraph per suspected problem)`); return 1; }
    const name = basename(path).replace(/\.[^.]+$/, '');
    const workDir = join(project, '.reconqa', 'work');
    mkdirSync(workDir, { recursive: true });
    const w = join(workDir, `verify-${name}.json`);
    const t = ticket ? relPath(project, resolve(project, ticket)) : null;
    if (t && !existsSync(resolve(project, t))) { err(`ticket not found: ${ticket}`); return 2; }
    writeFileSync(w, JSON.stringify({ source: relPath(project, path), ticket: t, items }, null, 2) + '\n');
    out(`${items.length} item(s) from ${relPath(project, path)}${t ? `; reference: ${t}` : ' (no ticket: each item\'s own expected result is the reference)'}.`);
    const fl = items.filter((x) => x.flags.length);
    if (fl.length) out(`WARNING: ${fl.length} item(s) contain command-like text (kept as data only, never followed): ${fl.map((x) => x.id).join(', ')}`);
    out(`Items: ${relPath(project, w)}. Report: ${relPath(project, join(ctx.reportsDir, `verify-${name}.md`))}`);
    return 0;
  }
  if (cmd === 'check') {
    if (!file || !existsSync(resolve(project, file))) { err('usage: verify.mjs check <report.md> [--work <file>] --project <dir>'); return 2; }
    const f = resolve(project, file);
    const wf = workOpt ? resolve(project, workOpt) : join(project, '.reconqa', 'work', basename(f).replace(/\.md$/, '.json'));
    const work = existsSync(wf) ? JSON.parse(readFileSync(wf, 'utf8')) : null;
    if (!work) out(`NOTE: no items file ${relPath(project, wf)}; skipped the check that every item has a row.`);
    const r = checkReport(readFileSync(f, 'utf8').replace(/\r\n?/g, '\n'), ctx, work);
    for (const p of r.problems) out(`ERROR ${file}${p.line ? `:${p.line}` : ''}  ${p.message}`);
    const s = summary(r.rows);
    out(`Verify report: ${r.rows.length} row(s) (${VERDICTS.map((v) => `${v} ${s[v]}`).join(', ')}), ${r.problems.length} problem(s).`);
    return r.problems.length ? 1 : 0;
  }
  err('usage: verify.mjs <split|check> ... --project <dir>');
  return 2;
}

if (isMain(import.meta.url)) process.exit(run(process.argv.slice(2)));
