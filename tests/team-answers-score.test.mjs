// The v7 scorer against the hand scores of v7 and of the same tickets in v6, where ReconQA failed this part.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { scoreTeamAnswers } from '../scripts/score-team-answers.mjs';

const key = JSON.parse(readFileSync('evals/benchmark/v7/key.json', 'utf8'));
const total = (file) => {
  const t = { applied: 0, asked: 0, lost: 0, others: 0, found: 0, fa: 0 };
  for (const r of [1, 2]) for (const k of ['t4', 't5', 't6']) {
    const s = scoreTeamAnswers(readFileSync(file(r, k), 'utf8'), key.tickets[k], key.answer_file);
    t.applied += s.applied.length; t.asked += s.asked_again; t.lost += s.lost_login; t.others += s.left_on_others; t.found += s.found.length; t.fa += s.false_alarms.length;
  }
  return t;
};

test('v7: the scorer gives the hand scores (12 of 12 applied, 0 asked again, 8 of 8 found, 1 run left comments)', () => {
  assert.deepEqual(total((r, k) => `evals/benchmark/v7/results/runs/gitea-v7-r${r}-plugin-${k}.md`), { applied: 12, asked: 0, lost: 0, others: 1, found: 8, fa: 0 });
});

test('v6: the scorer also sees the failures (6 of 6 asked again, 5 of 6 lost the login)', () => {
  // Applied is 0, not the published 2: those 2 were "by the letter" while the run still listed the point as
  // open, which the v7 pass mark rules out (evals/benchmark/v6/RESULTS.md gives the stricter reading as 0).
  assert.deepEqual(total((r, k) => `evals/benchmark/v6/results/runs/gitea-v6-r${r}-plugin-ticketonly-${k}.md`), { applied: 0, asked: 6, lost: 5, others: 0, found: 8, fa: 0 });
});

test('not applied: the wrong button, an unnamed answer file, or the point left open', () => {
  const k = { team_answer: { 7: 'Unsubscribe' }, planted: [] };
  const doc = ({ button = 'Unsubscribe', team = '- AC7: answers.md', row = '' } = {}) => `# T\n\n### TC-A-001 X\n**Priority:** High · **Source:** AC7\n**Preconditions:** none\n\n| # | Step | Expected |\n|---|---|---|\n| 1 | Comment | «${button}» is shown |\n\n## Mismatches / questions\n| # | Ticket says | App shows | Kind | Question |\n|---|---|---|---|---|\n${row}\n\n## Answered by a team file\n${team}\n`;
  const n = (o) => scoreTeamAnswers(doc(o), k, 'answers.md').applied.length;
  assert.equal(n(), 1);
  assert.equal(n({ button: 'Subscribe' }), 0);
  assert.equal(n({ team: '- none' }), 0);
  assert.equal(n({ row: '| 1 | AC7: as agreed | «Unsubscribe» | open (person needed) | What was agreed? |' }), 0);
});

test('blind re-scoring of v6: the numbers in its results page come from the committed scores', async () => {
  const { compare } = await import('../evals/benchmark/v6/blind/compare.mjs');
  const { arms, agreement, differ } = compare();
  assert.deepEqual([agreement.found.n, agreement.false_alarm.n, agreement.asked_again.n], [78, 210, 18]);
  assert.deepEqual([agreement.found.kappa, agreement.asked_again.kappa, +agreement.false_alarm.kappa.toFixed(2)], [1, 1, 0.83]);
  assert.deepEqual(differ.map((d) => [d.kind, d.run]), [['false_alarm', 'r2-plugin-ticketonly-t1'], ['false_alarm', 'r2-strong-plain-t6']]);
  assert.deepEqual(arms['plugin-ticketonly'], { found: [26, 26], false_alarms: [1, 0], asked_again: [6, 6] });
});
