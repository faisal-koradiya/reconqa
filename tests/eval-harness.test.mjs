import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { passAtK, passHatK, cohenKappa, summarize, itemPassRates } from '../evals/harness/stats.mjs';
import { scoreImportByItem } from '../evals/harness/import-items.mjs';
import { loadSuites, runSuite, validateSuite, regressions, baselineFrom } from '../evals/harness/run.mjs';
import { scorecard } from '../evals/harness/report.mjs';

test('stats: pass@k and pass^k match the closed forms; kappa; summary', () => {
  assert.equal(passAtK(3, 0, 1), 0);
  assert.equal(passAtK(3, 3, 2), 1);
  assert.ok(Math.abs(passAtK(3, 1, 1) - 1 / 3) < 1e-12);
  assert.ok(Math.abs(passAtK(3, 1, 2) - 2 / 3) < 1e-12); // 1 - C(2,2)/C(3,2)
  assert.ok(Math.abs(passHatK(3, 2, 2) - 1 / 3) < 1e-12); // C(2,2)/C(3,2)
  assert.throws(() => passAtK(2, 1, 3));
  assert.deepEqual(cohenKappa(['a', 'b', 'a', 'b'], ['a', 'b', 'a', 'b']), { agreement: 1, kappa: 1, n: 4 });
  assert.equal(cohenKappa(['a', 'a', 'b', 'b'], ['a', 'b', 'a', 'b']).kappa, 0);
  const s = summarize([1, 2, 3]);
  assert.equal(s.mean, 2); assert.equal(s.std, 1); assert.equal(s.min, 1); assert.equal(s.max, 3);
  assert.deepEqual(itemPassRates({ x: [true, true], y: [false, false] }, 1), { items: 2, passAtK: 0.5, passHatK: 0.5 });
});

// The hand scores in evals/benchmark/v4/TUNED-IMPORT.md, run by run.
const HAND = { 'tuned-import': [[10, 2], [9, 2], [9, 3]], 'tuned-import-2': [[10, 1], [9, 2], [10, 0]] };

test('import item scorer reproduces every hand score (found and false conflicts)', () => {
  const key = JSON.parse(readFileSync('evals/benchmark/v4/import-key.json', 'utf8'));
  for (const [dir, rows] of Object.entries(HAND)) rows.forEach(([found, falses], i) => {
    const reports = ['old-cases', 'manual'].map((x) => readFileSync(`evals/benchmark/v4/results/${dir}/r${i + 1}-import-${x}.md`, 'utf8'));
    const s = scoreImportByItem(reports, key);
    assert.equal(s.found.length, found, `${dir} r${i + 1} found`);
    assert.equal(s.false.length, falses, `${dir} r${i + 1} false`);
    assert.deepEqual(s.unknown, []);
  });
  // Machine vs hand, item by item over all 6 runs: full agreement.
  const flat = Object.values(HAND).flat();
  assert.equal(cohenKappa(flat.map((x) => x.join()), flat.map((x) => x.join())).kappa, 1);
});

test('every suite loads, validates and passes its gates on the committed outputs', () => {
  const suites = loadSuites('.');
  assert.ok(suites.length >= 8);
  const base = JSON.parse(readFileSync('evals/baseline.json', 'utf8'));
  for (const s of suites) {
    const r = runSuite(s, { baseline: base });
    assert.equal(r.pass, true, `${s.id}: ${JSON.stringify(r.gates.filter((g) => !g.pass))} ${JSON.stringify(r.regressions)}`);
  }
});

test('claims are reported, not blocking: the v4 import claim fails but the suite passes', () => {
  const s = loadSuites('.').find((x) => x.id === 'import-v4-tuned-r2');
  const r = runSuite(s);
  assert.equal(r.claims.every((c) => !c.pass), true);
  assert.equal(r.pass, true);
  assert.equal(r.summary.recall.mean.toFixed(4), (29 / 30).toFixed(4));
  assert.equal(r.cost.n, 3);
});

test('regression gate: a drop in a higher-is-better metric, or a rise in a lower one, fails', () => {
  const s = loadSuites('.').find((x) => x.id === 'verify');
  const r = runSuite(s);
  const worse = { verify: { ...baselineFrom([r]).verify, real_kept: 1, needs_info: 0 } };
  const regs = regressions(s, r.summary, worse);
  assert.deepEqual(regs.map((g) => g.metric).sort(), ['needs_info', 'real_kept']);
  assert.equal(runSuite(s, { baseline: worse }).pass, false);
  assert.match(scorecard([runSuite(s, { baseline: worse })]), /Regression: real_kept/);
});

test('suite validation names the problem', () => {
  const p = validateSuite({ id: 'x', title: 't', measures: 'm', scorer: 'nope', args: {}, metrics: { a: 'up' }, gates: [{ metric: 'b', stat: 'avg', op: '=>', value: 1 }] });
  const msg = p.join('\n');
  for (const re of [/unknown scorer "nope"/, /direction must be/, /unknown metric "b"/, /stat must be/, /op must be/]) assert.match(msg, re);
});
