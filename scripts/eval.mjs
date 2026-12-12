#!/usr/bin/env node
// ReconQA eval harness.
//   npm run eval                          replay every suite from committed outputs; exit 1 if a gate fails or a metric regressed
//   npm run eval -- --suite verify        one suite (repeatable)
//   npm run eval -- --json                results as JSON
//   npm run eval -- --write               also write evals/SCORECARD.md and evals/results.json
//   npm run eval -- --update-baseline     accept the current numbers as the new baseline (evals/baseline.json)
//   npm run eval -- --summary <file>      append the scorecard to a file (CI: $GITHUB_STEP_SUMMARY)
// Live runs (new model outputs) are made with evals/harness/live.mjs; see evals/HARNESS.md.
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import { loadSuites, runSuite, baselineFrom } from '../evals/harness/run.mjs';
import { scorecard, consoleTable } from '../evals/harness/report.mjs';

const argv = process.argv.slice(2);
const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const only = argv.flatMap((a, i) => (a === '--suite' ? [argv[i + 1]] : []));
const BASE = 'evals/baseline.json';
const baseline = existsSync(BASE) && !argv.includes('--update-baseline') ? JSON.parse(readFileSync(BASE, 'utf8')) : null;

const suites = loadSuites('.').filter((s) => !only.length || only.includes(s.id));
const unknown = only.filter((id) => !suites.some((s) => s.id === id));
if (unknown.length) { console.error(`unknown suite(s): ${unknown.join(', ')}`); process.exit(2); }
const results = suites.map((s) => runSuite(s, { root: '.', baseline }));

if (argv.includes('--json')) console.log(JSON.stringify(results, null, 2));
else console.log(consoleTable(results));
const card = scorecard(results);
if (argv.includes('--write')) {
  writeFileSync('evals/SCORECARD.md', card);
  writeFileSync('evals/results.json', JSON.stringify(results.map(({ ms, ...r }) => r), null, 1) + '\n');
}
if (opt('--summary')) appendFileSync(opt('--summary'), card);
if (argv.includes('--update-baseline')) {
  const prev = existsSync(BASE) ? JSON.parse(readFileSync(BASE, 'utf8')) : {};
  writeFileSync(BASE, JSON.stringify({ ...prev, ...baselineFrom(results) }, null, 2) + '\n');
  console.log(`baseline updated for ${results.length} suite(s)`);
}
const failed = results.filter((r) => !r.pass);
if (!argv.includes('--json')) console.log(failed.length ? `\n${failed.length} suite(s) failed: ${failed.map((r) => r.id).join(', ')}` : `\nAll ${results.length} suites pass their gates.`);
process.exit(failed.length ? 1 : 0);
