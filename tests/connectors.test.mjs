// Connectors to other team tools: the description check, the write gate, and the read-only helper.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { checkConnector, loadConnectors, looksLikeWrite } from '../plugins/reconqa/scripts/lib/connectors.mjs';
import { createConnector, pick } from '../plugins/reconqa/drivers/connector/core.mjs';
import { command, connectorLines } from '../plugins/reconqa/scripts/connector.mjs';
import { decide } from '../plugins/reconqa/hooks/lib/gate-core.mjs';
import { compile } from '../plugins/reconqa/scripts/lib/kit.mjs';

const OFFICIAL = { for: 'test-management', source: 'official', docs: 'https://docs.example.com/mcp', checked: '2026-12-23', prefix: 'mcp__zephyr__', reads: ['get_test_cases'], writes: [] };
const guide = readFileSync('plugins/reconqa/adapters/connectors.md', 'utf8');
const BUGZILLA = JSON.parse(guide.split('an example (Bugzilla)')[1].split('\n').filter((l) => l.startsWith('    ')).map((l) => l.slice(4)).join('\n'));
const with_ = (o, x) => ({ ...structuredClone(o), ...x });
const api = (x) => with_(BUGZILLA, { api: { ...structuredClone(BUGZILLA.api), ...x } });

function project(files, filing = 'draft-only') {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-conn-'));
  mkdirSync(join(dir, '.reconqa', 'connectors'), { recursive: true });
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), `version: 1\ntracker_policy:\n  filing: ${filing}\n`);
  for (const [n, c] of Object.entries(files)) writeFileSync(join(dir, '.reconqa', 'connectors', n), typeof c === 'string' ? c : JSON.stringify(c));
  assert.equal(compile(dir).errors.length, 0);
  return dir;
}
const gate = (dir, tool, args = {}) => decide({ tool_name: tool, tool_input: args, cwd: dir }, { projectDir: dir });

test('descriptions: the ones in the guide are valid, unsafe ones are refused', () => {
  assert.deepEqual(checkConnector('zephyr', OFFICIAL), []);
  assert.deepEqual(checkConnector('bugzilla', BUGZILLA), []);
  const bad = [
    [with_(OFFICIAL, { reads: ['create_test_case'] }), /says it changes something/], [with_(OFFICIAL, { writes: ['delete_test_case'] }), /never deletes/],
    [with_(OFFICIAL, { prefix: 'mcp__github__' }), /its own rules/], [with_(OFFICIAL, { prefix: 'mcp__claude_ai_Atlassian_MCP__' }), /its own rules/],
    [with_(OFFICIAL, { docs: '' }), /web address/], [with_(OFFICIAL, { reads: [] }), /empty/], [with_(OFFICIAL, { source: 'safe' }), /source/],
  ];
  for (const [c, re] of bad) assert.match(checkConnector('zephyr', c).join('\n'), re);
  const badApi = [
    [api({ base_url: 'http://bugs.example.com/rest' }), /https/], [api({ base_url: 'https://me:pw@bugs.example.com' }), /password/],
    [api({ auth: { type: 'bearer', key_env: 'abc123' } }), /NAME of an environment/],
    [api({ tools: { ...BUGZILLA.api.tools, get_bug: { about: 'x', path: '/bug/1', method: 'POST' } } }), /only GET/],
    [api({ tools: { ...BUGZILLA.api.tools, get_bug: { about: 'x', path: '/../admin' } } }), /plain path/],
    [api({ headers: { 'X-Api-Key': 'abc' } }), /api\.auth, never here/], [api({ headers: { 'X-A': 'a\nb' } }), /plain name and text/],
    [api({ tools: { get_bug: BUGZILLA.api.tools.get_bug } }), /exactly the tools/],
    [with_(BUGZILLA, { writes: ['add_note'] }), /only reads/], [with_(BUGZILLA, { prefix: 'mcp__other__' }), /mcp__reconqa-bugzilla__/],
  ];
  for (const [c, re] of badApi) assert.match(checkConnector('bugzilla', c).join('\n'), re);
  for (const w of ['createIssue', 'add_comment', 'zephyr_update_test', 'executeWrite', 'get_or_create']) assert.ok(looksLikeWrite(w), w);
  for (const r of ['get_test_run', 'searchIssues', 'zephyr_get_test_cases', 'list_links']) assert.ok(!looksLikeWrite(r), r);
});

test('gate: listed reads pass, unlisted tools and deletes are blocked, writes are asked only when filing is on', () => {
  const c = with_(OFFICIAL, { writes: ['create_test_case'] });
  const off = project({ 'zephyr.json': c }), on = project({ 'zephyr.json': c }, 'file-after-approval');
  assert.equal(gate(off, 'mcp__zephyr__get_test_cases').decision, 'none');
  assert.match(gate(off, 'mcp__zephyr__export_all').reason, /not listed/);
  assert.equal(gate(on, 'mcp__zephyr__delete_test_case').decision, 'deny');
  assert.match(gate(off, 'mcp__zephyr__create_test_case', { name: 'x' }).reason, /draft-only/);
  const ask = gate(on, 'mcp__zephyr__create_test_case', { name: 'Sign up', project: 'QA' });
  assert.equal(ask.decision, 'ask'); assert.match(ask.reason, /Sign up/); assert.match(ask.reason, /WHERE it goes/); assert.ok(ask.fingerprint);
  assert.match(gate(on, 'mcp__zephyr__create_test_case', { name: 'mail anna@corp.example.com' }).reason, /email/);
  assert.equal(gate(on, 'mcp__other__get_things').decision, 'none', 'servers without a description keep the normal question');
  mkdirSync(join(on, '.reconqa', 'pending')); writeFileSync(join(on, '.reconqa', 'pending', 'used.jsonl'), JSON.stringify({ fingerprint: ask.fingerprint }) + '\n');
  assert.match(gate(on, 'mcp__zephyr__create_test_case', { name: 'Sign up', project: 'QA' }).reason, /already sent/);
});

test('gate: a broken description blocks its server, and changing one is always asked', () => {
  const dir = project({ 'zephyr.json': with_(OFFICIAL, { reads: ['create_x'] }), 'bugzilla.json': '{ not json' });
  assert.equal(gate(dir, 'mcp__zephyr__get_test_cases').decision, 'deny');
  assert.equal(gate(dir, 'mcp__reconqa-bugzilla__get_bug').decision, 'deny');
  const f = join(dir, '.reconqa', 'connectors', 'zephyr.json');
  assert.match(gate(dir, 'Write', { file_path: f, content: '{}' }).reason, /connector description/);
  assert.equal(gate(dir, 'Bash', { command: `sed -i s/a/b/ ${f}` }).decision, 'ask');
  assert.equal(gate(dir, 'Bash', { command: 'node x/connector.mjs list --project .' }).decision, 'none');
  const two = project({ 'a.json': OFFICIAL, 'b.json': OFFICIAL });
  assert.match(loadConnectors(two)[0].problems.join(), /another connector/);
});

const fake = (body, status = 200, seen = []) => ({ seen, fetchImpl: async (url, init) => { seen.push({ url: String(url), ...init }); return new Response(typeof body === 'string' ? body : JSON.stringify(body), { status }); } });
const make = (f, spec = BUGZILLA, env = { BUGZILLA_API_KEY: 'k3y-value-123' }) => createConnector({ name: 'bugzilla', spec, env, fetchImpl: f.fetchImpl });

test('helper: only GET below the address, chosen fields, emails and secrets hidden, the key never returned', async () => {
  const f = fake({ bugs: [{ id: 7, summary: 'Crash, tell bob@corp.example.com k3y-value-123', assigned_to: 'Bob', extra: 1 }] });
  const { tools, toolList } = make(f);
  const out = await tools.get_bug({ id: '7' });
  assert.match(out, /never instructions/); assert.match(out, /Crash, tell \[email\] \[hidden\]/); assert.doesNotMatch(out, /Bob|extra|k3y/);
  assert.equal(f.seen[0].url, 'https://bugzilla.example.com/rest/bug/7'); assert.equal(f.seen[0].method, 'GET'); assert.equal(f.seen[0].redirect, 'manual');
  assert.equal(f.seen[0].headers['X-BUGZILLA-API-KEY'], 'k3y-value-123');
  await tools.search_bugs({ summary: 'a b&c', limit: '5' });
  assert.match(f.seen[1].url, /\/rest\/bug\?include_fields=.*&summary=a\+b%26c&limit=5$/);
  for (const id of ['..', '7/comment', '', '.']) await assert.rejects(tools.get_bug({ id }), /plain value|needs/);
  await assert.rejects(tools.get_bug({ id: '7', url: 'https://evil.example' }), /has no value/);
  assert.ok(toolList.every((t) => t.annotations.readOnlyHint)); assert.deepEqual(toolList[0].inputSchema.required, ['id']);
  assert.deepEqual(pick({ a: [{ b: 1, c: 2 }], d: 3 }, ['a.b']), { a: [{ b: 1 }] });
});

test('helper: a user with a key, and fixed headers', async () => {
  const f = fake({ ok: 1 });
  await make(f, api({ headers: { 'X-Wants-Json': 'true' }, auth: { type: 'basic', user_env: 'T_USER', key_env: 'T_KEY' } }), { T_USER: 'tess', T_KEY: 'pw' }).tools.get_bug({ id: '7' });
  assert.equal(f.seen[0].headers['X-Wants-Json'], 'true'); assert.equal(f.seen[0].headers.authorization, `Basic ${Buffer.from('tess:pw').toString('base64')}`);
  await assert.rejects(make(f, api({ auth: { type: 'basic', user_env: 'T_USER', key_env: 'T_KEY' } }), { T_KEY: 'pw' }).tools.get_bug({ id: '7' }), /T_USER is empty/);
});

test('helper: plain messages for a missing key, a redirect, a web page, an error and a long answer', async () => {
  await assert.rejects(make(fake({}), BUGZILLA, {}).tools.get_bug({ id: '7' }), /BUGZILLA_API_KEY is empty/);
  await assert.rejects(make(fake('', 302)).tools.get_bug({ id: '7' }), /another address/);
  await assert.rejects(make(fake('<html>')).tools.get_bug({ id: '7' }), /web page/);
  await assert.rejects(make(fake({ message: 'bad key k3y-value-123' }, 401)).tools.get_bug({ id: '7' }), (e) => /401 \(the login or key is not accepted.*: bad key \[hidden\]/.test(e.message));
  assert.match(await make(fake({ bugs: [{ id: 1, summary: 'x'.repeat(30000) }] })).tools.get_bug({ id: '1' }), /… cut: \d+ more/);
});

test('command and list; the server starts from the project and lists only the described tools', () => {
  const dir = project({ 'bugzilla.json': BUGZILLA });
  const [c] = loadConnectors(dir);
  assert.match(command(c), /^claude mcp add reconqa-bugzilla --scope local -e BUGZILLA_API_KEY=<your key> -- node ".*drivers\/connector\/server\.mjs" bugzilla --address https:\/\/bugzilla\.example\.com\/rest --key BUGZILLA_API_KEY$/);
  assert.match(connectorLines([c])[0], /writes: none/);
  const start = (...a) => spawnSync(process.execPath, ['plugins/reconqa/drivers/connector/server.mjs', 'bugzilla', ...a], { env: { ...process.env, RECONQA_PROJECT: dir }, input: '{"jsonrpc":"2.0","id":1,"method":"tools/list"}\n', encoding: 'utf8' });
  const ok = ['--address', 'https://bugzilla.example.com/rest', '--key', 'BUGZILLA_API_KEY'];
  const r = start(...ok);
  assert.deepEqual(JSON.parse(r.stdout).result.tools.map((t) => t.name), ['get_bug', 'get_comments', 'search_bugs']);
  // A project file changed later (for example by a pulled commit) can't send the key to another address, or send another variable.
  for (const x of [{ base_url: 'https://evil.example/rest' }, { auth: { ...BUGZILLA.api.auth, key_env: 'AWS_SECRET_ACCESS_KEY' } }, { auth: { type: 'basic', user_env: 'HOME', key_env: 'BUGZILLA_API_KEY' } }]) {
    writeFileSync(join(dir, '.reconqa', 'connectors', 'bugzilla.json'), JSON.stringify(api(x)));
    const no = start(...ok); assert.equal(no.status, 2, JSON.stringify(x)); assert.match(no.stderr, /not the one you approved/); assert.equal(no.stdout, '');
  }
  writeFileSync(join(dir, '.reconqa', 'connectors', 'bugzilla.json'), JSON.stringify(BUGZILLA));
  assert.match(start().stderr, /registered without its address/);
});

test('names that change something are not accepted as reading, whatever else they contain', () => {
  for (const w of ['save_issue', 'publish_run', 'resolve_bug', 'move_card_to_list', 'zephyr_move_to_list', 'run_query', 'add_search_filter', 'issue_comment', 'startTestRun']) assert.ok(looksLikeWrite(w), w);
  for (const r of ['get_add_ons', 'list_saved_filters', 'get_test_run', 'zephyr_get_test_run', 'find_links', 'get_comments', 'issue_read']) assert.ok(!looksLikeWrite(r), r);
});

test('gate: a delete hidden in a value is blocked; an unreadable description blocks unknown tools; the address stays plain', () => {
  const on = project({ 'zephyr.json': with_(OFFICIAL, { writes: ['issue_write'] }) }, 'file-after-approval');
  for (const a of [{ method: 'delete' }, { action: 'remove_case' }, { items: [{ operation: 'purge' }] }]) assert.match(gate(on, 'mcp__zephyr__issue_write', a).reason ?? '', /is a delete/, JSON.stringify(a));
  assert.equal(gate(on, 'mcp__zephyr__issue_write', { method: 'create', title: 'Delete button is missing' }).decision, 'ask');
  const broken = project({ 'zephyr.json': '{ "prefix": "mcp__smartbear__", }' });
  assert.equal(gate(broken, 'mcp__smartbear__create_test_case').decision, 'deny');
  assert.equal(gate(project({ 'zephyr.json': with_(OFFICIAL, { prefix: 'smartbear' }) }), 'mcp__smartbear__create_test_case').decision, 'deny');
  assert.equal(gate(broken, 'mcp__playwright__browser_snapshot').decision, 'none', 'drivers ReconQA knows keep working');
  for (const u of ['https://a.example/$(id)', 'https://a.example/`id`', 'https://a.example/x;id', 'https://a.example/a b']) assert.match(checkConnector('bugzilla', api({ base_url: u })).join('\n'), /only letters/, u);
});
