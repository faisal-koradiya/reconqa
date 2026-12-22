#!/usr/bin/env node
// Builds the blind bundle: node evals/benchmark/v6/blind/make-bundle.mjs <out folder> <private map file>
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const [out, map] = process.argv.slice(2);
if (!map) { console.error('usage: make-bundle.mjs <out folder> <private map file>'); process.exit(2); }
const V6 = 'evals/benchmark/v6';
const files = readdirSync(`${V6}/results/runs`).filter((f) => /^gitea-v6-r[12]-.*-t[1-6]\.md$/.test(f));
if (files.length !== 36) throw new Error(`expected 36 reports, found ${files.length}`);
// A fixed shuffle: sorted by hash, so the bundle can be rebuilt.
const order = files.map((f) => [createHash('sha256').update(`blind-v6:${f}`).digest('hex'), f]).sort().map(([, f]) => f);
const clean = (t) => t.replace(/\/reconqa:[a-z-]+(?: [a-z]+)?/gi, 'the team').replace(/reconqa-/gi, 'qa-').replace(/reconqa/gi, 'the tool').replace(/\bplugin\b/gi, 'tool').replace(/knowledge[- ]base/gi, 'notes');
for (const d of ['reports', 'tickets', 'keys']) mkdirSync(join(out, d), { recursive: true });
const link = {};
order.forEach((f, i) => {
  const id = `R${String(i + 1).padStart(2, '0')}`; const t = f.match(/-t(\d)\.md$/)[1];
  link[id] = f;
  writeFileSync(join(out, 'reports', `${id}-ticket${t}.md`), clean(readFileSync(`${V6}/results/runs/${f}`, 'utf8')));
});
const names = ['gitea-issue-page', ...[1, 2, 3, 4, 5].map((n) => `gitea-issue-page-followup-${n}`)];
names.forEach((n, i) => { copyFileSync(`${V6}/material/tickets/${n}.md`, join(out, 'tickets', `ticket${i + 1}.md`)); copyFileSync(`${V6}/material/keys/${n}.md`, join(out, 'keys', `ticket${i + 1}.md`)); });
copyFileSync(`${V6}/material/answers.md`, join(out, 'answers.md'));
writeFileSync(map, JSON.stringify(link, null, 1) + '\n');
console.log(`36 reports in ${out}`);
