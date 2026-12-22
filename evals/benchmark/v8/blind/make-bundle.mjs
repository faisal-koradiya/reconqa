#!/usr/bin/env node
// Builds the blind bundle of one app: node evals/benchmark/v8/blind/make-bundle.mjs <app> <out folder> <private map file>
// Reads ../results/runs/ (from collect.mjs) and ../material/<app>/. See PROTOCOL.md.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const [app, out, map] = process.argv.slice(2);
if (!map) { console.error('usage: make-bundle.mjs <app> <out folder> <private map file>'); process.exit(2); }
const V8 = fileURLToPath(new URL('..', import.meta.url)), M = join(V8, 'material', app), RUNS = join(V8, 'results', 'runs');
const runs = readdirSync(RUNS).filter((f) => f.startsWith(`${app}-v8`)).map((f) => f.replace(/\.md$/, ''));
const series = runs.filter((r) => /-v8-r[12]-.*-t[1-6]$/.test(r)), imports = runs.filter((r) => /-v8i-r[12]-/.test(r)), controls = runs.filter((r) => /-v8c2?-/.test(r));
if (series.length !== 36 || imports.length !== 4 || controls.length !== 2) throw new Error(`${app}: ${series.length} series, ${imports.length} import, ${controls.length} control reports`);
const order = (xs) => xs.map((f) => [createHash('sha256').update(`blind-v8:${f}`).digest('hex'), f]).sort().map(([, f]) => f);
const clean = (t) => t
  .replace(/^<!-- file: .* -->$/gm, '<!-- part -->')
  .replace(/^How to read this:[\s\S]*?\n\n/m, '')
  .replace(/\/reconqa:[a-z-]+(?: [a-z]+)?/gi, 'the team').replace(/reconqa-/gi, 'qa-').replace(/reconqa/gi, 'the tool')
  .replace(/\bplugin\b/gi, 'tool').replace(/knowledge[- ]base/gi, 'notes').replace(/\batlas\b/gi, 'app notes');
for (const d of ['reports', 'tickets', 'keys', 'import', 'control']) mkdirSync(join(out, d), { recursive: true });
const link = {};
const emit = (prefix, list, name) => order(list).forEach((run, i) => {
  const id = `${prefix}${String(i + 1).padStart(2, '0')}`; link[id] = run;
  writeFileSync(join(out, 'reports', name(id, run)), clean(readFileSync(join(RUNS, `${run}.md`), 'utf8')));
});
emit('R', series, (id, run) => `${id}-ticket${run.slice(-1)}.md`);
emit('I', imports, (id) => `${id}-import.md`);
emit('C', controls, (id) => `${id}-control.md`);
const base = readdirSync(join(M, 'tickets')).find((f) => !f.includes('-followup-')).replace(/\.md$/, '');
[base, ...[1, 2, 3, 4, 5].map((n) => `${base}-followup-${n}`)].forEach((n, i) => {
  copyFileSync(join(M, 'tickets', `${n}.md`), join(out, 'tickets', `ticket${i + 1}.md`));
  copyFileSync(join(M, 'keys', `${n}.md`), join(out, 'keys', `ticket${i + 1}.md`));
});
copyFileSync(join(M, 'keys', 'import.md'), join(out, 'keys', 'import.md'));
copyFileSync(join(M, 'keys', 'import-control.md'), join(out, 'keys', 'control.md'));
copyFileSync(join(M, 'answers.md'), join(out, 'answers.md'));
copyFileSync(join(M, 'import', 'old-cases.csv'), join(out, 'import', 'old-cases.csv'));
copyFileSync(join(M, 'import', 'manual.md'), join(out, 'import', 'manual.md'));
copyFileSync(join(M, 'import-control', 'old-cases.csv'), join(out, 'control', 'control-cases.csv'));
const notes = JSON.parse(readFileSync(new URL('left-out.json', import.meta.url), 'utf8'))[app];
writeFileSync(join(out, 'CLAUDE.md'), readFileSync(new URL('BRIEF.md', import.meta.url), 'utf8').replace('{{APP_NOTES}}', notes.brief.map((l) => `- ${l}`).join('\n')));
writeFileSync(map, JSON.stringify(link, null, 1) + '\n');
console.log(`${app}: ${Object.keys(link).length} reports in ${out}`);
