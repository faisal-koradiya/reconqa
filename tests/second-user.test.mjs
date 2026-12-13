import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSignedOut } from '../plugins/reconqa/scripts/check-cases.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const RUNS = join(ROOT, 'evals/benchmark/v6/results/runs');

test('cases check: data left because the saved login was signed out is refused; ordinary left data is not', () => {
  const left = '## Test data\n- Left: issue A (deleting needs the owner session, which ended when I logged out).\n';
  const [p] = checkSignedOut(`# Cases\n\n${left}`);
  assert.equal(p.rule, 'second-user');
  assert.equal(p.line, 4);
  assert.match(p.msg, /never sign out.*second-user browser/);
  assert.deepEqual(checkSignedOut('## Test data\n- Left: account x@example.test (accounts are not deleted).\n- Deleted: issue B.\n'), []);
  assert.deepEqual(checkSignedOut('## Test data\n- Left: none; signed out last after clean-up (user agreed).\n'), [], 'the consented path of app-rules F passes');
  assert.deepEqual(checkSignedOut('## Checked in the app\n- AC1: logged out page shows the login form; left menu\n'), [], 'only the Test data section counts');
});

// Regression (benchmark v6): ReconQA left its own test data in 7 of 12 runs because it signed out
// the saved owner login to become the second user. The check now refuses exactly those 7.
test('regression (benchmark v6): exactly the 7 runs that lost the saved login are refused', () => {
  const files = readdirSync(RUNS).filter((f) => /^gitea-v6-r[12]-plugin-ticketonly-t\d\.md$/.test(f)).sort();
  assert.equal(files.length, 12);
  const refused = files.filter((f) => checkSignedOut(readFileSync(join(RUNS, f), 'utf8')).length).map((f) => f.match(/r(\d)-plugin-ticketonly-t(\d)/).slice(1).join('-'));
  assert.deepEqual(refused, ['1-2', '1-4', '1-5', '1-6', '2-2', '2-4', '2-6']);
});
