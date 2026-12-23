import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkThorough } from '../plugins/reconqa/scripts/check-cases.mjs';

const T = '# T\n\n## Acceptance criteria\n1. One\n2. Two\n3. Three\n';
const rules = (t) => checkThorough(t, T).map((p) => p.msg);

test('thorough: both sections are needed, with every criterion and a result for every difference', () => {
  assert.equal(checkThorough('# x\n', T).length, 2);
  const ok = '## Edges tried\n- AC1: 0 → shown as empty\n- **AC2, AC3**: last one hidden → never done\n- Standard inputs: no free text field in this ticket\n\n## Second look\n- AC1: 0 is empty: row 1\n- AC2: a: not confirmed: worked twice\n\n### TC-1 x\n';
  assert.deepEqual(rules(ok), []);
  assert.match(rules(ok.replace('**AC2, AC3**', 'AC2'))[0], /no edges for AC3/);
  assert.match(rules(ok.replace('0 → shown as empty', 'tried some'))[0], /AC1/);
  assert.match(rules(ok.replace(': row 1', ''))[0], /no result for/);
  assert.match(rules(ok.replace(': row 1', ': also seen (not repeated by me)'))[0], /repeat it in the app now/);
  assert.deepEqual(rules(ok.replace(/## Second look[\s\S]*?###/, '## Second look\nNone.\n\n###')), []);
});

test('thorough: a second look done by the same session is refused, unless the agent gave an error', () => {
  const t = (line) => `## Edges tried\n- AC1, AC2, AC3: 0 → fine\n- Standard inputs: no free text field in this ticket\n\n## Second look\n${line}\n- AC1: x: row 1\n`;
  assert.match(rules(t('Done by the same session, not by a separate agent (kept within the cost budget).'))[0], /start it now/);
  assert.deepEqual(rules(t('- agent failed: unknown agent type. Done by the same session.')), []);
});

test('thorough: the standard inputs are tried in every free text field, or the ticket has none', () => {
  const t = (line) => rules(`## Edges tried\n- AC1, AC2, AC3: 0 → fine\n${line}\n\n## Second look\nNone.\n`);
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
