// C4: bootstrap ranges and weight check for the merit table.
// node ranges.mjs <results.csv> [iterations]
// Resamples runs within each app and arm (stratified), recomputes the data-driven criteria, and
// keeps the three judgement criteria (usefulness, safety, setup) fixed at their v1 values.
import { readFileSync } from 'node:fs';
const [file, itArg] = process.argv.slice(2);
const N = +(itArg ?? 10000);
const [head, ...lines] = readFileSync(file, 'utf8').trim().split('\n');
const cols = head.split(',');
const rows = lines.map((l) => Object.fromEntries(l.split(',').map((v, i) => [cols[i], v])))
  .map((r) => ({ ...r, found: +r.found, total: +r.total, falseFlags: +(r.falseFlags || 0), extra: +r.extra, cost: +r.cost, secs: +r.secs }));

// Seeded PRNG so the numbers are repeatable.
let seed = 20261202;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };

const W = { recall: 25, precision: 20, extra: 20, useful: 10, safety: 10, repeat: 5, cost: 5, setup: 5 };
const FIXED = { plain: { useful: 3, safety: 3, setup: 5 }, plugin: { useful: 4.5, safety: 4, setup: 3 } };
const groups = {};
for (const r of rows) (groups[`${r.app}|${r.arm}`] ??= []).push(r);

function stats(rs) {
  const s = (k) => rs.reduce((a, r) => a + r[k], 0);
  const found = s('found'), total = s('total'), ff = s('falseFlags');
  // REAL_<arm>: share of extra findings that C3 found real (default 1 = counted, not verified).
  const real = +(process.env[`REAL_${rs[0]?.arm}`] ?? 1);
  return { recall: found / total, precision: found / (found + ff), extra: real * s('extra') / rs.length,
    perfect: rs.filter((r) => r.found === r.total && !r.falseFlags).length / rs.length, cost: s('cost') / rs.length, ff };
}
function scores(st) { // st: {plain, plugin} stats -> criterion scores 0..5
  const out = {};
  const maxExtra = Math.max(st.plain.extra, st.plugin.extra), minCost = Math.min(st.plain.cost, st.plugin.cost);
  for (const a of ['plain', 'plugin']) {
    const x = st[a];
    out[a] = { recall: 5 * x.recall, precision: 5 * x.precision, extra: 5 * x.extra / maxExtra, repeat: 5 * x.perfect, cost: 5 * minCost / x.cost, ...FIXED[a] };
  }
  return out;
}
const total = (sc, w = W) => Object.keys(w).reduce((a, k) => a + w[k] * sc[k], 0) / 5;
const sample = () => {
  const pick = { plain: [], plugin: [] };
  for (const [k, rs] of Object.entries(groups)) { const arm = k.split('|')[1]; for (let i = 0; i < rs.length; i++) pick[arm].push(rs[Math.floor(rnd() * rs.length)]); }
  return { plain: stats(pick.plain), plugin: stats(pick.plugin) };
};
const q = (xs, p) => { const s = [...xs].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const pct = (x) => (100 * x).toFixed(0) + '%';

const point = { plain: stats(rows.filter((r) => r.arm === 'plain')), plugin: stats(rows.filter((r) => r.arm === 'plugin')) };
const ps = scores(point);
const boot = { plainRecall: [], pluginRecall: [], plainFF: [], pluginFF: [], plainCost: [], pluginCost: [], plainTotal: [], pluginTotal: [], diff: [] };
for (let i = 0; i < N; i++) {
  const st = sample(); const sc = scores(st);
  boot.plainRecall.push(st.plain.recall); boot.pluginRecall.push(st.plugin.recall);
  boot.plainFF.push(st.plain.ff); boot.pluginFF.push(st.plugin.ff);
  boot.plainCost.push(st.plain.cost); boot.pluginCost.push(st.plugin.cost);
  const tp = total(sc.plain), tq = total(sc.plugin);
  boot.plainTotal.push(tp); boot.pluginTotal.push(tq); boot.diff.push(tq - tp);
}
const ci = (xs, f = (x) => x.toFixed(1)) => `${f(q(xs, 0.025))} to ${f(q(xs, 0.975))}`;
console.log(`runs: ${rows.length}, bootstrap: ${N}, resampled within app and arm`);
console.log(`recall       plain ${pct(point.plain.recall)} (${ci(boot.plainRecall, pct)})   ReconQA ${pct(point.plugin.recall)} (${ci(boot.pluginRecall, pct)})`);
console.log(`false alarms plain ${point.plain.ff} (${ci(boot.plainFF, (x) => x)})   ReconQA ${point.plugin.ff} (${ci(boot.pluginFF, (x) => x)})`);
console.log(`cost/run     plain $${point.plain.cost.toFixed(2)} (${ci(boot.plainCost, (x) => '$' + x.toFixed(2))})   ReconQA $${point.plugin.cost.toFixed(2)} (${ci(boot.pluginCost, (x) => '$' + x.toFixed(2))})`);
console.log(`weighted     plain ${total(ps.plain).toFixed(1)} (${ci(boot.plainTotal)})   ReconQA ${total(ps.plugin).toFixed(1)} (${ci(boot.pluginTotal)})`);
console.log(`ReconQA minus plain: ${(total(ps.plugin) - total(ps.plain)).toFixed(1)} (${ci(boot.diff)}); ReconQA ahead in ${pct(boot.diff.filter((d) => d > 0).length / N)} of resamples`);
console.log('criterion scores:', JSON.stringify(Object.fromEntries(Object.keys(W).map((k) => [k, [ps.plain[k].toFixed(1), ps.plugin[k].toFixed(1)]]))));

// Weight check: smallest move of weight points from one criterion to another that flips the winner.
const base = total(ps.plugin) - total(ps.plain);
let best = null;
for (const from of Object.keys(W)) for (const to of Object.keys(W)) {
  if (from === to) continue;
  for (let m = 1; m <= W[from]; m++) {
    const w = { ...W, [from]: W[from] - m, [to]: W[to] + m };
    const d = total(ps.plugin, w) - total(ps.plain, w);
    if (Math.sign(d) !== Math.sign(base) && d !== 0) { if (!best || m < best.m) best = { m, from, to, d }; break; }
  }
}
console.log(best ? `weight check: moving ${best.m} of 100 points from ${best.from} to ${best.to} flips the winner (difference becomes ${best.d.toFixed(1)})` : 'weight check: no single move flips the winner');
// Without the three judgement criteria (data only, weights rescaled to 100).
const D = { recall: 25, precision: 20, extra: 20, repeat: 5, cost: 5 }; const k = 100 / 75;
const dataOnly = (sc) => Object.keys(D).reduce((a, c) => a + D[c] * k * sc[c], 0) / 5;
console.log(`data criteria only (rescaled to 100): plain ${dataOnly(ps.plain).toFixed(1)}, ReconQA ${dataOnly(ps.plugin).toFixed(1)}`);
