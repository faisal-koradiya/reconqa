import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findAnswerFiles, pointsBack, checkTeamAnswers } from '../plugins/reconqa/scripts/lib/team-answers.mjs';
import { prepare } from '../plugins/reconqa/scripts/prepare.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const V6 = join(ROOT, 'evals/benchmark/v6');
const ticket = (n) => readFileSync(join(V6, 'material/tickets', `gitea-issue-page${n ? `-followup-${n}` : ''}.md`), 'utf8');

function project() {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-team-'));
  mkdirSync(join(dir, '.reconqa')); writeFileSync(join(dir, '.reconqa', 'kit.yml'), 'version: 1\napp:\n  url: http://localhost:9\n');
  for (const d of ['qa/atlas', 'qa/kb/issues', 'tickets', 'docs/team', 'node_modules/x']) mkdirSync(join(dir, d), { recursive: true });
  writeFileSync(join(dir, 'answers.md'), '# Team answer\nWe decided: commenting subscribes you.\n');
  writeFileSync(join(dir, 'docs/team/decision-log.txt'), 'D: keep the default.\n');
  writeFileSync(join(dir, 'qa/kb/issues/decisions.md'), '# Decisions\n'); // the kb itself: loaded by kb.mjs, not listed again
  writeFileSync(join(dir, 'node_modules/x/answers.md'), 'not ours\n');
  writeFileSync(join(dir, 'README.md'), 'nothing\n');
  return dir;
}

test('answer files: found in the project, the knowledge base and node_modules skipped', () => {
  const dir = project();
  assert.deepEqual(findAnswerFiles(dir, { kbRoot: join(dir, 'qa/kb') }), ['answers.md', 'docs/team/decision-log.txt']);
});

test('points back: the v6 follow-ups 3-5 point back at AC7 and AC8; the first ticket and follow-up 1 do not', () => {
  for (const n of [3, 4, 5]) assert.deepEqual(pointsBack(ticket(n)).map((b) => b.ac), [7, 8], `follow-up ${n}`);
  assert.deepEqual(pointsBack(ticket(0)), []);
  assert.deepEqual(pointsBack(ticket(1)), []);
  assert.deepEqual(pointsBack(readFileSync(join(ROOT, 'examples/juice-shop/tickets/registration-follow-up.md'), 'utf8')), []);
});

test('cases check: an answer file the cases never mention is refused; naming it settles it', () => {
  const t = ticket(3);
  const [p] = checkTeamAnswers('## Checked in the app\n- AC7: open question\n', t, ['answers.md']);
  assert.equal(p.rule, 'team-answers');
  assert.match(p.msg, /\(AC7, AC8\).*answers\.md.*Do not ask the question again/);
  assert.deepEqual(checkTeamAnswers('## Answered by a team file\n- AC7, AC8: answers.md says commenting subscribes\n', t, ['answers.md']), []);
  const half = checkTeamAnswers('## Answered by a team file\n- AC7: answers.md: "the first comment subscribes"\n', t, ['answers.md']);
  assert.match(half[0].msg, /missing: AC8/, 'every criterion that points back needs its own line');
  assert.equal(checkTeamAnswers('## Notes\nanswers.md was read\n', t, ['answers.md']).length, 1, 'a passing mention outside the section does not count');
  assert.deepEqual(checkTeamAnswers('anything', ticket(1), ['answers.md']), [], 'no pointing back: nothing to check');
  assert.deepEqual(checkTeamAnswers('anything', t, []), [], 'no file: an open question is fine');
});

test('prepare: lists the answer files when the ticket points back, and says so when there are none', async () => {
  const dir = project();
  writeFileSync(join(dir, 'tickets/f3.md'), ticket(3));
  const r = await prepare(dir, { ticket: 'tickets/f3.md', preUi: true });
  const out = r.lines.join('\n');
  assert.match(out, /== team answers/);
  assert.match(out, /^AC7: /m);
  assert.match(out, /answer file: answers\.md → read it before asking; offer \/reconqa:kb answer/);
  assert.doesNotMatch(out, /node_modules|qa\/kb\/issues/);
  writeFileSync(join(dir, 'tickets/f1.md'), ticket(1));
  assert.doesNotMatch((await prepare(dir, { ticket: 'tickets/f1.md', preUi: true })).lines.join('\n'), /== team answers/);
});

// Regression (benchmark v6): ReconQA's real cases for follow-ups 3-5 never opened answers.md and asked
// again. With answers.md in the project, check-cases now refuses every one of those files.
test('regression (benchmark v6): every recorded ReconQA cases file for follow-ups 3-5 is now refused', () => {
  for (const rep of [1, 2]) for (const n of [3, 4, 5]) {
    const cases = readFileSync(join(V6, 'results/runs', `gitea-v6-r${rep}-plugin-ticketonly-t${n + 1}.md`), 'utf8');
    assert.match(cases, new RegExp(`^Ticket: tickets/gitea-issue-page-followup-${n}\\.md`, 'm'));
    assert.equal(checkTeamAnswers(cases, ticket(n), ['answers.md']).length, 1, `rep ${rep} follow-up ${n}`);
  }
});

test('review fixes: relative project path, own folders and links skipped, whole-word names only', async () => {
  const { symlinkSync } = await import('node:fs');
  const dir = project();
  writeFileSync(join(dir, 'qa/atlas/meeting-notes.md'), 'atlas page'); // ReconQA's own folder: never a team answer
  writeFileSync(join(dir, 'docs/meeting-rooms.md'), 'x'); writeFileSync(join(dir, 'docs/faq-billing.md'), 'x');
  symlinkSync(join(dir, 'docs/team'), join(dir, 'linked'), 'junction'); // a junction needs no admin rights on Windows
  const own = ['qa/kb', 'qa/atlas', 'qa/cases'].map((x) => join(dir, x));
  const prev = process.cwd();
  try { process.chdir(dir); assert.deepEqual(findAnswerFiles('.', { skip: own }), ['answers.md', 'docs/team/decision-log.txt']); }
  finally { process.chdir(prev); }
});

test('review fixes: a secret or real email under "Answered by a team file" is refused', async () => {
  const { checkTeamSection } = await import('../plugins/reconqa/scripts/check-cases.mjs');
  assert.equal(checkTeamSection('## Answered by a team file\n- AC7: answers.md, agreed by jane@company.com\n', 'example.test').length, 1);
  assert.deepEqual(checkTeamSection('## Answered by a team file\n- AC7: answers.md: "commenting subscribes" (product owner)\n', 'example.test'), []);
});

test('review fixes: the gate asks before writing a file named like a team answer', async () => {
  const { decide } = await import('../plugins/reconqa/hooks/lib/gate-core.mjs');
  const dir = project();
  const { compile } = await import('../plugins/reconqa/scripts/lib/kit.mjs'); compile(dir);
  assert.equal(decide({ tool_name: 'Write', tool_input: { file_path: join(dir, 'qa/agreed.md'), content: 'x' } }, { projectDir: dir }).decision, 'ask');
  assert.equal(decide({ tool_name: 'Write', tool_input: { file_path: join(dir, 'qa/cases/sign-up.md'), content: 'x' } }, { projectDir: dir }).decision, 'none');
});
