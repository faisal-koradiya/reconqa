import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCases, parseCases, checkOpenPoints } from '../plugins/reconqa/scripts/check-cases.mjs';

const config = {
  cases: { required_fields: ['title', 'preconditions', 'steps', 'expected', 'priority'], id_pattern: 'TC-{area}-{n:03}',
    priority_scale: ['P1', 'P2'], max_steps: 2, max_expected: 2, step_numbers_in_expected: false },
  words: { banned: [{ word: 'target user', use: 'test user' }] },
  rules: [{ id: 'no-click-here', scope: ['write-cases'], text: 'No "click here".', check: { field: 'steps', must_not_match: 'click here', ignore_case: true } },
    { id: 'other-skill', scope: ['draft-bug'], text: 'ignored', check: { field: 'any', must_match: 'zzz' } }],
};
const good = `### TC-REG-001 Valid sign-up
**Priority:** P1 · **Area:** REG
**Preconditions:** Page open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Register». | The page should open. |

## Mismatches / questions
### not a case
`;
test('clean case passes; mismatch section ignored', () => {
  assert.equal(parseCases(good).length, 1);
  assert.deepEqual(checkCases(good, config).problems, []);
});
test('each rule is reported with its name', () => {
  const bad = `### TC-1 Bad
**Priority:** High
| 1 | Click here as the target user. | Shows. Then more. And more. |
| 2 | x | As in step 1, it should work. |
| 3 | y | z |
### TC-1 Dup
`;
  const rules = checkCases(bad, config).problems.map((p) => p.rule).sort();
  assert.deepEqual([...new Set(rules)], ['id_pattern', 'max_expected', 'max_steps', 'no-click-here', 'priority_scale', 'required_fields', 'step_numbers_in_expected', 'words.banned']);
});

const ticketTable = (rows) => `# Test cases: Sign-up\n\n## 1. Ticket vs atlas\n| # | Ticket says | App shows | Kind | Question |\n|---|---|---|---|---|\n${rows}\n\n## 2. Cases\n### TC-REG-001 Valid sign-up\n| 1 | Open the page, not tried yet (open question) | ok |\n`;

test('open points: an item left open only because it was never tried is a problem', () => {
  const p = checkOpenPoints(ticketTable('| 1 | AC2: name up to 50 characters | limit not probed (atlas Open questions) | open question | What happens at 51? |'));
  assert.equal(p.length, 1);
  assert.equal(p[0].rule, 'open-points');
  assert.match(p[0].msg, /AC2/);
});

test('open points: a named blocker, a judged row, a list heading or a case step is fine', () => {
  const rows = [
    '| 1 | AC5: removed user | not tried: needs a delete, which waits for a person | open question | ok? |',
    '| 2 | AC8: saved message | not run, needs the admin password | open question | ok? |',
    '| 3 | AC6: help text | «Cannot be changed later.» | mismatch | Whether the menu offers it is not probed (open question). |',
    'Open questions (not observed in the atlas):',
  ].join('\n');
  assert.deepEqual(checkOpenPoints(ticketTable(rows)), []);
});

test('open points: items listed under "Checked in the app" may stay open', () => {
  const t = ticketTable('| 1 | AC2: limit 50 | limit not tested before; still unclear | open question | ? |') + '\n## Checked in the app\n- AC2: typed 51 characters, no message appeared and the value was kept.\n';
  assert.deepEqual(checkOpenPoints(t), []);
});

test('open points: pre-UI cases are skipped', () => {
  assert.deepEqual(checkOpenPoints('# Pre-UI cases: Sign-up\n' + ticketTable('| 1 | AC2 | not tried | open question | ? |').split('\n').slice(1).join('\n')), []);
});

test('a matching criterion in the Mismatches table is refused', async () => {
  const { checkNoMatchRows } = await import('../plugins/reconqa/scripts/check-cases.mjs');
  const text = '# Cases\n\n## Mismatches / questions\n| # | Ticket says | App shows | Kind | Question |\n|---|---|---|---|---|\n| 1 | AC4: limit 100 | 101 saved | mismatch | Max? |\n| 2 | AC6 | message starts with an icon | match | none |\n| 3 | AC2 | Saved | open | Who decides? |\n';
  const p = checkNoMatchRows(text);
  assert.equal(p.length, 1);
  assert.equal(p[0].line, 7);
});

test('a side finding in the Mismatches table is refused; a rule the ticket misses is allowed', async () => {
  const { checkSideRows } = await import('../plugins/reconqa/scripts/check-cases.mjs');
  const t = (c) => `## Mismatches / questions\n| # | Ticket says | App shows | Kind | Question |\n|---|---|---|---|---|\n| 1 | ${c} | x | likely defect | y |\n\n## Also seen\n| 1 | Related to AC1 | z |\n`;
  assert.equal(checkSideRows(t('Related to AC8: rules protect')).length, 1);
  assert.equal(checkSideRows(t('Not covered (related to AC5)')).length, 1);
  assert.equal(checkSideRows(t('AC4: shows "saved"')).length, 0);
  assert.equal(checkSideRows(t('AC2 does not name a limit')).length, 0);
});

test('two differences in one case are refused: the first failure would hide the second', async () => {
  const { checkOneDifferencePerCase } = await import('../plugins/reconqa/scripts/check-cases.mjs');
  const c = (a, b) => `### TC-A-001 Fine\n**Priority:** High\n\n| # | Step | Expected |\n|---|---|---|\n| 1 | Look at A | ${a} |\n| 2 | Look at B | ${b} |\n`;
  const limit = 'The fine is 10.00 € (per ticket, currently fails: the app shows «10.25 €», mismatch row 1)';
  assert.match(checkOneDifferencePerCase(c('The fine is 10.00 € (per ticket; two decimals currently fail, row 2)', limit))[0].msg, /row 2 in step 1 and row 1 in step 2/);
  assert.deepEqual(checkOneDifferencePerCase(c(limit, limit)), []);
  assert.match(checkOneDifferencePerCase(c('x', 'y (per ticket, currently fails, mismatch rows 2 and 3)'))[0].msg, /row 2 in step 2 and row 3 in step 2/);
  assert.deepEqual(checkOneDifferencePerCase(c('a (per ticket, currently fails: b, mismatch row 2)', 'c (per ticket, currently fails: the app shows the loan in row 1, mismatch row 2)')), []);
  assert.deepEqual(checkOneDifferencePerCase(c('The table has a row 2 with the fine', limit)), []);
});

test('standard inputs that may not be saved need a real blocker, not "no time"', async () => {
  const { checkThorough } = await import('../plugins/reconqa/scripts/check-cases.mjs');
  const t = (l) => checkThorough(`# Test cases: x\n\n## Edges tried\n- AC1: empty → refused\n- Standard inputs: ${l}\n\n## Second look\nAgent reported: 0\n- None.\n`, '', [1]).map((p) => p.msg).join();
  assert.equal(t('not saved: only spaces, 000123, 1.50, 1e3, true, null: creating is not allowed on this server'), '');
  assert.equal(t('Title: only spaces, 000123, 1.50, 1e3, true → kept; used in: search → found; not saved: null: the record could not be deleted again'), '');
  assert.match(t('not saved: only spaces, 000123, 1.50, 1e3, true, null: no time left'), /is no reason/);
  assert.match(t('Title: 000123 → kept; used in: search → found; not saved: null: creating is not allowed'), /try 1\.50/);
});
