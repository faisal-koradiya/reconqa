#!/usr/bin/env node
// Makes a file for an upload check, in .reconqa/test-files/. Only these files may be uploaded without a question.
//   node test-file.mjs <name.txt|csv|png|pdf|...> [--size 12MB] [--text "content"] [--project <dir>]
// A .png and .pdf are real, tiny files that open; --size fills them up. Any other ending gets plain text (good for "wrong type" checks).
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import { deflateSync } from 'node:zlib';
import { isMain } from './lib/paths.mjs';
import { looksSecret } from './lib/kit.mjs';

const MAX = 30 * 1024 * 1024;
export function parseSize(s) {
  const m = /^(\d+(?:\.\d+)?)\s*(b|kb|mb)?$/i.exec(String(s).trim());
  return m ? Math.round(Number(m[1]) * { b: 1, kb: 1024, mb: 1024 * 1024 }[(m[2] ?? 'b').toLowerCase()]) : NaN;
}
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function png() {
  const chunk = (type, data) => { const t = Buffer.concat([Buffer.from(type), data]); const len = Buffer.alloc(4), c = Buffer.alloc(4); len.writeUInt32BE(data.length); c.writeUInt32BE(crc(t)); return Buffer.concat([len, t, c]); };
  const w = 40, head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(w, 4); head.set([8, 2, 0, 0, 0], 8);
  const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3, 0x5a)]);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', deflateSync(Buffer.concat(Array(w).fill(row)))), chunk('IEND', Buffer.alloc(0))]);
}
function pdf() {
  const objs = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]>>'];
  let out = '%PDF-1.4\n'; const at = [];
  objs.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj${o}endobj\n`; });
  const x = out.length;
  out += `xref\n0 4\n0000000000 65535 f \n${at.map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer<</Size 4/Root 1 0 R>>\nstartxref\n${x}\n%%EOF\n`;
  return Buffer.from(out);
}
export function makeTestFile(project, name, { size, text = 'ReconQA test file\n' } = {}) {
  if (!/^[^\\/:*?"<>|\u0000-\u001f]{1,200}$/.test(name) || /^\.+$/.test(name)) throw new Error('give a file name only, without a folder');
  if (looksSecret(text)) throw new Error('the text looks like a secret');
  const ext = extname(name).toLowerCase();
  let data = ext === '.png' ? png() : ext === '.pdf' ? pdf() : Buffer.from(text);
  if (size !== undefined) {
    const n = parseSize(size);
    if (!(n >= 0) || n > MAX) throw new Error('--size must be between 0 and 30MB, e.g. 500KB or 12MB');
    if (n >= data.length) data = Buffer.concat([data, Buffer.alloc(n - data.length, ext === '.png' || ext === '.pdf' ? 0 : 'x')]);
    else if (ext === '.png' || ext === '.pdf') throw new Error(`a ${ext} file needs at least ${data.length} bytes`);
    else data = data.subarray(0, n);
  }
  const root = resolve(project);
  if (!existsSync(join(root, '.reconqa'))) throw new Error('no .reconqa folder here; run /reconqa:setup first');
  const dir = join(root, '.reconqa', 'test-files'); mkdirSync(dir, { recursive: true });
  const file = join(dir, name);
  writeFileSync(join(dir, '.gitignore'), '*\n'); writeFileSync(file, data);
  return { file, bytes: data.length };
}

if (isMain(import.meta.url)) {
  const a = process.argv.slice(2), opt = (n) => { const i = a.indexOf(n); return i >= 0 ? a.splice(i, 2)[1] : undefined; };
  const project = opt('--project') ?? '.', size = opt('--size'), text = opt('--text');
  try { const r = makeTestFile(project, a[0] ?? '', { size, text }); console.log(`${r.file}\n${r.bytes} bytes`); } catch (e) { console.error(e.message); process.exit(1); }
}
