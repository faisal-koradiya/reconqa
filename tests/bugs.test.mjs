import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseBugs, areaCounts, checkRisks, RISK_LINE } from '../plugins/reconqa/scripts/lib/bugs.mjs';
import { run } from '../plugins/reconqa/scripts/kb.mjs';

// Invented export: any tracker's CSV looks roughly like this (reporter columns included on purpose).
const CSV = [
  'Issue key,Summary,Description,Component/s,Priority,Status,Created,Labels,Reporter,Reporter Email',
  'BUG-1,Saving a note with 501 characters is accepted,"Limit is 500. Steps: type 501 chars, save. Contact ana@mailbox.test",Notes,High,Done,2026-03-01,customer-reported,Ana,ana@mailbox.test',
  'BUG-2,Note title lost after reload,"api_key=sk_live_abcdefghijklmnop1234\nReload the page after editing the title",Notes,Medium,Done,2026-03-04,regression,Ben,ben@mailbox.test',
  'BUG-3,Login button stays disabled after a wrong password,,Accounts,High,Open,2026-04-02,production,Cy,cy@mailbox.test',
  ',Row without a key,Something odd,,Low,Open,2026-04-03,,Di,di@mailbox.test',
].join('\n') + '\n';

function project() {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-bugs-'));
  mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), 'version: 1\n');
  mkdirSync(join(dir, 'qa', 'kb', 'notes'), { recursive: true });
  writeFileSync(join(dir, 'qa', 'kb', 'index.md'), '# Knowledge base\n\n| Feature | Folder | Atlas pages | Cases | Tickets | Updated |\n|---|---|---|---|---|---|\n| Notes | notes | | | | 2026-12-21 |\n');
  for (const f of ['overview.md', 'decisions.md', 'known-issues.md']) writeFileSync(join(dir, 'qa', 'kb', 'notes', f), `# ${f}\n`);
  writeFileSync(join(dir, 'bugs.csv'), CSV);
  return dir;
}

test('parseBugs keeps only what is needed: emails masked, secret lines dropped, production flagged', () => {
  const { bugs, columns, problems } = parseBugs(CSV);
  assert.equal(columns.id, 'issue key');
  assert.equal(columns.area, 'component/s');
  assert.equal(bugs.length, 4);
  const all = JSON.stringify(bugs);
  assert.doesNotMatch(all, /mailbox\.test|Ana|Ben\b|sk_live/);
  assert.match(bugs[0].text, /\[email\]/);
  assert.deepEqual(bugs.map((b) => b.prod), [true, false, true, false]);
  assert.equal(bugs[3].id, 'row-4');
  assert.deepEqual(areaCounts(bugs)[0], ['Notes', 2]);
  assert.equal(problems.length, 0);
});

test('kb.mjs import-bugs writes the work file and never copies the export', () => {
  const dir = project(), lines = [];
  const rc = run(['import-bugs', join(dir, 'bugs.csv'), '--project', dir], { out: (s) => lines.push(s), err: (s) => lines.push(s) });
  assert.equal(rc, 0, lines.join('\n'));
  assert.match(lines[0], /Read 4 bugs .*2 found in production/);
  const work = JSON.parse(readFileSync(join(dir, '.reconqa', 'work', 'bugs-bugs.json'), 'utf8'));
  assert.equal(work.bugs.length, 4);
  assert.ok(!existsSync(join(dir, 'qa', 'sources')) || !readdirSync(join(dir, 'qa', 'sources')).length);
});

test('check-risks: format, cited bugs must exist, no people; load includes risks', () => {
  const dir = project();
  run(['import-bugs', join(dir, 'bugs.csv'), '--project', dir], { out: () => {}, err: () => {} });
  const good = '# Risks: Notes\n\n- R1 ⚠ Length limits not enforced on save — check: save at the limit and one above it [src: bug:BUG-1] (1 bug)\n- R2 Edits lost after a reload — check: reload after each edit and compare [src: bug:BUG-2] (1 bug)\n';
  writeFileSync(join(dir, 'qa', 'kb', 'notes', 'risks.md'), good);
  const lines = [];
  assert.equal(run(['check-risks', '--project', dir], { out: (s) => lines.push(s), err: (s) => lines.push(s) }), 0, lines.join('\n'));
  writeFileSync(join(dir, 'qa', 'kb', 'risks.md'), '# Cross-area risks\n\n- R1 Buttons stay disabled — check: retry after an error [src: bug:BUG-99]\n- R2 Ask ana@mailbox.test\n- R3 no check part [src: bug:BUG-3]\n');
  const bad = [];
  assert.equal(run(['check-risks', '--project', dir], { out: (s) => bad.push(s), err: (s) => bad.push(s) }), 1);
  const text = bad.join('\n');
  assert.match(text, /bug:BUG-99 is not in the imported bugs/);
  assert.match(text, /email address/);
  assert.match(text, /risk line must read/);
  const loaded = [];
  run(['load', 'notes', '--project', dir], { out: (s) => loaded.push(s), err: () => {} });
  assert.match(loaded.join('\n'), /Length limits not enforced/);
  assert.match(loaded.join('\n'), /Cross-area risks/);
  assert.ok(RISK_LINE.test('- R3 ⚠ X happens -- check: do Y [src: bug:A-1, bug:A-2] (2 bugs)'));
});
