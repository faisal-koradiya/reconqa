import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addCreated, markCreated, freshData } from '../plugins/reconqa/scripts/test-data.mjs';

test('created list: records only prefixed test data, once', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'repo', name: 'reconqa-ab12', where: '/repo/create' }, 'reconqa', 't');
  addCreated(s, { kind: 'repo', name: 'reconqa-ab12' }, 'reconqa', 't');
  assert.equal(s.records.length, 1);
  assert.throws(() => addCreated(s, { kind: 'repo', name: 'api-lab' }, 'reconqa'), /does not start with the test-data prefix/);
  assert.throws(() => addCreated(s, { kind: 'repo' }, 'reconqa'), /usage/);
});

test('created list: only open recorded items can be marked; left needs a reason', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'label', name: 'reconqa-l1' }, 'reconqa');
  addCreated(s, { kind: 'user', name: 'reconqa-u1@example.test' }, 'reconqa');
  assert.throws(() => markCreated(s, 'seeded-label', 'deleted'), /not an open record/);
  assert.throws(() => markCreated(s, 'reconqa-u1@example.test', 'left'), /say why/);
  markCreated(s, 'reconqa-l1', 'deleted');
  markCreated(s, 'reconqa-u1@example.test', 'left', 'an account: never deleted');
  assert.deepEqual(s.records.map((r) => r.status), ['deleted', 'left']);
  assert.throws(() => markCreated(s, 'reconqa-l1', 'deleted'), /not an open record/);
});

test('fresh data still carries the prefix', () => {
  assert.match(freshData('reconqa', 'example.test', 1, () => 'x1').emails[0], /^reconqa-x1@example\.test$/);
});
