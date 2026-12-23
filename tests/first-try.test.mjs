import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from '../plugins/reconqa/scripts/lib/kit.mjs';

const DIR = fileURLToPath(new URL('../examples/first-try', import.meta.url));

test('first try: the practice app starts with Claude, serves the page and stops with it', async () => {
  const port = 20000 + (process.pid % 20000);
  const p = spawn(process.execPath, ['app/server.mjs'], { cwd: DIR, env: { ...process.env, PRACTICE_PORT: String(port) } });
  try {
    await new Promise((ok, no) => { p.stderr.once('data', ok); p.once('exit', no); });
    const answer = new Promise((ok) => p.stdout.once('data', (d) => ok(JSON.parse(d))));
    p.stdin.write('{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}\n');
    assert.equal((await answer).result.serverInfo.name, 'practice-app');
    const html = await (await fetch(`http://localhost:${port}/`)).text();
    assert.match(html, /Create an account/);
    assert.equal((await fetch(`http://localhost:${port}/other`)).status, 404);
    // A second window shares the running practice app; a different program on the address stops it.
    const start = (pt) => spawn(process.execPath, ['app/server.mjs'], { cwd: DIR, env: { ...process.env, PRACTICE_PORT: String(pt) } });
    const second = start(port); let ended = false; second.once('exit', () => { ended = true; });
    await new Promise((ok) => setTimeout(ok, 1200)); assert.equal(ended, false); second.kill();
    const other = createServer((q, r) => r.end('another app')); await new Promise((ok) => other.listen(0, 'localhost', ok));
    const third = start(other.address().port); assert.equal(await new Promise((ok) => third.once('exit', ok)), 1);
    other.closeAllConnections(); other.close();
    const gone = new Promise((ok) => p.once('exit', ok)); p.stdin.end(); assert.equal(await gone, 0);
  } finally { p.kill(); }
});

test('first try: settings are valid, and the three mistakes are really in the ticket and the app', () => {
  assert.deepEqual(load(DIR).errors, []);
  const t = readFileSync(join(DIR, 'tickets/sign-up.md'), 'utf8'), h = readFileSync(join(DIR, 'app/index.html'), 'utf8');
  assert.match(t, /at least 8 characters/); assert.match(h, /pw\.length >= 6/);
  assert.match(t, /is off until/); assert.match(h, /id="news" checked/);
  assert.match(t, /"Welcome, <name>! Your account is ready\."/); assert.match(h, /Thanks, \$\{name\}! Your account is ready\./);
});
