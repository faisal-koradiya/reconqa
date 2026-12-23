import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildPage, pageData, readShots } from '../plugins/reconqa/scripts/team-page.mjs';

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
  const run = (...more) => spawnSync(process.execPath, [SCRIPT, '--project', dir, join(dir, 'qa/cases/n.md'), ...more], { encoding: 'utf8' });
  return { dir, run, out: join(dir, 'qa/reports/n-questions.html') };
}

test('team page: both sides, the question and its screenshot; loads nothing from outside', () => {
  const p = project('| 1 | AC2: ten notes | five notes | mismatch | Which limit is right? |');
  writeFileSync(join(p.dir, 'qa/atlas/shots/notes/ask-n-limit.png'), 'x');
  const r = p.run('--shot', '1=qa/atlas/shots/notes/ask-n-limit.png'); assert.equal(r.status, 0, r.stderr);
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

test('team page: a likely bug with a question keeps both sides, the question and the answers', () => {
  const p = project('| 1 | AC2: never lose a note | the note is gone | mismatch (likely defect, high) | Should deleting be refused? |');
  const r = p.run(); assert.equal(r.status, 0, r.stderr);
  const h = readFileSync(p.out, 'utf8');
  for (const s of ['AC2: never lose a note', 'the note is gone', 'Should deleting be refused?', 'This may be a bug.', 'value="The ticket is right"']) assert.ok(h.includes(s), s);
});

test('team page: the answers fit the kind of question', () => {
  const page = (kind) => buildPage(pageData(CASES(`| 1 | AC2 | a limit of 100 | ${kind} | Should the ticket state this? |`)));
  assert.match(page('missing in ticket'), /Keep it, and add it to the ticket/); assert.doesNotMatch(page('missing in ticket'), /The ticket is right/);
  assert.doesNotMatch(page('open (budget)'), /type="radio"/); assert.match(page('open (budget)'), /Note for question 1/);
  assert.match(page('mismatch'), /The app is right, the ticket is out of date/);
});

test('team page: only pictures named for an existing row, from the shots folder, are used', () => {
  const p = project('| 1 | AC2: ten | five | mismatch | Right? |'); const shots = join(p.dir, 'qa/atlas/shots');
  writeFileSync(join(shots, 'notes/ask-n-1.png'), 'old'); writeFileSync(join(p.dir, 'other.png'), 'x');
  assert.equal(p.run().status, 0); assert.doesNotMatch(readFileSync(p.out, 'utf8'), /<img/);
  const r = readShots(p.dir, join(p.dir, 'qa/atlas'), ['1=other.png', '7=qa/atlas/shots/notes/ask-n-1.png', '1=none.png', 'x'], [{ n: 1 }]);
  assert.deepEqual(r.shots, {}); assert.equal(r.problems.length, 4);
});

test('team page: refused with a written-out password; form texts about passwords are fine', () => {
  assert.equal(project('| 1 | AC2: log in with password: Tulip-2291 | works | mismatch | Right? |').run().status, 1);
  assert.equal(project('| 1 | AC2: "Password: required" | none | mismatch | Right? |').run().status, 0);
});

test('team page: a | written as \\| in a cell does not shift the columns', () => {
  const q = pageData(CASES('| 1 | AC2: shows a \\| b | shows a | mismatch | Right? |')).questions[0];
  assert.deepEqual([q.ticket, q.app, q.question], ['AC2: shows a | b', 'shows a', 'Right?']);
});

test('Moodle test: the published totals are the ones in the scores', () => {
  const dir = fileURLToPath(new URL('../evals/benchmark/v10-legacy/', import.meta.url));
  const out = spawnSync(process.execPath, [join(dir, 'score.mjs')], { encoding: 'utf8' }).stdout;
  for (const s of ['reconqa: 16/18 real bugs, 20 other', '$1.16 and 3.7 min', 'careful: 8/9', '$0.70 and 9.2 min', 'oneline: 8/9', '$0.40 and 5.9 min']) assert.ok(out.includes(s), s);
});

test('knowledge base: the first decision is D1, the example in the template is not counted', () => {
  const p = project('| 1 | AC2: ten | five | mismatch | Right? |'); mkdirSync(join(p.dir, 'tickets')); writeFileSync(join(p.dir, 'tickets/n.md'), '# Notes\n\n## Acceptance criteria\n1. One\n2. Ten notes\n');
  const kb = (...a) => spawnSync(process.execPath, [fileURLToPath(new URL('../plugins/reconqa/scripts/kb.mjs', import.meta.url)), ...a, '--project', p.dir], { encoding: 'utf8' });
  assert.equal(kb('new-feature', 'notes', 'Notes').status, 0);
  const r = kb('add-decision', '--feature', 'notes', '--title', 'Ten notes', '--question', 'How many?', '--decision', 'Ten notes; the app needs a fix', '--who', 'Product owner', '--src', 'ticket:tickets/n.md#AC2');
  assert.equal(r.status, 0, r.stderr); assert.match(readFileSync(join(p.dir, 'qa/kb/notes/decisions.md'), 'utf8'), /^## D1 Ten notes/m);
});
