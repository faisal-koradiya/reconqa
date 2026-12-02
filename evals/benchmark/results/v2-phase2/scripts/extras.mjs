// C3: seeded sample of "extra findings" (beyond the ticket), 20 per arm, for checking in the app.
// node extras.mjs <bench dir> → score/extras-sample.json (arm hidden in the per-app lists for the checker)
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const S = join(process.argv[2], 'score');
const runmap = JSON.parse(readFileSync(join(S, 'in', 'runmap.json'), 'utf8'));
const all = [];
for (const app of Object.keys(runmap)) {
  let t = JSON.parse(readFileSync(join(S, 'judged', app + '.json'), 'utf8')).result; const runs = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)).runs;
  for (const m of runmap[app]) for (const f of (runs.find((r) => r.run === m.run)?.extra_findings ?? [])) all.push({ app, lab: m.lab, arm: m.lab.includes('-plugin-') ? 'plugin' : 'plain', finding: f });
}
let seed = 42; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const pick = (arm, n) => { const xs = all.filter((x) => x.arm === arm), out = []; while (out.length < n && xs.length) out.push(xs.splice(Math.floor(rnd() * xs.length), 1)[0]); return out; };
const sample = [...pick('plain', 20), ...pick('plugin', 20)].map((x, i) => ({ id: `X${String(i + 1).padStart(2, '0')}`, ...x }));
writeFileSync(join(S, 'extras-sample.json'), JSON.stringify(sample, null, 1));
console.log(`extra findings: plain ${all.filter((x) => x.arm === 'plain').length}, ReconQA ${all.filter((x) => x.arm === 'plugin').length}; sampled 20 each`);
for (const x of [...sample].sort((a, b) => a.app.localeCompare(b.app))) console.log(x.id, x.app.padEnd(11), x.arm.padEnd(6), x.finding);
