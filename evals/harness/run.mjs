// Eval harness core: load suites, score them from committed outputs, summarise across runs,
// check gates (blocking), claims (pre-registered, reported) and the baseline (regression).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { SCORERS } from './scorers.mjs';
import { summarize, itemPassRates } from './stats.mjs';

const OPS = { '>=': (a, b) => a >= b, '>': (a, b) => a > b, '<=': (a, b) => a <= b, '<': (a, b) => a < b, '==': (a, b) => a === b };
const STATS = ['mean', 'min', 'max', 'std'];

export function validateSuite(s, root = '.') {
  const p = [];
  for (const k of ['id', 'title', 'measures', 'scorer', 'args', 'metrics']) if (s[k] === undefined) p.push(`missing "${k}"`);
  if (s.scorer && !SCORERS[s.scorer]) p.push(`unknown scorer "${s.scorer}" (known: ${Object.keys(SCORERS).join(', ')})`);
  for (const [m, dir] of Object.entries(s.metrics ?? {})) if (!['higher', 'lower', 'info'].includes(dir)) p.push(`metric ${m}: direction must be higher, lower or info`);
  for (const g of [...(s.gates ?? []), ...(s.claims ?? [])]) {
    if (!s.metrics?.[g.metric]) p.push(`gate or claim on unknown metric "${g.metric}"`);
    if (!STATS.includes(g.stat)) p.push(`stat must be one of ${STATS.join(', ')}`);
    if (!OPS[g.op]) p.push(`op must be one of ${Object.keys(OPS).join(' ')}`);
    if (typeof g.value === 'object' && !s.metrics?.[g.value.metric]) p.push(`gate compares with unknown metric "${g.value?.metric}"`);
  }
  if (s.preregistration && !existsSync(join(root, s.preregistration))) p.push(`preregistration file not found: ${s.preregistration}`);
  return p;
}

export function loadSuites(root = '.', dir = 'evals/suites') {
  return readdirSync(join(root, dir)).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const s = JSON.parse(readFileSync(join(root, dir, f), 'utf8'));
    const problems = validateSuite(s, root);
    if (problems.length) throw new Error(`${dir}/${f}: ${problems.join('; ')}`);
    return s;
  });
}

function check(rule, summary) {
  const actual = summary[rule.metric]?.[rule.stat];
  const target = typeof rule.value === 'object' ? summary[rule.value.metric]?.[rule.stat] : rule.value;
  return { ...rule, actual, target, pass: Number.isFinite(actual) && Number.isFinite(target) && OPS[rule.op](actual, target) };
}

// Regression: a 'higher' metric may not drop, a 'lower' one may not rise, beyond the tolerance.
export function regressions(suite, summary, baseline, tolerance = 1e-5) {
  const base = baseline?.[suite.id];
  if (!base) return [];
  const out = [];
  for (const [m, dir] of Object.entries(suite.metrics)) {
    if (dir === 'info' || base[m] === undefined || !summary[m]) continue;
    const now = summary[m].mean, was = base[m], tol = suite.tolerance?.[m] ?? tolerance;
    if ((dir === 'higher' && now < was - tol) || (dir === 'lower' && now > was + tol)) out.push({ metric: m, was, now, direction: dir });
  }
  return out;
}

export function runSuite(suite, { root = '.', baseline = null } = {}) {
  const t0 = Date.now();
  const scored = SCORERS[suite.scorer](suite.args, root);
  const summary = {};
  for (const m of Object.keys(suite.metrics)) summary[m] = summarize(scored.runs.map((r) => r.metrics[m]));
  const costs = scored.runs.map((r) => r.cost).filter((c) => Number.isFinite(c));
  const items = scored.items && suite.pass_at_k ? { k: suite.pass_at_k, ...itemPassRates(scored.items, suite.pass_at_k), consistent: Object.values(scored.items).filter((v) => v.every(Boolean) || v.every((x) => !x)).length } : null;
  const gates = (suite.gates ?? []).map((g) => check(g, summary));
  const claims = (suite.claims ?? []).map((c) => check(c, summary));
  const regs = regressions(suite, summary, baseline);
  return {
    id: suite.id, title: suite.title, unit: suite.unit ?? 'run', preregistration: suite.preregistration ?? null,
    runs: scored.runs.map(({ id, metrics, counts, cost }) => ({ id, metrics, counts, cost })),
    summary, cost: costs.length ? summarize(costs) : null, items, gates, claims, regressions: regs,
    pass: gates.every((g) => g.pass) && !regs.length, ms: Date.now() - t0,
  };
}

export function baselineFrom(results) {
  return Object.fromEntries(results.map((r) => [r.id, Object.fromEntries(Object.entries(r.summary).map(([m, s]) => [m, +s.mean.toFixed(6)]))]));
}
