// Case-quality nits from the v7 review: times that move, second users nobody explains, comments left on
// records the run didn't create. Checked against the recorded runs they come from.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkMovingTime, checkSecondUserSetup, checkLeftOnOthers } from '../plugins/reconqa/scripts/check-cases.mjs';
import { addCreated, markCreated } from '../plugins/reconqa/scripts/test-data.mjs';

const doc = (expected, pre = 'none', head = '') => `# T\n${head}\n\n### TC-A-001 X\n**Priority:** High\n**Preconditions:** ${pre}\n\n| # | Step | Expected |\n|---|---|---|\n| 1 | Do it | ${expected} |\n`;
const v7 = (n) => readFileSync(`evals/benchmark/v7/results/runs/gitea-v7-${n}.md`, 'utf8');

test('moving time: refused in an expected text; buttons and explained times are fine', () => {
  for (const x of ['The line "<user> pinned this now" is shown', '«Updated just now»', '"5 minutes ago"', 'followed by "now"', '«an hour ago»']) assert.equal(checkMovingTime(doc(x)).length, 1, x);
  for (const x of ['«Pay now»', '«Get started now»', '«Start now»', 'The page now shows «Saved»', '«pinned this», followed by the time ("now")', '«Password must be changed now»', '«Limited offer: save now»']) assert.equal(checkMovingTime(doc(x)).length, 0, x);
  assert.equal(checkMovingTime(v7('r1-plugin-t5'))[0].line, 24);
});

test('second user: the preconditions or the header notes say how to get one', () => {
  assert.equal(checkSecondUserSetup(doc('ok', 'A second user is signed in')).length, 1);
  assert.equal(checkSecondUserSetup(doc('ok', 'Register a second user with a new test email')).length, 0);
  assert.equal(checkSecondUserSetup(doc('ok', 'A second user is signed in', 'Notes: sign up a second user at «Register» first.')).length, 0);
  assert.equal(checkSecondUserSetup(doc('ok', 'Signed in')).length, 0);
  assert.equal(checkSecondUserSetup(v7('r2-plugin-t4')).length, 1);
  assert.equal(checkSecondUserSetup(v7('r1-plugin-t6')).length, 0);
});

test('comments left on existing records: a warning on the v7 run that did it, and only there', () => {
  const runs = ['r1-plugin-t4', 'r1-plugin-t5', 'r1-plugin-t6', 'r2-plugin-t4', 'r2-plugin-t5', 'r2-plugin-t6'];
  assert.deepEqual(runs.filter((r) => checkLeftOnOthers(v7(r)).length), ['r1-plugin-t6']);
});

test('created list: a comment needs a record this run made, and goes with it', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'issue', name: 'reconqa-aaaaaaaa' }, 'reconqa');
  const c = { kind: 'comment', name: 'reconqa-bbbbbbbb hello' };
  assert.throws(() => addCreated(s, c, 'reconqa'), /--on/);
  assert.throws(() => addCreated(s, { ...c, on: 'Old issue #1' }, 'reconqa'), /not an open record/);
  addCreated(s, { ...c, on: 'reconqa-aaaaaaaa' }, 'reconqa');
  markCreated(s, 'reconqa-aaaaaaaa', 'deleted');
  assert.ok(s.records.every((r) => r.status === 'deleted'));
});
