// Built-in API driver (plugins/reconqa/drivers/api): paths, write rules, secrets, login, spec, gate, preflight.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { settings, resolvePath, redact, summariseSpec, createDriver, TOOL_LIST, DriverError, expandRepeats } from '../plugins/reconqa/drivers/api/core.mjs';
import { loadAppMaps } from '../plugins/reconqa/scripts/lib/app-maps.mjs';
import { compile, load } from '../plugins/reconqa/scripts/lib/kit.mjs';
import { decide } from '../plugins/reconqa/hooks/lib/gate-core.mjs';
import { preflight } from '../plugins/reconqa/scripts/preflight.mjs';

const cfg = (api = {}, extra = {}) => ({ app: { target: 'api', api: { base_url: 'http://localhost:3101', ...api }, test_data: { allow_create: true, prefix: 'reconqa' }, ...extra } });

// Fake fetch: records requests, answers from a handler.
function fakeFetch(handler = () => ({ status: 200, body: { ok: true } })) {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    const u = new URL(url);
    calls.push({ url: u, method: init.method ?? 'GET', headers: init.headers ?? {}, body: init.body });
    const r = handler(u, init) ?? {};
    const h = new Headers({ 'content-type': 'application/json', ...(r.headers ?? {}) });
    return new Response(typeof r.body === 'string' ? r.body : JSON.stringify(r.body ?? {}), { status: r.status ?? 200, headers: h });
  };
  return { calls, fetchImpl };
}
const driver = (c, f, env = {}) => createDriver({ config: () => c, fetchImpl: f.fetchImpl, env });

test('settings: api target and base URL required; production refused; writes only on a test server', () => {
  assert.throws(() => settings({ app: { target: 'web' } }), /not "api"/);
  assert.throws(() => settings({ app: { target: 'api', api: {} } }), /base_url/);
  assert.throws(() => settings(cfg({ base_url: 'http://u:p@localhost:1' })), /user:password/);
  assert.equal(settings(cfg()).allowWrite, true);
  assert.equal(settings(cfg({ base_url: 'https://api.example.com' })).allowWrite, false, 'remote host without a test environment');
  const staging = cfg({ base_url: 'https://api.example.com' }, { environments: [{ name: 'stg', url: 'https://api.example.com', kind: 'staging' }] });
  assert.equal(settings(staging).allowWrite, true);
  const prod = cfg({ base_url: 'https://api.example.com' }, { environments: [{ name: 'live', url: 'https://api.example.com', kind: 'production' }] });
  assert.throws(() => settings(prod), /production/);
  assert.throws(() => settings(cfg({ token_env: 'my token' })), /environment variable name/);
});

test('paths stay on the API server', () => {
  const st = settings(cfg({ base_url: 'http://localhost:3101/api/v1' }));
  assert.equal(resolvePath(st, '/users/1', { a: 1 }).href, 'http://localhost:3101/api/v1/users/1?a=1');
  for (const bad of ['users', 'http://evil.test/x', '//evil.test/x', '/a/../b', '/a\\b', '/a b', '/..']) {
    assert.throws(() => resolvePath(st, bad), DriverError, bad);
  }
});

test('secrets are hidden: password-like keys, JWTs, set-cookie never shown', async () => {
  assert.deepEqual(redact({ user: { name: 'a', password: 'x', apiKey: 'k', nested: [{ token: 't' }] }, empty: { password: '' } }),
    { user: { name: 'a', password: '[hidden]', apiKey: '[hidden]', nested: [{ token: '[hidden]' }] }, empty: { password: '' } });
  const f = fakeFetch(() => ({ body: { id: 1, note: 'eyJhbGciOi.eyJzdWIi.sig' }, headers: { 'set-cookie': 'sid=abc; HttpOnly' } }));
  const out = await driver(cfg(), f).api_get({ path: '/me' });
  assert.doesNotMatch(out, /abc|eyJ|set-cookie/i);
  assert.match(out, /GET \/me → 200/);
});

test('writes: off without allow_create; PUT, PATCH and DELETE only on records this run created', async () => {
  const f = fakeFetch((u, init) => (init.method === 'POST' ? { status: 201, body: { transaction: { id: 'abc123', title: 'reconqa-x' } } } : { status: 200, body: {} }));
  const off = driver(cfg({}, { test_data: { allow_create: false } }), f);
  await assert.rejects(off.api_send({ method: 'POST', path: '/items', body: {} }), /allow_create/);
  const t = driver(cfg(), f);
  await assert.rejects(t.api_send({ method: 'PATCH', path: '/items/seeded-1', body: {} }), /records this run created/);
  await assert.rejects(t.api_delete({ path: '/items/seeded-1' }), /records this run created/);
  await assert.rejects(t.api_send({ method: 'DELETE', path: '/items/1' }), /POST, PUT or PATCH/);
  await assert.rejects(t.api_get({ method: 'POST', path: '/items' }), /api_send/);
  const created = await t.api_send({ method: 'POST', path: '/items', body: { title: 'reconqa-x' } });
  assert.match(created, /Created \/items\/abc123/);
  assert.doesNotMatch(created, /Warning/);
  assert.match(await t.api_send({ method: 'PATCH', path: '/items/abc123', body: { title: 'reconqa-y' } }), /PATCH \/items\/abc123 → 200/);
  assert.match(await t.api_delete({ path: '/items/abc123' }), /DELETE \/items\/abc123 → 200/);
  assert.match(await t.api_created(), /No records/);
  const loc = driver(cfg(), fakeFetch(() => ({ status: 201, body: {}, headers: { location: 'http://localhost:3101/things/9' } })));
  assert.match(await loc.api_send({ method: 'POST', path: '/things', body: { n: 1 } }), /Created \/things\/9[\s\S]*Warning: the request had no "reconqa"/);
});

test('remote server without a test environment: no writes even with allow_create', async () => {
  const t = driver(cfg({ base_url: 'https://api.example.com' }), fakeFetch());
  await assert.rejects(t.api_send({ method: 'POST', path: '/x', body: {} }), /local or test server/);
});

test('login: credentials from environment variables, session kept, never shown; token header from env', async () => {
  const f = fakeFetch((u) => (u.pathname === '/login' ? { status: 200, body: { user: { id: 1, password: 'hash' } }, headers: { 'set-cookie': 'connect.sid=s%3Aabc; Path=/; HttpOnly' } } : { body: {} }));
  const c = cfg({ login: { path: '/login', body_env: { username: 'QA_USER', password: 'QA_PASS' } } });
  await assert.rejects(driver(c, f, {}).api_login(), /QA_USER is empty/);
  const t = driver(c, f, { QA_USER: 'tester', QA_PASS: 'pw-123' });
  const out = await t.api_login();
  assert.match(out, /Logged in \(200\)/);
  assert.doesNotMatch(out, /pw-123|abc|hash/);
  assert.equal(JSON.parse(f.calls[0].body).password, 'pw-123');
  await t.api_get({ path: '/me' });
  assert.equal(f.calls[1].headers.cookie, 'connect.sid=s%3Aabc');
  const tok = fakeFetch();
  await driver(cfg({ token_env: 'QA_TOKEN' }), tok, { QA_TOKEN: 't0k' }).api_get({ path: '/me' });
  assert.equal(tok.calls[0].headers.authorization, 'Bearer t0k');
  await assert.rejects(driver(cfg({ token_env: 'QA_TOKEN' }), tok, {}).api_get({ path: '/me' }), /QA_TOKEN/);
});

test('spec summary: paths, required fields, limits, $ref and responses', () => {
  const spec = {
    openapi: '3.0.0', info: { title: 'Demo', version: '1' },
    components: { schemas: { Item: { type: 'object', required: ['title'], properties: { title: { type: 'string', maxLength: 40 }, qty: { type: 'integer', minimum: 1 } } } } },
    paths: { '/items': { post: { summary: 'Add', requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Item' } } } }, responses: { 201: { description: 'Created' }, 422: { description: 'Invalid' } } }, get: {} } },
  };
  const s = summariseSpec(spec);
  assert.match(s, /POST \/items — Add required: title fields: title \(string max 40\), qty \(integer ≥1\) \| responses: 201 Created; 422 Invalid/);
  assert.match(s, /GET \/items/);
  assert.throws(() => summariseSpec({}), /paths/);
});

test('tool map lists every API tool; the gate asks before deletes and denies unknown tools', () => {
  const map = loadAppMaps()['http-api'];
  assert.equal(map.target, 'api');
  const listed = new Set([...map.allow, ...map.ask, ...map.deny]);
  assert.deepEqual(TOOL_LIST.map((t) => t.name).filter((n) => !listed.has(n)), []);
  assert.deepEqual([...listed].filter((n) => !TOOL_LIST.some((t) => t.name === n)), []);
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-api-'));
  mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), 'version: 1\napp:\n  target: api\n  api:\n    base_url: http://localhost:3101\n    login:\n      path: /login\n      body_env:\n        username: QA_USER\n        password: QA_PASS\ncapabilities:\n  app_driver:\n    tool: http-api\n');
  assert.deepEqual(load(dir).errors, []);
  compile(dir);
  const d = (tool) => decide({ tool_name: `mcp__reconqa-api__${tool}`, tool_input: {} }, { projectDir: dir });
  assert.equal(d('api_get').decision, 'none');
  // cleanup: own (default): the driver limits deletes to its own prefixed records, so the gate lets them through
  assert.equal(d('api_delete').decision, 'none');
  assert.equal(d('api_raw').decision, 'deny');
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), readFileSync(join(dir, '.reconqa', 'kit.yml'), 'utf8').replace('  api:\n', '  test_data:\n    cleanup: keep\n  api:\n'));
  assert.deepEqual(load(dir).errors, []);
  compile(dir);
  assert.equal(d('api_delete').decision, 'ask');
  // the gate refuses the created list to anything but test-data.mjs
  const g = (tool, input) => decide({ tool_name: tool, tool_input: input }, { projectDir: dir }).decision;
  assert.equal(g('Write', { file_path: join(dir, '.reconqa', 'created.json'), content: '{}' }), 'deny');
  assert.equal(g('Bash', { command: 'echo {} > .reconqa/created.json' }), 'deny');
  assert.equal(g('Bash', { command: 'node scripts/test-data.mjs created add repo reconqa-0123abcd --project .' }), 'none');
});

test('cleanup own: only a clearly new prefixed record is deleted without asking', async () => {
  // POST answers: /tagged → 201 with the prefix echoed; /plain → 201 without prefix in the request;
  // /upsert → 200, existing record (find-or-create); /echo → 201 but the id came from the request
  const f = () => fakeFetch((u, init) => {
    if (init.method !== 'POST') return { status: 200, body: {} };
    const b = JSON.parse(init.body ?? '{}');
    if (u.pathname === '/upsert') return { status: 200, body: { id: 'm7', note: b.note } };
    if (u.pathname === '/echo') return { status: 201, body: { id: b.id, name: b.name } };
    return { status: 201, body: { id: u.pathname === '/tagged' ? 't1' : 'u1', name: b.name } };
  });
  const own = driver(cfg(), f());
  await own.api_send({ method: 'POST', path: '/tagged', body: { name: 'reconqa-a' } });
  assert.match(await own.api_send({ method: 'POST', path: '/plain', body: { name: 'x' } }), /will not delete it on its own/);
  assert.match(await own.api_send({ method: 'POST', path: '/upsert', body: { user_id: 3, note: 'reconqa-b' } }), /doesn't show a new record/);
  assert.match(await own.api_send({ method: 'POST', path: '/echo', body: { id: 'real42', name: 'reconqa-c' } }), /doesn't show a new record/);
  assert.match(await own.api_created(), /\/plain\/u1 \(no "reconqa" value/);
  assert.match(await own.api_delete({ path: '/tagged/t1' }), /DELETE \/tagged\/t1 → 200/);
  for (const p of ['/plain/u1', '/upsert/m7', '/echo/real42']) await assert.rejects(own.api_delete({ path: p }), /not clearly a new "reconqa" test record/, p);
  await assert.rejects(own.api_delete({ path: '/tagged/t1' }), /records this run created/); // deleted already
  await assert.rejects(own.api_send({ method: 'POST', path: '/', body: { name: 'reconqa-d' } }), /API base itself/);
  const keep = driver(cfg({}, { test_data: { allow_create: true, prefix: 'reconqa', cleanup: 'keep' } }), f());
  await keep.api_send({ method: 'POST', path: '/upsert', body: { note: 'reconqa-e' } });
  assert.match(await keep.api_delete({ path: '/upsert/m7' }), /DELETE \/upsert\/m7 → 200/); // asked by the gate instead
});

test('kit: login values must be environment variable names, not passwords', () => {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-api-'));
  mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), 'version: 1\napp:\n  target: api\n  api:\n    base_url: http://localhost:3101\n    login:\n      path: /login\n      body_env:\n        password: s3cret!\n');
  assert.ok(load(dir).errors.length > 0);
});

test('preflight (api): reachable server passes, 5xx and no answer stop', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-api-'));
  mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), 'version: 1\napp:\n  target: api\n  api:\n    base_url: http://localhost:3101\n  test_data:\n    allow_create: true\ncapabilities:\n  app_driver:\n    tool: http-api\n');
  const ok = await preflight(dir, undefined, { fetchImpl: async () => new Response('', { status: 404 }) });
  assert.equal(ok.ok, true);
  assert.equal(ok.allow_create, true);
  assert.match((await preflight(dir, undefined, { fetchImpl: async () => new Response('', { status: 503 }) })).reason, /503/);
  assert.match((await preflight(dir, undefined, { fetchImpl: async () => { throw Object.assign(new Error('x'), { cause: { code: 'ECONNREFUSED' } }); } })).reason, /ECONNREFUSED/);
});

test('gate: shell commands that print environment variables or name the login variables are blocked', () => {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-api-'));
  mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), 'version: 1\napp:\n  target: api\n  api:\n    base_url: http://localhost:3101\n    login:\n      path: /login\n      body_env:\n        username: QA_USER\n        password: QA_PASS\ncapabilities:\n  app_driver:\n    tool: http-api\n');
  compile(dir);
  const bash = (command) => decide({ tool_name: 'Bash', tool_input: { command } }, { projectDir: dir }).decision;
  for (const c of ['printenv', 'env', 'env | grep QA', 'echo $QA_PASS', 'echo "${QA_USER}"', 'node -p "process.env"', 'cat /proc/self/environ',
    'python3 -c "import os; print(os.environ)"', 'export -p', 'ls; set', '$env:QA_PASS', 'Get-ChildItem env:']) {
    assert.equal(bash(c), 'deny', c);
  }
  for (const c of ['node plugins/reconqa/scripts/kit.mjs validate --project .', 'npm test', 'env FOO=1 node x.mjs', 'git status', 'echo setting']) {
    assert.notEqual(bash(c), 'deny', c);
  }
});

test('security review fixes (API): risky POSTs refused, own-record detection is strict, encoded paths, secrets', async () => {
  const f = fakeFetch((u, init) => {
    if (u.pathname === '/orders') return { status: 201, body: { customer: { id: 3 }, total: 1 } };
    if (u.pathname === '/things') return { status: 201, body: {}, headers: { location: 'http://localhost:3101/' } };
    if (u.pathname === '/echo') return { status: 200, body: 'your password is pw-123 ok', headers: { 'content-type': 'text/plain', location: '/next?token=abc' } };
    return { status: 201, body: { id: 'n1' } };
  });
  const t = driver(cfg({ login: { path: '/login', body_env: { password: 'QA_PASS' } } }), f, { QA_PASS: 'pw-123' });
  for (const p of ['/users/1/reset-password', '/graphql', '/admin/roles', '/payments', '/orders/9/refund']) {
    await assert.rejects(t.api_send({ method: 'POST', path: p, body: {} }), /does not send POST|existing record/, p);
  }
  await assert.rejects(t.api_send({ method: 'POST', path: '/users/42/comments', body: {} }), /existing record/);
  assert.match(await t.api_send({ method: 'POST', path: '/v1/items', body: { n: 'reconqa' } }), /Created \/v1\/items\/n1/);
  // nested id next to other keys, and a Location at or above the collection, are not "own records"
  await t.api_send({ method: 'POST', path: '/things', body: { n: 'reconqa' } });
  assert.doesNotMatch(await t.api_created(), /^\/$|\/things\n|customer/m);
  await assert.rejects(t.api_delete({ path: '/users/1' }), /records this run created/);
  await assert.rejects(t.api_send({ method: 'PUT', path: '/v1/items/n1/%2E%2E%2Fn2', body: {} }), /path must be relative/);
  const echo = await t.api_get({ path: '/echo' });
  assert.doesNotMatch(echo, /pw-123|token=abc/);
  assert.deepEqual(redact({ jwt: 'x', access_token: 'y', csrf: 'z', otp: '1' }), { jwt: '[hidden]', access_token: '[hidden]', csrf: '[hidden]', otp: '[hidden]' });
  await assert.rejects(driver(cfg({}, { test_data: { allow_create: false } }), f).api_delete({ path: '/x/1' }), /Deleting is off/);
});

test('security review fixes (gate): more env-printing forms and adb file and log reads blocked', () => {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-api-'));
  mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), 'version: 1\n');
  compile(dir);
  const bash = (command) => decide({ tool_name: 'Bash', tool_input: { command } }, { projectDir: dir }).decision;
  for (const c of ['export', 'declare -p', 'typeset -x', '/usr/bin/env', 'compgen -e', 'ps eww', 'ps auxe', "perl -e 'print %ENV'", "ruby -e 'p ENV'",
    `node -p "process['env']"`, 'cat /proc/1/environ', '[Environment]::GetEnvironmentVariables()',
    'adb pull /sdcard/DCIM', 'adb -s emulator-5554 backup -all', 'adb bugreport', 'adb logcat -d', 'adb connect 10.0.0.2']) {
    assert.equal(bash(c), 'deny', c);
  }
  for (const c of ['npm test', 'git status', 'adb devices', 'adb version', 'ps aux', 'export FOO=1']) assert.notEqual(bash(c), 'deny', c);
});

test('a nested id next to other keys never becomes an own record; a single wrapper does', async () => {
  const nested = driver(cfg(), fakeFetch(() => ({ status: 201, body: { widget: { name: 'reconqa' }, owner: { id: 3 } } })));
  assert.doesNotMatch(await nested.api_send({ method: 'POST', path: '/widgets', body: { name: 'reconqa' } }), /Created/);
  assert.match(await nested.api_created(), /No records/);
  const wrapped = driver(cfg(), fakeFetch(() => ({ status: 200, body: { account: { id: 'Ab12cd', name: 'reconqa' } } })));
  assert.match(await wrapped.api_send({ method: 'POST', path: '/bankAccounts', body: { name: 'reconqa' } }), /Created \/bankAccounts\/Ab12cd/);
});

test('test_data.parents: nested creates under a listed parent only; ids, risky words and bad parents still refused', async () => {
  const f = fakeFetch(() => ({ status: 201, body: { id: 77 } }));
  const withParents = (parents, base = 'http://localhost:3101') => cfg({ base_url: base }, { test_data: { allow_create: true, prefix: 'reconqa', parents } });
  const t = driver(withParents(['/repos/labadmin/sandbox1', '/projects/12/']), f);
  // An owner name with a risky word ("labadmin") and a numeric parent id are fine when the parent is listed.
  assert.match(await t.api_send({ method: 'POST', path: '/repos/labadmin/sandbox1/issues', body: { title: 'reconqa' } }), /Created \/repos\/labadmin\/sandbox1\/issues\/77/);
  assert.match(await t.api_send({ method: 'POST', path: '/projects/12/tasks', body: { title: 'reconqa' } }), /Created/);
  // Records inside the sandbox may be named on the way, as long as the last segment is a collection.
  assert.match(await t.api_send({ method: 'POST', path: '/repos/labadmin/sandbox1/issues/5/comments', body: { b: 'reconqa' } }), /Created/);
  // Unlisted parents: refused as before (a risky word, or a path that names a record).
  await assert.rejects(t.api_send({ method: 'POST', path: '/repos/labadmin/other/issues', body: {} }), /does not send POST.*app\.test_data\.parents/s);
  await assert.rejects(t.api_send({ method: 'POST', path: '/projects/13/tasks', body: {} }), /existing record.*app\.test_data\.parents/s);
  // A parent is not a prefix match on names: /projects/123 is not under /projects/12.
  await assert.rejects(t.api_send({ method: 'POST', path: '/projects/123/tasks', body: {} }), /existing record/);
  // POST to the parent itself, or a last segment that is an id, names a record.
  await assert.rejects(t.api_send({ method: 'POST', path: '/projects/12', body: {} }), /existing record/);
  await assert.rejects(t.api_send({ method: 'POST', path: '/projects/12/tasks/9', body: {} }), /names one existing record, not a collection/);
  // Risky words below the parent are still refused.
  for (const p of ['/projects/12/members/grant', '/projects/12/delete', '/repos/labadmin/sandbox1/transfer']) {
    await assert.rejects(t.api_send({ method: 'POST', path: p, body: {} }), /does not send POST/, p);
  }
  // PUT, PATCH and DELETE on records in the sandbox that this run did not create: still refused.
  await assert.rejects(t.api_send({ method: 'PATCH', path: '/projects/12/tasks/9', body: {} }), /records this run created/);
  await assert.rejects(t.api_delete({ path: '/projects/12' }), /records this run created/);
  // A parent with "..", a full URL, "//host", "/" or not in a list is refused when settings load.
  for (const bad of [['/repos/../admin'], ['http://evil.example/x'], ['//evil.example/x'], ['/'], [''], ['/a/%2e%2e/b'], '/repos/x']) {
    assert.throws(() => settings(withParents(bad)), /app\.test_data\.parents/, JSON.stringify(bad));
  }
  // With a base path, parents are relative to it.
  const b = driver(withParents(['/repos/labadmin/sandbox1'], 'http://localhost:3101/api/v1'), f);
  assert.match(await b.api_send({ method: 'POST', path: '/repos/labadmin/sandbox1/issues', body: { title: 'reconqa' } }), /Created \/api\/v1\/repos\/labadmin\/sandbox1\/issues\/77/);
  assert.equal(f.calls.at(-1).url.pathname, '/api/v1/repos/labadmin/sandbox1/issues');
});

test('kit: test_data.parents is a list of paths', () => {
  const kit = (parents) => {
    const dir = mkdtempSync(join(tmpdir(), 'reconqa-api-'));
    mkdirSync(join(dir, '.reconqa'));
    writeFileSync(join(dir, '.reconqa', 'kit.yml'), `version: 1\napp:\n  target: api\n  api:\n    base_url: http://localhost:3101\n  test_data:\n    allow_create: true\n    parents: ${parents}\ncapabilities:\n  app_driver:\n    tool: http-api\n`);
    return load(dir);
  };
  const ok = kit('[/repos/qa-bot/sandbox]');
  assert.deepEqual(ok.errors, []);
  assert.deepEqual(ok.config.app.test_data.parents, ['/repos/qa-bot/sandbox']);
  assert.ok(kit('/repos/qa-bot/sandbox').errors.length > 0, 'not a list');
  assert.ok(kit('[http://evil.example/x]').errors.length > 0, 'full URL');
});

test('spec summary keeps the claims in prose: query parameters, defaults and descriptions', () => {
  const spec = {
    openapi: '3.0.0', info: { title: 'Demo', version: '1' },
    paths: {
      '/items': {
        parameters: [{ name: 'X-Team', in: 'header', schema: { type: 'string' } }],
        get: { description: 'Lists   items.', parameters: [{ name: 'state', in: 'query', schema: { type: 'string', enum: ['open', 'all'], default: 'all' }, description: 'Without it, all items are listed.' }] },
        post: { requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { title: { type: 'string', maxLength: 100, description: 'An empty title is saved as "Untitled".' }, n: { type: 'integer', default: 1 } } } } } } },
      },
      '/old': { get: { parameters: [{ name: 'page', in: 'query', type: 'integer', default: 1, required: true }] } },
    },
  };
  const s = summariseSpec(spec);
  assert.match(s, /GET \/items "Lists items." params: X-Team \(header string\), state \(query string one of open\|all default "all"\) "Without it, all items are listed."/);
  assert.match(s, /fields: title \(string max 100\) "An empty title is saved as "Untitled".", n \(integer default 1\)/);
  assert.match(s, /GET \/old params: page \(query required integer default 1\)/);
  const long = summariseSpec({ paths: { '/a': { get: { description: 'x'.repeat(500) } } } });
  assert.ok(long.length < 260, 'long prose is cut');
});

test('a long value is written short and filled in by the driver, up to a limit', () => {
  assert.deepEqual(expandRepeats({ name: 'reconqa {{repeat:x:5}}', n: 1, tags: ['{{repeat:ab:2}}'], z: null }), { name: 'reconqa xxxxx', n: 1, tags: ['abab'], z: null });
  assert.equal(expandRepeats('{"a":"{{repeat:x:3}}"}'), '{"a":"xxx"}');
  assert.throws(() => expandRepeats({ a: '{{repeat:x:9999999}}' }), /at most/);
});
