import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkThorough } from '../plugins/reconqa/scripts/check-cases.mjs';

const T = '# T\n\n## Acceptance criteria\n1. One\n2. Two\n3. Three\n';
const rules = (t) => checkThorough(t, T).map((p) => p.msg);

test('thorough: both sections are needed, with every criterion and a result for every difference', () => {
  assert.equal(checkThorough('# x\n', T).length, 2);
  const ok = '## Edges tried\n- AC1: 0 → shown as empty\n- **AC2, AC3**: last one hidden → never done\n\n## Second look\n- AC1: 0 is empty: row 1\n- AC2: a: not confirmed: worked twice\n\n### TC-1 x\n';
  assert.deepEqual(rules(ok), []);
  assert.match(rules(ok.replace('**AC2, AC3**', 'AC2'))[0], /no edges for AC3/);
  assert.match(rules(ok.replace('0 → shown as empty', 'tried some'))[0], /AC1/);
  assert.match(rules(ok.replace(': row 1', ''))[0], /no result for/);
  assert.deepEqual(rules(ok.replace(/## Second look[\s\S]*?###/, '## Second look\nNone.\n\n###')), []);
});
