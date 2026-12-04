import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addCreated, markCreated, freshData } from '../plugins/reconqa/scripts/test-data.mjs';

test('created list: records only prefixed test data, once', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'repo', name: 'reconqa-ab12cd34', where: '/repo/create' }, 'reconqa', 't');
  addCreated(s, { kind: 'repo', name: 'reconqa-ab12cd34' }, 'reconqa', 't');
  addCreated(s, { kind: 'user', name: 'reconqa-0011aabb@example.test' }, 'reconqa', 't');
  assert.equal(s.records.length, 2);
  for (const name of ['api-lab', 'ReconQA-ab12cd34', 'reconqa demo', 'reconqa-ab12', 'reconqa-ab12cd34ef', 'xreconqa-ab12cd34'])
    assert.throws(() => addCreated(s, { kind: 'repo', name }, 'reconqa'), /not test data made by this script/, name);
  assert.throws(() => addCreated(s, { kind: 'repo' }, 'reconqa'), /usage/);
});

test('created list: only open recorded items can be marked; left needs a reason', () => {
  const s = { records: [] };
  addCreated(s, { kind: 'label', name: 'reconqa-1a2b3c4d' }, 'reconqa');
  addCreated(s, { kind: 'user', name: 'reconqa-5e6f7a8b@example.test' }, 'reconqa');
  assert.throws(() => markCreated(s, 'seeded-label', 'deleted'), /not an open record/);
  assert.throws(() => markCreated(s, 'reconqa-5e6f7a8b@example.test', 'left'), /say why/);
  markCreated(s, 'reconqa-1a2b3c4d', 'deleted');
  markCreated(s, 'reconqa-5e6f7a8b@example.test', 'left', 'an account: never deleted');
  assert.deepEqual(s.records.map((r) => r.status), ['deleted', 'left']);
  assert.throws(() => markCreated(s, 'reconqa-1a2b3c4d', 'deleted'), /not an open record/);
});

test('fresh data still carries the prefix', () => {
  assert.match(freshData('reconqa', 'example.test', 1, () => 'x1').emails[0], /^reconqa-x1@example\.test$/);
});
