import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildSummary, withSummary } from '../plugins/reconqa/scripts/summary.mjs';
import { blankSummary, stripSummary } from '../plugins/reconqa/scripts/lib/summary-block.mjs';
import { parseCases } from '../plugins/reconqa/scripts/check-cases.mjs';
import { casesToCsv } from '../plugins/reconqa/scripts/cases-csv.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const REPORTS = join(ROOT, 'evals/benchmark/v99/results/reports');
const WB1 = readFileSync(join(REPORTS, 'wb1-repo-settings__reconqa-r1.md'), 'utf8').replace(/\r\n?/g, '\n');

test('summary: counts come from the file, each question has both sides', () => {
  const s = buildSummary(WB1);
  assert.match(s, /\*\*3 questions for the team · 3 likely bugs · 10 test cases \(6 expected to fail today\) · 2 old cases \(1 to reuse, 1 to update\)\*\*/);
  assert.match(s, /Ticket: AC6: "The repository settings have been saved\." \*\*App:\*\* «The repository settings have been updated\.» \*\*→ Which wording is correct\?\*\*/);
  assert.equal(buildSummary('# Nothing here\n'), null);
});

test('summary: running it again changes nothing, and the rest of the file stays the same', () => {
  for (const f of readdirSync(REPORTS).filter((x) => /reconqa/.test(x))) {
    const md = readFileSync(join(REPORTS, f), 'utf8').replace(/\r\n?/g, '\n');
    const once = withSummary(md);
    assert.equal(withSummary(once), once, f);
    assert.equal(stripSummary(once).replace(/\n{2,}/g, '\n\n'), md.replace(/\n{2,}/g, '\n\n'), f);
    assert.deepEqual(parseCases(once).map((c) => c.id), parseCases(md).map((c) => c.id), f);
    assert.equal(casesToCsv(once).csv, casesToCsv(md).csv, f);
    assert.equal(blankSummary(once).split('\n').length, once.split('\n').length, f);
  }
});

test('summary: Windows line endings are kept', () => {
  const once = withSummary(WB1.replace(/\n/g, '\r\n'));
  assert.doesNotMatch(once, /[^\r]\n/);
  assert.equal(withSummary(once), once);
});

test('summary: the script writes, checks, and refuses files outside the project', () => {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-sum-'));
  writeFileSync(join(dir, 'a.md'), WB1);
  const run = (...a) => spawnSync(process.execPath, [join(ROOT, 'plugins/reconqa/scripts/summary.mjs'), ...a], { cwd: dir, encoding: 'utf8' });
  assert.equal(run('a.md', '--check').status, 1);
  assert.match(run('a.md').stdout, /^\*\*3 questions/);
  assert.equal(run('a.md', '--check').status, 0);
  assert.equal(run('../a.md').status, 2);
});

test('package.json: npm test runs every test file', () => {
  const listed = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).scripts.test;
  assert.deepEqual(readdirSync(join(ROOT, 'tests')).filter((f) => f.endsWith('.test.mjs') && !listed.includes(`tests/${f}`)), []);
});
