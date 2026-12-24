#!/usr/bin/env node
// Checks an extreme-mode break report (qa/breaks/<area>-<date>.md).
//   node check-break.mjs <report.md> [--atlas <page.md>] [--old]
// --atlas: every field on that atlas page must be in the Coverage table. --old: a report from before 1.0.1, without Coverage.
// Every finding needs a severity, steps someone else can follow, what happened, evidence and
// whether it was repeated; the report needs the action count and the test data left behind.
// Coverage: every catalogue value is listed as tried, or as not tried with the reason. No silent gaps.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { evidenceFiles } from './check-run.mjs';
import { isMain } from './lib/paths.mjs';
import { looksSecret } from './lib/kit.mjs';
import { requiredIds } from './break-inputs.mjs';

const SEV = ['critical', 'major', 'minor'];
const cells = (l) => l.split(/(?<!\\)\|/).slice(1, -1).map((x) => x.trim());
const plain = (s) => s.replace(/[«»`*"“”]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const section = (lines, name) => {
  const a = lines.findIndex((l) => new RegExp(`^##\\s+${name}\\b`, 'i').test(l));
  if (a < 0) return null;
  const n = lines.slice(a + 1).findIndex((l) => /^##\s/.test(l));
  return { at: a + 1, body: lines.slice(a + 1, n < 0 ? undefined : a + 1 + n) };
};

/** Field names in the "| Field | Type | …" tables of an atlas page. */
export function atlasFields(atlas) {
  const out = [];
  let inside = false;
  for (const l of atlas.replace(/\r\n?/g, '\n').split('\n')) {
    if (!/^\|/.test(l)) { inside = false; continue; }
    const c = cells(l);
    if (/^field\b/i.test(plain(c[0] ?? '')) && /^type\b/i.test(plain(c[1] ?? ''))) { inside = true; continue; }
    if (inside && !/^:?-+:?$/.test(c[0]) && plain(c[0])) out.push(plain(c[0]));
  }
  return [...new Set(out)];
}

function checkCoverage(lines, atlas, add) {
  const need = requiredIds(), cov = section(lines, 'Coverage'), names = [];
  if (!cov) add(0, 'missing section "## Coverage" (| Field | Type | Tried | Not tried, and why |)');
  let actions = false;
  for (const [i, l] of (cov?.body ?? []).entries()) {
    if (!/^\|/.test(l) || /^\|[\s:|-]+$/.test(l) || /^\|\s*Field\s*\|/i.test(l)) continue;
    const at = cov.at + 1 + i, [field = '', type = '', tried = '', not = ''] = cells(l), t = type.toLowerCase();
    names.push(plain(field));
    if (!need[t]) { add(at, `Coverage: type of ${field} must be one of ${Object.keys(need).join(', ')}`); continue; }
    if (t === 'actions') actions = true;
    const everything = /^all$/i.test(plain(tried).trim());
    const done = new Set(plain(tried).split(/[\s,;]+/)), why = new Map();
    // "newline, chinese: one-line field; huge: step limit" → each id with its reason
    for (const part of plain(not).split(';')) {
      const [ids, ...reason] = part.split(':');
      for (const id of ids.split(/[\s,]+/).filter(Boolean)) why.set(id, reason.join(':').trim());
    }
    const silent = need[t].filter((id) => !done.has(id) && !everything && !why.has(id));
    if (silent.length) add(at, `Coverage: ${field}: say for ${silent.join(', ')} whether you tried it; if not, why`);
    const bare = need[t].filter((id) => !done.has(id) && !everything && why.has(id) && why.get(id).length < 5);
    if (bare.length) add(at, `Coverage: ${field}: no reason given for not trying ${bare.join(', ')} (write "<id>, <id>: <reason>")`);
  }
  if (cov && !actions) add(cov.at, 'Coverage needs a row of type "actions" (double submit, back and reload during a save, …)');
  const seen = section(lines, 'Seen while exploring'), items = (seen?.body ?? []).filter((l) => /^\s*[-*]\s+\S/.test(l));
  if (!seen || !items.length) add(seen?.at ?? 0, 'missing section "## Seen while exploring" with the odd things the atlas page already names, or "- none"');
  if (!atlas) return;
  const gone = atlasFields(atlas).filter((f) => !names.includes(f));
  if (cov && gone.length) add(cov.at, `Coverage has no row for these fields of the atlas page: ${gone.join(', ')}`);
  const wrong = /^\s*[-*]\s+(?!none\b)\S/im.test(section(atlas.split('\n'), 'Looks wrong')?.body.join('\n') ?? '');
  if ((wrong || /likely (a )?defects?|likely (a )?bugs?/i.test(atlas)) && items.length === 1 && /^\s*[-*]\s+none\b/i.test(items[0])) add(seen.at, 'the atlas page names a likely defect, so "Seen while exploring" cannot be "none"');
}

export function checkBreak(text, { atlas = null, old = false, projectDir = null } = {}) {
  const problems = [];
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const add = (line, message) => problems.push({ line, message });
  lines.forEach((l, i) => { if (looksSecret(l)) add(i + 1, 'something like a token or key is written here: remove it'); });
  if (!/^#\s+Break report:/m.test(text)) add(1, 'title must be "# Break report: <Area> (<date>)"');
  if (!/Actions used:\s*\d+/i.test(text)) add(2, 'header must say "Actions used: <n> of <max>"');
  for (const h of ['Findings', 'Held up well', 'Test data left behind']) if (!new RegExp(`^##\\s+${h}\\b`, 'mi').test(text)) add(0, `missing section "## ${h}"`);
  const start = lines.findIndex((l) => /^##\s+Findings\b/i.test(l));
  let rows = 0;
  for (let i = start + 1; start >= 0 && i < lines.length && !/^##\s/.test(lines[i]); i++) {
    const l = lines[i];
    if (!/^\|/.test(l) || /^\|\s*#\s*\|/.test(l) || /^\|[\s:-]+\|/.test(l)) continue;
    const c = cells(l);
    rows++;
    if (c.length < 6) { add(i + 1, 'a finding needs 6 columns: # | Severity | What I did | What happened | Evidence | Repeated'); continue; }
    const [, sev, did, happened, evidence, repeated] = c;
    if (!SEV.includes(sev.toLowerCase())) add(i + 1, `severity must be ${SEV.join(', ')}`);
    if (!/(^|\s|<br>)1[.)]/.test(did)) add(i + 1, '"What I did" must be numbered steps (1. … 2. …)');
    if (!happened) add(i + 1, '"What happened" is empty');
    if (!evidence || /^(-|none|n\/a)$/i.test(evidence)) add(i + 1, 'evidence is missing (screenshot path, status and body, or log lines)');
    if (projectDir && !old) for (const p of [...evidenceFiles(evidence, projectDir), ...(evidence.match(/(?:^|(?<=[\s`(]))(?:\/|[A-Za-z]:[\\/])\S+\.(?:png|jpe?g|webp|gif)/gi) ?? [])]) if (/^(?:\/|[A-Za-z]:)/.test(p) || !existsSync(join(projectDir, p))) add(i + 1, `screenshot not found in the project: ${p}. Write the path from the project folder (qa/breaks/shots/…); not there: take it again`);
    if (!/^(yes|no|seen once)/i.test(repeated)) add(i + 1, '"Repeated" must start with yes, no or seen once');
    if (/password\s*[:=]\s*\S+|bearer\s+\S{8,}|eyJ[\w-]+\.[\w-]+/i.test(l)) add(i + 1, 'a finding contains a password or token');
    for (const m of l.matchAll(/\b[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}\b/g)) {
      if (!/@(.+\.)?example\.(test|com|org)$/i.test(m[0])) add(i + 1, `a finding contains a real-looking email address (${m[0].replace(/^(.).*@/, '$1…@')}); use test data or [email]`);
    }
  }
  if (!old) checkCoverage(lines, atlas, add);
  return { findings: rows, problems };
}

if (isMain(import.meta.url)) {
  const f = process.argv[2], a = process.argv.indexOf('--atlas');
  if (!f || (a > 0 && !process.argv[a + 1])) { console.error('usage: check-break.mjs <report.md> [--atlas <page.md>] [--old]'); process.exit(2); }
  // The project folder is the one with .reconqa/ above the report. A report copied elsewhere has no screenshots to look for.
  let dir = dirname(resolve(f)); while (!existsSync(join(dir, '.reconqa')) && dirname(dir) !== dir) dir = dirname(dir);
  const r = checkBreak(readFileSync(f, 'utf8'), { atlas: a > 0 ? readFileSync(process.argv[a + 1], 'utf8') : null, old: process.argv.includes('--old'), projectDir: existsSync(join(dir, '.reconqa')) ? dir : null });
  for (const p of r.problems) console.log(`ERROR ${f}${p.line ? `:${p.line}` : ''}  ${p.message}`);
  console.log(`Break report: ${r.findings} finding(s), ${r.problems.length} problem(s).`);
  process.exit(r.problems.length ? 1 : 0);
}
