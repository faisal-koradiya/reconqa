#!/usr/bin/env node
// Blind bundle: node bundle.mjs <material folder with KEY.md and tickets/> <reports folder: <run>.md> <out folder> <private map.json>
import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const [mat, rep, out, map] = process.argv.slice(2);
if (!map) { console.error('usage: bundle.mjs <material> <reports> <out> <map.json>'); process.exit(2); }
const runs = readdirSync(rep).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
const h = (s) => createHash('sha256').update(`key1:${s}`).digest('hex');
mkdirSync(join(out, 'reports'), { recursive: true }); mkdirSync(join(out, 'scores'), { recursive: true });
const m = {};
runs.sort((a, b) => h(a).localeCompare(h(b))).forEach((r, i) => {
  const id = `R${String(i + 1).padStart(2, '0')}`, ticket = r.split('__')[0]; m[id] = r;
  const text = readFileSync(join(rep, `${r}.md`), 'utf8').replace(/\/?reconqa:[a-z-]+/gi, 'the tool').replace(/reconqa-/gi, 'qa-').replace(/reconqa/gi, 'tester').replace(/\bplugin\b/gi, 'tool').replace(/knowledge base/gi, 'team files').replace(/^(.*)Atlas:[^·\n]*·?/gm, '$1');
  writeFileSync(join(out, 'reports', `${id}.md`), `Ticket: ${ticket}\n\n${text}`);
});
cpSync(join(mat, 'tickets'), join(out, 'tickets'), { recursive: true });
copyFileSync(join(mat, 'KEY.md'), join(out, 'KEY.md'));
copyFileSync(fileURLToPath(new URL('BRIEF.md', import.meta.url)), join(out, 'CLAUDE.md'));
writeFileSync(map, JSON.stringify(m, null, 1) + '\n'); console.log(`${runs.length} reports`);
