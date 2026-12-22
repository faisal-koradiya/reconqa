// The shared path helper, and the bugs that led to it: Windows backslashes, macOS /var links, folders
// reached through a link, and scripts that did nothing (exit 0) because their start check compared spellings.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, win32, posix } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { slash, below, inside, samePath, realPath, relPath, hasDotPart, projectFile } from '../plugins/reconqa/scripts/lib/paths.mjs';
import { findServers } from '../plugins/reconqa/scripts/lib/mcp-config.mjs';

const REPO = fileURLToPath(new URL('..', import.meta.url));
const SCRIPTS = join(REPO, 'plugins', 'reconqa', 'scripts');
const tmp = () => mkdtempSync(join(tmpdir(), 'rq-paths-'));
// A folder link: a junction on Windows, which needs no admin rights.
const link = (to, at) => symlinkSync(to, at, 'junction');

test('slash: Windows separators become forward slashes; a Linux file name keeps its backslash', () => {
  assert.equal(slash('qa\\kb\\index.md', { path: win32 }), 'qa/kb/index.md');
  assert.equal(slash('qa/odd\\name.md', { path: posix }), 'qa/odd\\name.md');
});

test('below: Windows spellings (letter case, other drive, network share)', () => {
  const w = { path: win32 };
  assert.ok(below('C:\\Work\\shop', 'c:\\work\\SHOP\\qa\\a.md', w));
  assert.ok(!below('C:\\Work\\shop', 'D:\\Work\\shop\\a.md', w));
  assert.ok(!below('C:\\Work\\shop', 'C:\\Work\\shop-old\\a.md', w));
  assert.ok(!below('C:\\Work\\shop', '\\\\server\\share\\a.md', w));
  assert.ok(!below('C:\\Work\\shop', 'C:\\Work', w));
});

test('below: the folder itself and its parent are outside; a name starting with two dots is inside', () => {
  const p = { path: posix };
  assert.ok(!below('/a/b', '/a/b', p));
  assert.ok(!below('/a/b', '/a', p));
  assert.ok(!below('/a/b', '/a/bc/x', p));
  assert.ok(below('/a/b', '/a/b/..notes.md', p));
});

test('a project reached through a link is the same project (macOS /var)', () => {
  const d = tmp(); mkdirSync(join(d, 'real', 'qa'), { recursive: true }); writeFileSync(join(d, 'real', 'qa', 'a.md'), 'x');
  link(join(d, 'real'), join(d, 'alias'));
  assert.ok(samePath(join(d, 'alias', 'qa', 'a.md'), join(d, 'real', 'qa', 'a.md')));
  assert.ok(inside(join(d, 'alias'), join(d, 'real', 'qa', 'a.md')));
  assert.ok(inside(join(d, 'real'), join(d, 'alias', 'qa', 'not-there-yet.md')));
  assert.equal(relPath(join(d, 'alias'), join(d, 'real', 'qa', 'a.md')), 'qa/a.md');
});

test('a link out of the project is outside, also for a file that does not exist yet', () => {
  const d = tmp(); mkdirSync(join(d, 'p')); mkdirSync(join(d, 'other')); link(join(d, 'other'), join(d, 'p', 'out'));
  assert.ok(!inside(join(d, 'p'), join(d, 'p', 'out', 'new.md')));
  assert.equal(projectFile(join(d, 'p'), 'out/new.md'), null);
  assert.equal(projectFile(join(d, 'p'), '../other/new.md'), null);
  assert.equal(projectFile(join(d, 'p'), 'qa/new.md'), join(d, 'p', 'qa', 'new.md'));
});

test('dot-folders are refused, also through a link with an innocent name', () => {
  const d = tmp(); mkdirSync(join(d, '.reconqa')); link(join(d, '.reconqa'), join(d, 'settings'));
  assert.equal(projectFile(d, '.reconqa/kit.yml'), null);
  assert.equal(projectFile(d, 'settings/kit.yml'), null);
  assert.ok(hasDotPart('qa\\.git\\x') && !hasDotPart('qa/a.md'));
});

test('a broken link has no real path, so nothing is written through it', () => {
  const d = tmp(); mkdirSync(join(d, 'p')); link(join(d, 'gone'), join(d, 'p', 'dead'));
  assert.equal(realPath(join(d, 'p', 'dead', 'x.md')), null);
  assert.ok(!inside(join(d, 'p'), join(d, 'p', 'dead')));
});

test('the local MCP settings are found when the project is opened through a link', () => {
  const d = tmp(); mkdirSync(join(d, 'real')); mkdirSync(join(d, 'home')); link(join(d, 'real'), join(d, 'alias'));
  const key = realpathSync.native(join(d, 'real'));
  writeFileSync(join(d, 'home', '.claude.json'), JSON.stringify({ projects: { [key]: { mcpServers: { playwright: { command: 'npx', args: [] } } } } }));
  assert.equal(findServers(join(d, 'alias'), { home: join(d, 'home') }).length, 1);
});

// Started without arguments every script must say something. Silence with exit 0 reads as a pass: before this
// test, kb.mjs and verify.mjs did nothing on Windows, and five scripts did nothing through a linked folder.
const entry = readdirSync(SCRIPTS).filter((f) => f.endsWith('.mjs'));
for (const how of ['directly', 'through a linked folder']) {
  test(`every script really runs when started ${how}`, () => {
    let dir = SCRIPTS;
    const d = tmp();
    if (how !== 'directly') { link(SCRIPTS, join(d, 'linked')); dir = join(d, 'linked'); }
    for (const f of entry) {
      const r = spawnSync(process.execPath, [join(dir, f)], { cwd: d, encoding: 'utf8', timeout: 30000 });
      assert.ok((r.stdout + r.stderr).trim(), `${f} printed nothing (exit ${r.status})`);
    }
  });
}

test('path handling stays in lib/paths.mjs', () => {
  const bad = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) { if (e.name !== 'node_modules') walk(p); continue; }
      if (!e.name.endsWith('.mjs') || e.name === 'paths.mjs') continue;
      const t = readFileSync(p, 'utf8');
      if (/process\.argv\[1\]|realpathSync|import \{[^}]*\b(relative|sep|isAbsolute)\b[^}]*\} from 'node:path'|split\('\\\\'\)/.test(t)) bad.push(relPath(REPO, p));
    }
  };
  for (const d of ['plugins', 'scripts', 'evals/harness']) walk(join(REPO, d));
  assert.deepEqual(bad, [], 'use the helpers in plugins/reconqa/scripts/lib/paths.mjs');
});
