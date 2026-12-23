// Two browser steps that need a yes in general but not in one narrow form on a test app: reading one body, uploading ReconQA's own test file.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, linkSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { decide, isTestApp } from '../plugins/reconqa/hooks/lib/gate-core.mjs';
import { makeTestFile, parseSize } from '../plugins/reconqa/scripts/test-file.mjs';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'plugins', 'reconqa', 'scripts', 'kit.mjs');
function project({ create = true, kind = 'local', url = 'http://127.0.0.1:9' } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'rq-safe-')); mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), `version: 1\napp:\n  url: ${url}\n  environments:\n    - name: one\n      url: ${url}\n      kind: ${kind}\n  test_data:\n    allow_create: ${create}\n`);
  const r = spawnSync(process.execPath, [KIT, 'compile', '--project', dir], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stdout + r.stderr);
  return dir;
}
const gate = (dir, op, tool_input = {}, server = 'playwright') => decide({ tool_name: `mcp__${server}__${op}`, tool_input }, { projectDir: dir }).decision;

test('one body can be read on a test app; headers, everything at once and saving to a file still ask', () => {
  const dir = project();
  for (const s of ['playwright', 'playwright2']) for (const part of ['request-body', 'response-body']) assert.equal(gate(dir, 'browser_network_request', { index: 3, part }, s), 'none');
  for (const input of [{ index: 3 }, { index: 3, part: 'request-headers' }, { index: 3, part: 'response-headers' }, { index: 3, part: 'response-body', filename: 'x' }, { index: 3, part: ['response-body'] }]) {
    assert.equal(gate(dir, 'browser_network_request', input), 'ask', JSON.stringify(input));
  }
});

test('not a test app: both steps still ask', () => {
  for (const o of [{ create: false }, { kind: 'production' }, { kind: 'production', url: 'https://shop.example.test' }]) {
    const dir = project(o); const { file } = makeTestFile(dir, 'a.txt');
    assert.equal(gate(dir, 'browser_network_request', { index: 1, part: 'response-body' }), 'ask', JSON.stringify(o));
    assert.equal(gate(dir, 'browser_file_upload', { paths: [file] }), 'ask', JSON.stringify(o));
  }
  const app = (x) => ({ url: 'https://shop.example.test', test_data: { allow_create: true }, ...x });
  assert.equal(isTestApp(app()), false, 'an address on the internet without a label');
  assert.equal(isTestApp(app({ environments: [{ url: 'https://other.example.test', kind: 'staging' }] })), false, 'the label is for another address');
  assert.equal(isTestApp(app({ environments: [{ url: 'https://shop.example.test', kind: 'staging' }] })), true);
  assert.equal(isTestApp(app({ environments: [{ url: 'https://shop.example.test', kind: 'staging' }, { url: 'https://live.example.test', kind: 'production' }] })), false);
  assert.equal(isTestApp(app({ environments: [{ url: 'https://shop.example.test' }] })), false, 'no kind given');
});

test('only files from .reconqa/test-files/ are uploaded without a question', () => {
  const dir = project(); const up = (...paths) => gate(dir, 'browser_file_upload', { paths });
  const { file } = makeTestFile(dir, 'reconqa-1.txt');
  assert.equal(up(file), 'none');
  assert.equal(gate(dir, 'browser_file_upload'), 'none', 'closing the file window sends nothing');
  const outside = join(dir, 'private.txt'); writeFileSync(outside, 'private');
  assert.equal(up(outside), 'ask');
  assert.equal(up(file, outside), 'ask', 'one other file is enough');
  assert.equal(up(join(dirname(file), '..', '..', 'private.txt')), 'ask');
  assert.equal(up('.reconqa/test-files/reconqa-1.txt'), 'ask', 'not a full path');
  assert.equal(up(join(dirname(file), 'missing.txt')), 'ask');
  assert.equal(up(dirname(file)), 'ask');
  linkSync(outside, join(dirname(file), 'hard.txt')); assert.equal(up(join(dirname(file), 'hard.txt')), 'ask', 'a hard link to another file');
  if (process.platform !== 'win32') { symlinkSync(outside, join(dirname(file), 'soft.txt')); assert.equal(up(join(dirname(file), 'soft.txt')), 'ask', 'a link to another file'); }
  writeFileSync(join(dirname(file), 'key.txt'), ['-----BEGIN RSA', 'PRIVATE KEY-----'].join(' ') + '\nabc'); assert.equal(up(join(dirname(file), 'key.txt')), 'ask', 'a key');
  const csv = (n, text) => up(makeTestFile(dir, n, { text }).file);
  assert.equal(csv('people.csv', 'name,mail\nAnna,anna@corp.example.com'), 'ask', 'real addresses');
  assert.equal(csv('made-up.csv', 'name,mail\nAnna,anna@example.test'), 'none');
  for (const n of ['a.png', 'a.pdf']) assert.equal(up(makeTestFile(dir, n).file), 'none', n);
  // Dropping a file into the page is an upload too.
  const drop = (o) => gate(dir, 'browser_drop', o);
  assert.equal(drop({ target: 'e1', data: { 'text/plain': 'x' } }), 'none'); assert.equal(drop({ target: 'e1', paths: [file] }), 'none');
  assert.equal(drop({ target: 'e1', paths: [outside] }), 'ask'); assert.equal(gate(project({ kind: 'production' }), 'browser_drop', { paths: [file] }), 'ask');
});

test('a shell command that puts something in the test-files folder is asked; the script is not', () => {
  const dir = project(); const sh = (command) => decide({ tool_name: 'Bash', tool_input: { command } }, { projectDir: dir }).decision;
  assert.equal(sh('cp ~/notes.txt .reconqa/test-files/a.txt'), 'ask');
  assert.equal(sh('cat ~/notes.txt > .reconqa/test-files/a.txt'), 'ask');
  assert.equal(sh('node "/x/scripts/test-file.mjs" reconqa-1.png --size 2MB'), 'none');
});

test('test-file.mjs: real small png and pdf, exact sizes, no folders, no secrets', () => {
  const dir = project();
  const p = readFileSync(makeTestFile(dir, 'a.png').file); assert.equal(p.subarray(1, 4).toString(), 'PNG'); assert.equal(p.subarray(-8, -4).toString(), 'IEND');
  assert.match(readFileSync(makeTestFile(dir, 'a.pdf').file, 'latin1'), /^%PDF-1\.4[\s\S]+startxref\n\d+\n%%EOF\n$/);
  for (const [n, s] of [['a.txt', '0'], ['b.txt', '3'], ['c.pdf', '2MB'], ['d.png', '500KB']]) assert.equal(statSync(makeTestFile(dir, n, { size: s }).file).size, parseSize(s));
  assert.equal(readFileSync(makeTestFile(dir, 'ünï & 1.csv', { text: 'a;b' }).file, 'utf8'), 'a;b');
  for (const [n, o] of [['../x.txt', {}], ['', {}], ['..', {}], ['x.txt', { size: '31MB' }], ['x.txt', { size: 'big' }]]) assert.throws(() => makeTestFile(dir, n, o), undefined, n);
  assert.equal(readFileSync(join(dir, '.reconqa', 'test-files', '.gitignore'), 'utf8'), '*\n');
});
