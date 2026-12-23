import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkTriedNothing, checkMismatchObserved, checkCasesAgreeWithMismatches, checkTicketTextMarked, checkOpenPoints } from '../plugins/reconqa/scripts/check-cases.mjs';

const doc = (top, cases = '', mism = '') => `# Test cases: demo\nTicket: tickets/t.md · Atlas: qa/atlas/a.md\n\n${top}\n\n${cases}\n\n## Mismatches / questions\n| # | Ticket says | App shows | Kind | Question |\n|---|---|---|---|---|\n${mism}\n`;
const kase = (expected) => `### TC-X-001 Demo\n**Priority:** P1\n\n| # | Step | Expected |\n|---|---|---|\n| 1 | Click «Save». | ${expected} |\n\n---`;

test('tried and saw nothing, then left open: refused', () => {
  for (const l of [
    '- AC6: clicked Save and waited 3 s; no message appeared. Stays unsettled, open question.',
    '| 2 | AC6: «Saved» after Save | Save works but the toast text was not captured | open question | Exact text? |',
    '- AC8: not re-tried; the message was lost in the first exploration. Open.',
    '- AC6: no success message found; a short-lived toast may have been missed, so it stays an open question.',
  ]) assert.equal(checkTriedNothing(doc(l)).length, 1, l);
});

test('tried-nothing leaves results, judged rows and real blockers alone', () => {
  for (const l of [
    '- AC4: cleared Title, clicked «OK»; the dialog stayed open and no message appeared.',          // a result
    '| 3 | AC7: «Name is required.» | No such text; dialog stays open, not captured | missing in app | Wanted? |', // judged
    '| 2 | AC7: «Done.» | Goes to the list; no message seen | mismatch | Wanted? |',                      // judged
    '- AC6: waited for the message; it needs a person to confirm by eye (blocked), open question.',      // blocker
    '| 2 | AC6: «Saved» | the effect happened, no text shown | mismatch, message not seen | Wanted? |',
  ]) assert.equal(checkTriedNothing(doc(l)).length, 0, l);
});

test('the old loophole is gone: "checked in the app" in a line is not a reason', () => {
  const t = doc('- AC3: open question, not tried yet (checked in the app later).');
  assert.equal(checkOpenPoints(t).length, 1);
});

test('a mismatch must name what was seen', () => {
  assert.equal(checkMismatchObserved(doc('', '', '| 1 | AC2: «Hello» | not seen | mismatch | ? |')).length, 1);
  assert.equal(checkMismatchObserved(doc('', '', '| 1 | AC2: «Hello» | — | mismatch | ? |')).length, 1);
  assert.equal(checkMismatchObserved(doc('', '', '| 1 | AC2: colour filled in | Shows no value, only the placeholder; preview not checked | mismatch | ? |')).length, 0);
  assert.equal(checkMismatchObserved(doc('', '', '| 1 | AC2: «Hello» | not seen | open question | ? |')).length, 0);
});

test('a case may not expect what its own mismatch row says the app does not do', () => {
  const mism = '| 1 | AC5: each click changes the size by 2px (14px → 16px) | One click gives «15px» | mismatch | 1 or 2? |';
  assert.equal(checkCasesAgreeWithMismatches(doc('', kase('The label shows «16px».'), mism)).length, 1);
  assert.equal(checkCasesAgreeWithMismatches(doc('', kase('Expected (per ticket, currently fails): «16px».'), mism)).length, 0);
  assert.equal(checkCasesAgreeWithMismatches(doc('', kase('The label shows «14px».'), mism), ['Font size starts at 14px']).length, 0, 'seen in the atlas');
  // button names repeat across rows: not message-like, not checked
  const m2 = '| 1 | AC3: the row has "Add" and an error "Name must be unique." | No error; a second row is added | mismatch | ? |';
  assert.equal(checkCasesAgreeWithMismatches(doc('', kase('Click "Add" again.'), m2)).length, 0);
  assert.equal(checkCasesAgreeWithMismatches(doc('', kase('The error "Name must be unique." is shown.'), m2)).length, 1);
  assert.equal(checkCasesAgreeWithMismatches(doc('', kase('No text "Name must be unique." should be shown.'), m2)).length, 0, 'negated');
});

test('ticket text in Expected that the app never showed must be marked', () => {
  const ticket = 'AC6: the timeline offers "Clear filters" and says "The filter was saved."';
  assert.equal(checkTicketTextMarked(doc('', kase('"Clear filters" is offered.')), ticket, ['atlas text']).length, 1);
  assert.equal(checkTicketTextMarked(doc('', kase('"Clear filters" is offered (per ticket, not seen in app).')), ticket, ['']).length, 0);
  assert.equal(checkTicketTextMarked(doc('', kase('"Clear filters" is offered.')), ticket, ['Button «Clear filters»']).length, 0, 'seen');
  assert.equal(checkTicketTextMarked(doc('', kase('Only «Public» is offered; no "Clear filters" button.')), ticket, ['']).length, 0, 'negated');
});

import { readFileSync } from 'node:fs';
import { checkBudgetReason, checkNotCheckedSection } from '../plugins/reconqa/scripts/check-cases.mjs';
const skill = (p) => readFileSync(new URL(`../plugins/reconqa/skills/${p}`, import.meta.url), 'utf8');

test('write-cases is one ticket-first session that checks the app itself', () => {
  const w = skill('write-cases/SKILL.md');
  assert.match(w, /does not run `\/reconqa:explore`/);
  assert.doesNotMatch(w, /focus mode/i);
  assert.match(w, /skills\/explore\/app-rules\.md/);
  assert.match(w, /Never\s+switch to pre-UI on your own/);
  for (const v of ['match', 'mismatch', 'missing in app', 'missing in ticket', 'likely defect', 'open'])
    assert.match(w, new RegExp(`\\*\\*${v}\\*\\*`), v);
  for (const r of ['message not captured', 'visual check needed', 'budget \\(<used> of <max> steps\\)']) assert.match(w, new RegExp(r), r);
  assert.match(w, /## Not checked, and why/);
  assert.match(w, /per ticket, currently fails: the app shows <what it showed>/);
  assert.match(w, /never a case's Expected/);
  assert.match(w, /second choice in a confirm/); assert.match(w, /There is no limit on tool calls/); assert.match(w, /reconqa:second-look/); assert.match(w, /## Edges tried/); assert.match(w, /update the atlas once per page/);
  assert.match(w, /Checked live: <date>/);
  assert.match(w, /search them for the\s+screen's route or title first/);
  assert.match(w, /`open`\s+\(forbidden action\) in this plan, before any app call/);
  assert.match(w, /re-read the cases file and atlas pages for passwords, tokens and\s+personal data/);
});

test('app rules: message catching, looks, app-named records, blocked tools', () => {
  const r = skill('explore/app-rules.md');
  assert.match(r, /browser_network_clear/);
  assert.match(r, /`mismatch: message not shown`/);
  assert.match(r, /effect is confirmed/);
  assert.match(r, /Read the file/);
  assert.match(r, /created app-named <kind> <name>/);
  assert.match(r, /never by seed, import, sample-data or bulk actions/);
  assert.match(r, /created app-named --check/);
  assert.match(r, /never build a prefixed name yourself/);
  assert.match(r, /path \*\*without\*\* its query string/);
  assert.match(r, /<output\.atlas>\/shots\/<area-slug>\//);
  assert.match(r, /`browser_evaluate` and running page code are refused/);
  assert.match(skill('explore/SKILL.md'), /skills\/explore\/app-rules\.md/);
});

test('budget as a reason needs the step count; budget the app word is fine', () => {
  assert.equal(checkBudgetReason('- AC4: open, ran out of steps (budget).').length, 1);
  assert.equal(checkBudgetReason('- AC4: open, budget (58 of 60 steps).').length, 0);
  assert.equal(checkBudgetReason('Preconditions: the demo budget is open in the browser.').length, 0);
});

test('ticket-first files need a "Not checked, and why" section (warning)', () => {
  const h = '# Test cases: x\nTicket: t.md · Atlas: a.md · Checked live: 2026-12-08\n';
  assert.equal(checkNotCheckedSection(h + '\n### TC-1 x').length, 1);
  assert.equal(checkNotCheckedSection(h + '\n## Not checked, and why\nNone.').length, 0);
  assert.equal(checkNotCheckedSection('# Test cases: x\nTicket: t.md · Atlas: a.md\n').length, 0, 'older files');
  assert.equal(checkNotCheckedSection('# Test cases: x\nTicket: t.md · Atlas: a.md · Atlas only (app unreachable): 2026-12-08\n').length, 1);
});

test('"mismatch: message not shown" is a verdict, not an open point', () => {
  const d = '## Mismatches\n| # | Ticket says | App shows | Kind | Q |\n|---|---|---|---|---|\n| 1 | AC6: «Saved» | no message; the icon shows a check mark (waited, re-tried) | mismatch: message not shown | ? |\n';
  assert.equal(checkTriedNothing(d).length, 0);
  assert.equal(checkMismatchObserved(d).length, 0);
});
