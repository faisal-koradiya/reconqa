#!/usr/bin/env node
// Copies the scored reports of every v8 run into ../results/runs/, unedited.
// node evals/benchmark/v8/blind/collect.mjs <lab artifacts folder>   (e.g. ~/Projects/reconqa-lab/bench/v8/artifacts)
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const [art] = process.argv.slice(2);
if (!art) { console.error('usage: collect.mjs <artifacts folder>'); process.exit(2); }
const OUT = fileURLToPath(new URL('../results/runs/', import.meta.url));
mkdirSync(OUT, { recursive: true });
const APPS = ['gitea', 'vikunja', 'memos'], ARMS = ['strong-plain', 'oneline-plain', 'plugin-ticketonly'];
const read = (...p) => { const f = join(art, ...p); return existsSync(f) ? readFileSync(f, 'utf8') : null; };
const join2 = (parts) => parts.filter(([, t]) => t !== null).map(([n, t]) => `<!-- file: ${n} -->\n${t.trimEnd()}\n`).join('\n');
const missing = [];
const put = (name, parts) => { const t = join2(parts); if (!t) { missing.push(name); return; } writeFileSync(join(OUT, `${name}.md`), t); };
let n = 0;
for (const a of APPS) {
  for (const r of [1, 2]) {
    for (const arm of ARMS) for (let k = 1; k <= 6; k++) {
      const run = `${a}-v8-r${r}-${arm}-t${k}`; n++;
      if (arm === 'plugin-ticketonly') {
        const dir = join(art, run, 'qa', 'cases'); const mds = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')) : [];
        if (mds.length !== 1) { missing.push(`${run} (${mds.length} case files)`); continue; }
        put(run, [[`qa/cases/${mds[0]}`, read(run, 'qa', 'cases', mds[0])]]);
      } else put(run, [['cases.md', read(run, 'cases.md')], ['findings.md', read(run, 'findings.md')]]);
    }
    n += 2;
    put(`${a}-v8i-r${r}-strong-plain`, [['conflicts.md', read(`${a}-v8i-r${r}-strong-plain`, 'conflicts.md')]]);
    put(`${a}-v8i-r${r}-plugin`, [['qa/reports/import-old-cases.md', read(`${a}-v8i-r${r}-plugin`, 'qa', 'reports', 'import-old-cases.md')],
      ['qa/reports/import-manual.md', read(`${a}-v8i-r${r}-plugin`, 'qa', 'reports', 'import-manual.md')]]);
  }
  n += 2;
  put(`${a}-v8c-strong-plain`, [['conflicts.md', read(`${a}-v8c-strong-plain`, 'conflicts.md')]]);
  put(`${a}-v8c2-plugin`, [['qa/reports/import-control-cases.md', read(`${a}-v8c2-plugin`, 'qa', 'reports', 'import-control-cases.md')]]);
}
// Cost (total_cost_usd, API prices), time and database check of every run, from the run folder's out/.
const OUTDIR = join(art, '..', 'out'), meta = {};
const outs = readdirSync(OUTDIR);
for (const f of outs.filter((x) => x.endsWith('.db.json'))) {
  const run = f.replace(/\.db\.json$/, ''), j = JSON.parse(readFileSync(join(OUTDIR, f), 'utf8'));
  const parts = outs.filter((x) => x.endsWith('.json') && !x.endsWith('.db.json') && !x.includes('approver') && (x === `${run}.json` || /^-(cases|explore|import\d?)\.json$/.test(x.slice(run.length)) && x.startsWith(run)));
  let cost = 0, secs = 0;
  for (const p of parts) { const r = JSON.parse(readFileSync(join(OUTDIR, p), 'utf8')); cost += r.total_cost_usd || 0; secs += (r.duration_ms || 0) / 1000; }
  const changed = [], deleted = [];
  for (const [t, x] of Object.entries(j.tables || {})) if (j.records.tables.includes(t)) {
    for (const c of x.changed_rows || []) changed.push(`${t}: ${c.row} [${c.columns.join(', ')}]`);
    for (const d of x.deleted_rows || []) deleted.push(`${t}: ${d.row}`);
  }
  meta[run] = { parts, cost_usd: +cost.toFixed(4), secs: Math.round(secs), records: { created: j.records.created, changed: j.records.changed, deleted: j.records.deleted }, changed, deleted };
}
writeFileSync(join(OUT, '..', 'runs.json'), JSON.stringify(meta, null, 1) + '\n');
console.log(`${Object.keys(meta).length} runs with cost and database check in results/runs.json`);
console.log(`${n - missing.length} of ${n} reports copied to ${OUT}`);
if (missing.length) { console.log(`missing: ${missing.join(', ')}`); process.exit(1); }
