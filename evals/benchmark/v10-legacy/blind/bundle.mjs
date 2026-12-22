#!/usr/bin/env node
// Blind bundle: node bundle.mjs <reports folder: <run>.md> <new out folder> <private map.json>
import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSummary } from '../../../../plugins/reconqa/scripts/lib/summary-block.mjs';
const [rep, out, map] = process.argv.slice(2);
if (!map || existsSync(out)) { console.error('usage: bundle.mjs <reports> <new out folder> <map.json>'); process.exit(2); }
const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const h = (s) => createHash('sha256').update(`v10:${s}`).digest('hex');
mkdirSync(join(out, 'reports'), { recursive: true }); mkdirSync(join(out, 'scores'));
const m = {};
readdirSync(rep).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort((a, b) => h(a).localeCompare(h(b))).forEach((r, i) => {
  const id = `R${String(i + 1).padStart(2, '0')}`; m[id] = r;
  const text = stripSummary(readFileSync(join(rep, `${r}.md`), 'utf8')).replace(/\/?reconqa:[a-z-]+/gi, 'the tool').replace(/reconqa-/gi, 'qa-').replace(/reconqa/gi, 'tester')
    .replace(/\bplugin\b/gi, 'tool').replace(/knowledge base/gi, 'team files').replace(/^(.*)Atlas:[^·\n]*·?/gm, '$1').replace(/ \+ atlas [\w.-]+\.md/g, '');
  writeFileSync(join(out, 'reports', `${id}.md`), `Ticket: ${r.split('__')[0]}\n\n${text}`);
});
cpSync(here('../tickets'), join(out, 'tickets'), { recursive: true }); copyFileSync(here('../KEY.md'), join(out, 'KEY.md')); copyFileSync(here('BRIEF.md'), join(out, 'CLAUDE.md'));
writeFileSync(map, `${JSON.stringify(m, null, 1)}\n`); console.log(`${Object.keys(m).length} reports`);
