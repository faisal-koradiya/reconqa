#!/usr/bin/env node
// Score /reconqa:verify reports against a key: which items are real mismatches and which are false alarms.
//   node scripts/score-verify.mjs <key.json> <report.md>...   (report file name: verify-<list>.md)
// Key: { "<list>": { "V1": "real" | "false" | "-" } }. "-" items (matches, extras, notes) are not scored.
// Real kept = real items marked confirmed. False dropped = false items marked not a difference or not reproduced.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { checkReport, VERDICTS } from '../plugins/reconqa/scripts/verify.mjs';
import { isMain } from '../plugins/reconqa/scripts/lib/paths.mjs';

export function scoreVerify(text, keyForList) {
  const { rows } = checkReport(text, { project: '/', atlasDir: '/', casesDir: '/', sourcesDir: '/', reportsDir: '/', root: '/' });
  const verdict = Object.fromEntries(rows.map((r) => [r.id, VERDICTS.find((v) => r.verdict.startsWith(v)) ?? 'missing']));
  const s = { real: 0, realKept: 0, realLost: [], false: 0, falseDropped: 0, falseKept: [], needsInfo: 0, missing: 0 };
  for (const [id, label] of Object.entries(keyForList)) {
    const v = verdict[id] ?? 'missing';
    if (v === 'missing') s.missing++;
    if (v === 'needs info') s.needsInfo++;
    if (label === 'real') { s.real++; if (v === 'confirmed') s.realKept++; else s.realLost.push(`${id}:${v}`); }
    if (label === 'false') { s.false++; if (v === 'not a difference' || v === 'not reproduced') s.falseDropped++; else s.falseKept.push(`${id}:${v}`); }
  }
  return s;
}

if (isMain(import.meta.url)) {
  const [keyFile, ...reports] = process.argv.slice(2);
  if (!keyFile || !reports.length) { console.error('usage: score-verify.mjs <key.json> <report.md>...'); process.exit(2); }
  const key = JSON.parse(readFileSync(keyFile, 'utf8'));
  const tot = { real: 0, realKept: 0, false: 0, falseDropped: 0, needsInfo: 0, missing: 0 };
  for (const f of reports) {
    const list = basename(f).replace(/^verify-/, '').replace(/\.md$/, '');
    if (!key[list]) { console.error(`no key for ${list}`); process.exit(2); }
    const s = scoreVerify(readFileSync(f, 'utf8'), key[list]);
    for (const k of Object.keys(tot)) tot[k] += s[k];
    console.log(`${f}: real kept ${s.realKept}/${s.real}${s.realLost.length ? ` (lost ${s.realLost.join(', ')})` : ''} · false dropped ${s.falseDropped}/${s.false}${s.falseKept.length ? ` (kept ${s.falseKept.join(', ')})` : ''} · needs info ${s.needsInfo} · no row ${s.missing}`);
  }
  console.log(`TOTAL real kept ${tot.realKept}/${tot.real} · false dropped ${tot.falseDropped}/${tot.false} · needs info ${tot.needsInfo} · no row ${tot.missing}`);
}
