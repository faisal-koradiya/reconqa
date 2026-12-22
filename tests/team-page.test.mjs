import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildPage, pageData } from '../plugins/reconqa/scripts/team-page.mjs';

const SCRIPT = fileURLToPath(new URL('../plugins/reconqa/scripts/team-page.mjs', import.meta.url));
const CASES = (row) => `# Test cases: Notes

Ticket: tickets/n.md · Atlas: notes.md · Checked live: 2026-12-22

### TC-N-001 Save a note
**Priority:** High · **Area:** Notes · **Source:** AC1
**Preconditions:** Logged in.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Save» | «Saved» shows |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
${row}
`;
function project(row) {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-page-'));
  for (const d of ['.reconqa', 'qa/cases', 'qa/atlas/shots/notes']) mkdirSync(join(dir, d), { recursive: true });
  writeFileSync(join(dir, '.reconqa/kit.yml'), 'version: 1\n');
  writeFileSync(join(dir, 'qa/cases/n.md'), CASES(row));
  const run = () => spawnSync(process.execPath, [SCRIPT, '--project', dir, join(dir, 'qa/cases/n.md')], { encoding: 'utf8' });
  return { dir, run, out: join(dir, 'qa/reports/n-questions.html') };
}

test('team page: both sides, the question and its screenshot; loads nothing from outside', () => {
  const p = project('| 1 | AC2: ten notes | five notes | mismatch | Which limit is right? |');
  writeFileSync(join(p.dir, 'qa/atlas/shots/notes/ask-n-1.png'), 'x');
  const r = p.run(); assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /1 question\(s\), 1 with a screenshot\)\. Nothing was sent/);
  const h = readFileSync(p.out, 'utf8');
  for (const s of ['AC2: ten notes', 'five notes', 'Which limit is right?', 'data:image/png;base64,eA==', "default-src 'none'"]) assert.ok(h.includes(s), s);
  assert.doesNotMatch(h, /https?:\/\//);
});

test('team page: text from the app or ticket can never run as code', () => {
  const h = buildPage(pageData(CASES('| 1 | <script>alert(1)</script> | <img src=x onerror=alert(2)> | mismatch | "a" & b? |')));
  assert.equal(h.match(/<script/g).length, 1);
  assert.doesNotMatch(h, /<img/);
  assert.match(h, /&quot;a&quot; &amp; b\?/);
});

test('team page: a cases file without a title takes the title of the ticket', () => {
  const p = project('| 1 | AC2: ten | five | mismatch | Right? |');
  mkdirSync(join(p.dir, 'tickets')); writeFileSync(join(p.dir, 'tickets/n.md'), '# Notes: limits\n');
  writeFileSync(join(p.dir, 'qa/cases/n.md'), CASES('| 1 | AC2: ten | five | mismatch | Right? |').replace(/^# .*\n/, ''));
  assert.equal(p.run().status, 0); assert.match(readFileSync(p.out, 'utf8'), /<h1>Notes: limits: 1 question for the team/);
});

test('team page: refused with a secret or real email in it, and not made without questions', () => {
  const bad = project('| 1 | AC2: mail goes to jane@company.io | none | mismatch | Right? |');
  assert.equal(bad.run().status, 1); assert.equal(existsSync(bad.out), false);
  const none = project('');
  const r = none.run(); assert.equal(r.status, 0); assert.match(r.stdout, /no page needed/); assert.equal(existsSync(none.out), false);
});
