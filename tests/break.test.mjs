import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue, requiredIds } from '../plugins/reconqa/scripts/break-inputs.mjs';
import { checkBreak, atlasFields } from '../plugins/reconqa/scripts/check-break.mjs';

const ids = requiredIds();
const row = (field, type, tried = ids[type].join(', '), not = '') => `| ${field} | ${type} | ${tried} | ${not} |`;
const report = (rows, seen = '- none') => `# Break report: New task (2026-12-24)
Actions used: 90 of 240
## Findings
| # | Severity | What I did | What happened | Evidence | Repeated |
|---|---|---|---|---|---|
| 1 | major | 1. Type 3 spaces in Title. 2. Save | saved without a name | a.png | yes |
## Held up well
- emoji
## Seen while exploring
${seen}
## Coverage
| Field | Type | Tried | Not tried, and why |
|---|---|---|---|
${rows.join('\n')}
## Test data left behind
- none
`;
const msgs = (text, o) => checkBreak(text, o).problems.map((p) => p.message).join('\n');
const save = row('Save', 'actions');

test('break: every catalogue value has its own id', () => {
  const c = catalogue('qa1');
  for (const k of ['text', 'number', 'email', 'date', 'json', 'actions']) {
    const l = c[k].map((x) => x.id);
    assert.ok(l.every(Boolean), k);
    assert.equal(new Set(l).size, l.length, k);
  }
  assert.equal(c.text.find((x) => x.id === 'invisible-only').value, '\u200b');
});

test('break: a full coverage table passes, also with reasons and "all"', () => {
  assert.equal(msgs(report([row('Title', 'text'), row('Priority', 'choice', '', ''), save])), '');
  assert.equal(msgs(report([row('Title', 'text', 'all'), save])), '');
  const some = ids.text.filter((x) => !['newline', 'chinese', 'limits'].includes(x)).join(', ');
  assert.equal(msgs(report([row('Title', 'text', some, 'newline, chinese: one-line field on Android; limits: no limit known'), save])), '');
});

test('break: a value that was not tried and not mentioned is reported', () => {
  const m = msgs(report([row('Title', 'text', ids.text.filter((x) => x !== 'invisible-only').join(', ')), save]));
  assert.match(m, /Title: say for invisible-only whether you tried it/);
  assert.match(msgs(report([row('Hours', 'number', 'zero', ids.number.slice(1).join(', ')), save])), /no reason given for not trying negative/);
});

test('break: missing table, actions row, unknown type and empty "Seen while exploring"', () => {
  const all = report([row('Title', 'text'), save]);
  assert.match(msgs(all.replace('## Coverage', '## Other')), /missing section "## Coverage"/);
  assert.match(msgs(report([row('Title', 'text')])), /row of type "actions"/);
  assert.match(msgs(report(['| Title | string | all | |', save])), /type of Title must be one of/);
  assert.match(msgs(report([save], '')), /Seen while exploring/);
  assert.equal(msgs(all.replace(/## Seen while exploring[\s\S]*(?=## Test data)/, ''), { old: true }), '');
});

test('break: every atlas field needs a row, and a likely defect in the atlas cannot be left out', () => {
  const atlas = '## Screens\n| Field | Type | Required |\n|---|---|---|\n| «Title» | text | yes |\n| Time spent | text | no |\n\n| Rule | Text |\n|---|---|\n| R1 | x |\n\n- Negative hours: likely defects\n';
  assert.deepEqual(atlasFields(atlas), ['title', 'time spent']);
  const m = msgs(report([row('Title', 'text'), save]), { atlas });
  assert.match(m, /no row for these fields of the atlas page: time spent/);
  assert.match(m, /cannot be "none"/);
  assert.equal(msgs(report([row('Title', 'text'), row('Time spent', 'number'), save], '- Negative hours are saved: finding #2'), { atlas }), '');
});

test('a screenshot named in a break report must be in the project', () => {
  const report = (p) => `# Break report: F (2026-12-24)\nActions used: 1 of 9\n\n## Findings\n| # | Severity | What I did | What happened | Evidence | Repeated |\n|---|---|---|---|---|---|\n| 1 | major | 1. Save | Two records | ${p} | yes |\n`;
  const found = (p, o) => checkBreak(report(p), o).problems.some((x) => /screenshot not found/.test(x.message));
  assert.ok(found('qa/breaks/shots/gone.png', { projectDir: '.' })); assert.ok(found('/home/x/qa/a.png', { projectDir: '.' }));
  assert.ok(!found('docs/media/stats.png', { projectDir: '.' })); assert.ok(!found('POST /api/loans → 500', { projectDir: '.' }));
});
