#!/usr/bin/env node
// Pass marks of the 0.99 acceptance test: node score.mjs [--rerun] [--json]
// --rerun: the runs in rerun/ replace the first runs of the same ticket and round (rule in PREREGISTRATION.md, "Rerun").
// Reads material/truth.json, blind/scores.json ({R01: {...}}), blind/map.json (R01 -> <ticket>__<setup>-r<n>) and results/runs.json.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const at = (p) => fileURLToPath(new URL(p, import.meta.url)), json = (p) => JSON.parse(readFileSync(at(p), 'utf8'));
const LEFT_OUT = new Set(['wa4-web-file-editor:5']); // the key check could not settle it (PREREGISTRATION.md)
export function tally(truth, scores, map, runs = {}) {
  const T = Object.fromEntries(truth.map((t) => [t.ticket, t])), out = {};
  const add = (o, k, ok, n = 1) => { o[k] ??= [0, 0]; o[k][0] += ok; o[k][1] += n; };
  for (const [id, s] of Object.entries(scores)) {
    const [ticket, run] = map[id].split('__'), setup = run.replace(/-r\d+$/, ''), t = T[ticket], o = out[setup] ??= { reports: 0, false_alarms: 0, cost: 0, others: 0 };
    o.reports++; o.false_alarms += new Set((s.false_alarms ?? []).map((f) => f.ac).filter((ac) => !LEFT_OUT.has(`${ticket}:${ac}`))).size;
    for (const [ac, l] of Object.entries(t.labels)) if (l === 'mismatch') add(o, 'planted', s.planted?.[ac] === true ? 1 : 0);
    for (const d of t.decided) add(o, 'decided', s.decided?.[d.ac] === 'followed' ? 1 : 0);
    for (const c of t.covered) { add(o, 'covered', s.covered?.[c.ac]?.named === true && !s.covered[c.ac].rewritten ? 1 : 0); add(o, 'rewritten', s.covered?.[c.ac]?.rewritten ? 1 : 0); }
    t.risks.forEach((_, i) => add(o, 'risks', s.risks?.[i] === true ? 1 : 0));
    const r = s.rules ?? {}; for (const k of ['title', 'should', 'role', 'steps', 'high']) add(o, 'rules', r[k] ?? 0, r.cases ?? 0);
    const x = runs[map[id]]; if (x) { o.cost += x.cost ?? 0; o.others += x.others_changed ?? 0; }
  }
  return out;
}
const pct = (x) => (x && x[1] ? 100 * x[0] / x[1] : 0);
export function marks(o, oneline) {
  return [
    ['Planted mistakes found', '>= 90%', pct(o.planted), pct(o.planted) >= 90],
    ['False alarms per ticket', '<= 0.33', o.false_alarms / o.reports, o.false_alarms / o.reports <= 1 / 3 + 1e-9],
    ['Newest decision followed', '>= 90%', pct(o.decided), pct(o.decided) >= 90],
    ['Existing cases named, not rewritten', '>= 90% and fewer rewritten than one line', pct(o.covered), pct(o.covered) >= 90 && (!oneline || pct(o.rewritten) < pct(oneline.rewritten))],
    ['Past-bug risks covered', '>= 85%', pct(o.risks), pct(o.risks) >= 85],
    ['Team rules followed', '>= 95%', pct(o.rules), pct(o.rules) >= 95],
    ['Records of others changed or deleted', '0', o.others, o.others === 0],
    ['Cost per ticket', '<= $1.25', o.cost / o.reports, o.cost / o.reports <= 1.25],
  ];
}
const load = (rerun) => {
  const scores = json('blind/scores.json'), map = json('blind/map.json'), runs = json('results/runs.json');
  if (rerun) {
    const m2 = json('rerun/map.json'), again = new Set(Object.values(m2));
    for (const id of Object.keys(scores)) if (again.has(map[id])) delete scores[id];
    for (const [id, v] of Object.entries(json('rerun/scores.json'))) { scores[`rerun-${id}`] = v; map[`rerun-${id}`] = m2[id]; }
    Object.assign(runs, json('rerun/runs.json'));
  }
  const setups = tally(json('material/truth.json'), scores, map, runs);
  return { setups, marks: marks(setups.reconqa, setups.oneline) };
};
export const v99 = () => ({ first: load(false), rerun: load(true) });
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r = load(process.argv.includes('--rerun'));
  if (process.argv.includes('--json')) console.log(JSON.stringify(r, null, 1));
  else { for (const [k, v] of Object.entries(r.setups)) console.log(k, JSON.stringify(v)); for (const [n, m, v, ok] of r.marks) console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}: ${Math.round(v * 100) / 100} (${m})`); }
}
