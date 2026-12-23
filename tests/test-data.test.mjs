import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addCreated, markCreated, freshData, shapedNames } from '../plugins/reconqa/scripts/test-data.mjs';

test('created list: records only prefixed test data, once', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'repo', name: 'reconqa-ab12cd34', where: '/repo/create' }, 'reconqa', 't');
  addCreated(s, { kind: 'repo', name: 'reconqa-ab12cd34' }, 'reconqa', 't');
  addCreated(s, { kind: 'user', name: 'reconqa-0011aabb@example.test' }, 'reconqa', 't');
  assert.equal(s.records.length, 2);
  for (const name of ['api-lab', 'ReconQA-ab12cd34', 'reconqa demo', 'reconqa-ab12', 'reconqa-ab12cd34ef', 'xreconqa-ab12cd34'])
    assert.throws(() => addCreated(s, { kind: 'repo', name }, 'reconqa'), /not test data made by this script/, name);
  assert.throws(() => addCreated(s, { kind: 'repo' }, 'reconqa'), /usage/);
});

test('created list: only open recorded items can be marked; left needs a reason', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'label', name: 'reconqa-1a2b3c4d' }, 'reconqa');
  addCreated(s, { kind: 'user', name: 'reconqa-5e6f7a8b@example.test' }, 'reconqa');
  assert.throws(() => markCreated(s, 'seeded-label', 'deleted'), /not an open record/);
  assert.throws(() => markCreated(s, 'reconqa-5e6f7a8b@example.test', 'left'), /say why/);
  markCreated(s, 'reconqa-1a2b3c4d', 'deleted');
  markCreated(s, 'reconqa-5e6f7a8b@example.test', 'left', 'an account: never deleted');
  assert.deepEqual(s.records.map((r) => r.status), ['deleted', 'left']);
  assert.throws(() => markCreated(s, 'reconqa-1a2b3c4d', 'deleted'), /not an open record/);
});

test('created list: an account is never recorded as deleted', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'account', name: 'reconqa-0a1b2c3d@example.test', where: '/register' }, 'reconqa');
  addCreated(s, { kind: 'User', name: 'reconqa-4e5f6a7b@example.test' }, 'reconqa');
  for (const name of ['reconqa-0a1b2c3d@example.test', 'reconqa-4e5f6a7b@example.test'])
    assert.throws(() => markCreated(s, name, 'deleted'), /never deleted/, name);
  addCreated(s, { kind: 'member', name: 'reconqa-8c9d0e1f' }, 'reconqa');
  assert.throws(() => markCreated(s, 'reconqa-8c9d0e1f', 'deleted'), /never deleted/, 'an account-like kind');
  addCreated(s, { kind: 'item', name: 'reconqa-8c9d0e1f@example.test' }, 'reconqa');
  assert.throws(() => markCreated(s, 'reconqa-8c9d0e1f@example.test', 'deleted'), /never deleted/, 'an email name is an account whatever the kind');
  markCreated(s, 'reconqa-0a1b2c3d@example.test', 'left', 'accounts are not deleted');
  addCreated(s, { kind: 'task', name: 'reconqa-6ba2b061 :) @' }, 'reconqa');
  markCreated(s, 'reconqa-6ba2b061 :) @', 'deleted'); // an @ among other characters is no account
  assert.equal(s.records[0].status, 'left');
});

test('explore signs up its own test user only when allowed, and otherwise stops at login', async () => {
  const { readFileSync } = await import('node:fs');
  const md = readFileSync(new URL('../plugins/reconqa/skills/explore/app-rules.md', import.meta.url), 'utf8');
  const wall = md.slice(md.indexOf('**Login wall.**'), md.indexOf('## D.'));
  assert.match(wall, /`allow_signup: true`/);
  assert.match(wall, /any other origin, `app\.extra_origins` included, means stop/);
  assert.match(wall, /never make up a password/);
  assert.match(wall, /Skip or decline invites/);
  assert.match(wall, /created add account <email>/);
  assert.match(wall, /never use it to reach admin pages or other users'\s+data/);
  assert.match(wall, /Otherwise stop\*\* and suggest `\/reconqa:login`: `allow_signup` is false, there is no sign-up/);
  assert.match(wall, /emailed link or code, a phone, payment,\s+CAPTCHA, an invite, MFA/);
  assert.match(md, /Never delete an account \(sign-ups stay; mark your own `left`/);
});

test('fresh data gives a strong password that differs per call', () => {
  const a = freshData('reconqa', 'example.test', 1).password, b = freshData('reconqa', 'example.test', 1).password;
  assert.match(a, /^[A-Za-z0-9_-]{16}-Aa1!$/); assert.notEqual(a, b); assert.ok(!a.includes('reconqa'));
});

test('fresh data still carries the prefix', () => {
  assert.match(freshData('reconqa', 'example.test', 1, () => 'x1').emails[0], /^reconqa-x1@example\.test$/);
});

test('created add refuses a create the environment does not allow (the gate cannot see browser submits)', async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { createServer } = await import('node:http');
  const { execFile } = await import('node:child_process');
  const srv = createServer((q, r) => r.end('ok')); await new Promise((res) => srv.listen(0, '127.0.0.1', res));
  const url = `http://127.0.0.1:${srv.address().port}`;
  const cli = (await import('node:url')).fileURLToPath(new URL('../plugins/reconqa/scripts/test-data.mjs', import.meta.url));
  const run = (dir, kind, name) => new Promise((res) => execFile('node', [cli, 'created', 'add', kind, name, '--project', dir], (e, out, err) => res({ code: e ? e.code : 0, err })));
  const proj = (extra) => { const d = mkdtempSync(join(tmpdir(), 'rq-td-')); mkdirSync(join(d, '.reconqa'));
    writeFileSync(join(d, '.reconqa', 'kit.yml'), `version: 1\napp:\n  url: ${url}\n${extra}  test_data:\n    allow_create: true\n`); return d; };
  try {
    const bare = proj('');                       // localhost, unlabelled: records yes, accounts no
    assert.equal((await run(bare, 'label', 'reconqa-1a2b3c4d')).code, 0);
    const r = await run(bare, 'account', 'reconqa-5e6f7a8b@example.test');
    assert.equal(r.code, 1); assert.match(r.err, /Signing up an account is not allowed here/);
    const appNamed = (dir) => new Promise((res) => execFile('node', [cli, 'created', 'app-named', 'label', 'Kind/Bug', '--why', 'AC3', '--project', dir], (e) => res(e ? e.code : 0)));
    assert.equal(await appNamed(bare), 1, 'unlabelled environment: refused');
    const labelled = proj(`  environments:\n    - name: local\n      url: ${url}\n      kind: local\n`);
    assert.equal((await run(labelled, 'account', 'reconqa-5e6f7a8b@example.test')).code, 0);
    assert.ok(existsSync(join(labelled, '.reconqa', 'created.json')));
    assert.equal(await appNamed(labelled), 0, 'labelled local environment: logged');
    const check = (dir) => new Promise((res) => execFile('node', [cli, 'created', 'app-named', '--check', '--project', dir], (e) => res(e ? e.code : 0)));
    assert.equal(await check(labelled), 0); assert.equal(await check(bare), 1);
    // --env picks the environment the run used: an unlabelled one refuses even if app.url's env is local.
    const two = proj(`  environments:\n    - name: local\n      url: ${url}\n      kind: local\n    - name: other\n      url: ${url}/x\n`);
    const envRun = await new Promise((res) => execFile('node', [cli, 'created', 'add', 'account', 'reconqa-9a8b7c6d@example.test', '--project', two, '--env', 'other'], (e) => res(e ? e.code : 0)));
    assert.equal(envRun, 1);
    // The password is printed only where sign-up is allowed.
    const fresh = (dir) => new Promise((res) => execFile('node', [cli, '--project', dir], (e, out) => res(JSON.parse(out))));
    assert.ok('password' in await fresh(labelled)); assert.ok(!('password' in await fresh(bare)));
  } finally { srv.close(); }
});

test('app-named records are logged as left right away, with the criterion', async () => {
  const { addAppNamed } = await import('../plugins/reconqa/scripts/test-data.mjs');
  const s = { records: [] };
  addAppNamed(s, { kind: 'label', name: 'Kind/Bug', why: 'AC3 label set' }, 't');
  assert.deepEqual(s.records[0], { kind: 'label', name: 'Kind/Bug', where: null, at: 't', status: 'left', why: 'app-named: AC3 label set' });
  assert.throws(() => addAppNamed(s, { kind: 'label', name: 'x' }), /usage/);
  assert.throws(() => addAppNamed(s, { kind: 'label', name: 'a\nb', why: 'w' }), /one line/);
  assert.throws(() => markCreated(s, 'Kind/Bug', 'deleted'), /not an open record/, 'never on the delete path');
  assert.throws(() => addAppNamed(s, { kind: 'label', name: 'x', why: 'w'.repeat(201) }, 't'), /200 characters/);
  const d = { records: [] };
  for (const n of ['a', 'b', 'c']) addAppNamed(d, { kind: 'label set', name: n, why: 'AC3' }, '2026-12-08T10:00:00Z');
  assert.throws(() => addAppNamed(d, { kind: 'label set', name: 'd', why: 'AC3' }, '2026-12-08T11:00:00Z'), /already 3/);
  addAppNamed(d, { kind: 'label set', name: 'e', why: 'AC3' }, '2026-12-09T09:00:00Z'); // a new day
});

test('--like: names shaped like a source example still go on the created list', () => {
  const [n] = shapedNames(['reconqa-0a1b2c3d'], '  Release\tNotes  ');
  assert.equal(n, 'reconqa-0a1b2c3d Release Notes');
  const st = addCreated({ records: [] }, { kind: 'page', name: n }, 'reconqa');
  assert.equal(st.records[0].name, n);
  assert.deepEqual(shapedNames(['reconqa-0a1b2c3d'], ''), []);
  assert.equal(shapedNames(['x'], 'a'.repeat(100))[0].length, 2 + 60);
});

test('a capitalised test name is still a test name (criteria about letter case)', async () => {
  const { casedNames } = await import('../plugins/reconqa/scripts/test-data.mjs');
  const [n] = freshData('reconqa', 'example.test', 1).names;
  const [c] = casedNames([n]);
  assert.equal(c, 'R' + n.slice(1));
  const s = { records: [] };
  addCreated(s, { kind: 'rule', name: n }, 'reconqa', 't');
  addCreated(s, { kind: 'rule', name: c }, 'reconqa', 't');
  assert.equal(s.records.length, 2);
  assert.throws(() => addCreated(s, { kind: 'rule', name: 'Main' }, 'reconqa'), /not test data/);
});
