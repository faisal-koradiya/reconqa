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
