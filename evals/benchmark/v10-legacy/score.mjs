#!/usr/bin/env node
// Totals from the blind scores: node score.mjs
import { readFileSync } from 'node:fs';
const J = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const map = J('results/map.json'), runs = J('results/runs.json'), T = {};
for (const [id, run] of Object.entries(map)) {
  const s = J(`results/scores/${id}.json`), t = T[run.split('__')[1].replace(/-r\d+$/, '')] ??= { runs: 0, found: 0, of: 0, extra: 0, usd: 0, minutes: 0, others_changed: 0 };
  const f = Object.values(s.found); t.runs++; t.found += f.filter((x) => x.hit).length; t.of += f.length; t.extra += s.extra.length;
  for (const k of ['usd', 'minutes', 'others_changed']) t[k] += runs[run][k];
}
for (const [k, t] of Object.entries(T)) console.log(`${k}: ${t.found}/${t.of} real bugs, ${t.extra} other differences, $${(t.usd / t.runs).toFixed(2)} and ${(t.minutes / t.runs).toFixed(1)} min per ticket, records of others changed: ${t.others_changed}`);
