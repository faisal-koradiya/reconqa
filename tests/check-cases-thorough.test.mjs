import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkThorough, ticketCriteria, checkEveryCriterion, checkReasons, acList, parseCases } from '../plugins/reconqa/scripts/check-cases.mjs';

const T = '# T\n\n## Acceptance criteria\n1. One\n2. Two\n3. Three\n';
const rules = (t) => checkThorough(t, T).map((p) => p.msg);

test('thorough: both sections are needed, with every criterion and a result for every difference', () => {
  assert.equal(checkThorough('# x\n', T).length, 2);
  const ok = '## Edges tried\n- AC1: 0 → shown as empty\n- **AC2, AC3**: last one hidden → never done\n- Standard inputs: no free text field in this ticket\n\n## Second look\nAgent reported: 2\n- AC1: 0 is empty: row 1\n- AC2: a: not confirmed: worked twice\n\n### TC-1 x\n';
  assert.deepEqual(rules(ok), []);
  assert.match(rules(ok.replace('**AC2, AC3**', 'AC2'))[0], /no edges for AC3/);
  assert.match(rules(ok.replace('0 → shown as empty', 'tried some'))[0], /AC1/);
  assert.match(rules(ok.replace('reported: 2', 'reported: 4'))[0], /reported 4 difference\(s\), but 2 are listed/);
  assert.match(rules(ok.replace('Agent reported: 2\n', ''))[0], /Agent reported/);
  assert.match(rules(ok.replace(': row 1', ''))[0], /no result for/);
  assert.match(rules(ok.replace(': row 1', ': also seen (not repeated by me)'))[0], /repeat it in the app now/);
  assert.deepEqual(rules(ok.replace(/## Second look[\s\S]*?###/, '## Second look\nAgent reported: 0\nNone.\n\n###')), []);
});

test('thorough: a second look done by the same session is refused, unless the agent gave an error', () => {
  const t = (line) => `## Edges tried\n- AC1, AC2, AC3: 0 → fine\n- Standard inputs: no free text field in this ticket\n\n## Second look\n${line}\n- AC1: x: row 1\n`;
  assert.match(rules(t('Done by the same session, not by a separate agent (kept within the cost budget).'))[0], /start it now/);
  assert.deepEqual(rules(t('- agent failed: unknown agent type. Done by the same session.')), []);
});

test('thorough: the standard inputs are tried in every free text field, or the ticket has none', () => {
  const t = (line) => rules(`## Edges tried\n- AC1, AC2, AC3: 0 → fine\n${line}\n\n## Second look\nAgent reported: 0\nNone.\n`);
  assert.match(t('')[0], /Standard inputs/);
  assert.deepEqual(t('- Standard inputs: comment, new and edited: only spaces, 000123, 1.50, 1e3, true, null, two spaces → 000123 became 123, the rest kept; used in: nowhere else'), []);
  assert.match(t('- Standard inputs: category name: only spaces, 000123, 1.50, 1e3, true, null → all kept')[0], /used in/);
  assert.deepEqual(t('- Standard inputs: category name: only spaces, 000123, 1.50, 1e3, true, null → all kept; used in: search → 000123 finds nothing, the rest found'), []);
  assert.match(t('- Standard inputs: comment: 1.50, true → kept')[0], /try 000123, 1e3, null, only spaces/);
  assert.match(t('- Standard inputs: comment: only spaces, 000123, 1.50, 1e3, true, null')[0], /what you saw/);
  assert.match(t('- Standard inputs: label: 000123, 1.50, 1e3, true, null, put together in a few values rather than one by one → all kept')[0], /one by one/);
  assert.match(t('- Standard inputs: label: 000123, 1.50, 1e3, true, null → kept. Very long text not tried')[0], /one by one/);
  assert.deepEqual(t('- Standard inputs: no free text field in this ticket'), []);
});

test('criteria are found however the ticket is written', () => {
  for (const [t, n] of [['## Acceptance criteria\n1. a\n2) b\n', [1, 2]], ['## Acceptance criteria\n- a\n- b\n- c\n## Notes\n- d\n', [1, 2, 3]], ['**Acceptance Criteria:**\n* a\n* b\n\n**Notes**\n* c\n', [1, 2]],
    ['Acceptance criteria:\n- [ ] a\n- b\n', [1, 2]], ['AC1: a\nAC2: b\n', [1, 2]], ['- **AC-1** a\n- AC 2: b\n', [1, 2]], ['## Akzeptanzkriterien\n1. a\n', [1]], ['Please make the page nicer.\n', []]]) assert.deepEqual(ticketCriteria(t), n, t);
  assert.deepEqual(acList('AC1, AC3-AC5 and 7; AC9–10'), [1, 3, 4, 5, 7, 9, 10]);
});

test('no criterion can vanish: each was looked at, and has a case or a reason', () => {
  const f = '## Checked in the app\n- AC1, AC2: opened → fine\n\n### TC-A-001 One\n**Source:** AC1 + AC2\n\n## Not checked, and why\n- AC3: forbidden action (payment)\n';
  const m = (t, c) => checkEveryCriterion(t, c).map((p) => p.msg).join('\n');
  assert.equal(m(f, [1, 2, 3]), '');
  assert.match(m(f, [1, 2, 3, 4, 5]), /nothing says that AC4, AC5 were checked/);
  assert.match(m(f.replace('AC1 + AC2', 'AC1'), [1, 2, 3]), /no case for AC2/);
  assert.equal(m(f.replace('AC1 + AC2', 'AC1') + '\n## Already covered\n- AC2: C15: reuse\n', [1, 2, 3]), '');
});

test('"not tried" is refused as a reason in both places; a real blocker is fine', () => {
  const f = (a, b) => `## Mismatches / questions\n| # | Ticket says | App shows | Kind | Question |\n|---|---|---|---|---|\n| 1 | AC3: x | ${a} | open | Does it? |\n\n## Not checked, and why\n- AC1: ${b}\n`;
  assert.equal(checkReasons(f('not tried', 'skipped')).length, 2);
  assert.equal(checkReasons(f('not tried: forbidden action', 'approval needed from a person')).length, 0);
  assert.equal(checkReasons('## Not checked, and why\n- AC2: open\n').length, 1);
});

test('a case a person added below the mismatch table is read too', () => {
  const c = parseCases('### TC-A-001 One\n| 1 | a | b |\n\n## Mismatches / questions\n| 1 | x | y | mismatch | z |\n\n## Also seen\n### Notes from Tom\n### TC-A-002 Mine\n| 1 | c | d |\n');
  assert.deepEqual(c.map((k) => [k.id, k.rows.length]), [['TC-A-001', 1], ['TC-A-002', 1]]);
});
