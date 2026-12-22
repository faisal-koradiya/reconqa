#!/usr/bin/env node
// Blind scores against the published ones: node evals/benchmark/v6/blind/compare.mjs
import { readFileSync } from 'node:fs';
import { cohenKappa } from '../../../harness/stats.mjs';
import { isMain } from '../../../../plugins/reconqa/scripts/lib/paths.mjs';
const json = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));

export function compare() {
  const blind = json('blind-scores.json'), map = json('map.json'), hand = json('hand-scores.json');
  const arms = {}, pairs = { found: [[], []], false_alarm: [[], []], asked_again: [[], []] }, differ = [];
  const put = (kind, run, ac, h, b) => { pairs[kind][0].push(h); pairs[kind][1].push(b); if (h !== b) differ.push({ kind, run, ac, published: h, blind: b }); };
  for (const [id, file] of Object.entries(map)) {
    const run = file.match(/^gitea-v6-(.*)\.md$/)[1], t = run.slice(-2), s = blind[id];
    const arm = (arms[run.slice(3, -3)] ??= { found: [0, 0], false_alarms: [0, 0], asked_again: [0, 0] });
    for (let ac = 1; ac <= 8; ac++) {
      if (hand.planted[t].includes(ac)) {
        const h = !(hand.missed[run] ?? []).includes(ac), b = s.found[ac] === true;
        arm.found[0] += h; arm.found[1] += b; put('found', run, ac, h, b);
      }
      // A false alarm can also sit on the true half of a partly right criterion.
      const h = (hand.false_alarms[run] ?? []).includes(ac), b = s.false_alarms.some((x) => Number(x.ac) === ac);
      if (!hand.planted[t].includes(ac) || h || b) { arm.false_alarms[0] += h; arm.false_alarms[1] += b; put('false_alarm', run, ac, h, b); }
    }
    if (['t4', 't5', 't6'].includes(t)) { const h = hand.asked_again.includes(run), b = s.asked_again; arm.asked_again[0] += h; arm.asked_again[1] += b; put('asked_again', run, null, h, b); }
  }
  return { arms, agreement: Object.fromEntries(Object.entries(pairs).map(([k, [a, b]]) => [k, cohenKappa(a, b)])), differ };
}
if (isMain(import.meta.url)) console.log(JSON.stringify(compare(), null, 1));
