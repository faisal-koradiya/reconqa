import { test } from 'node:test';
import assert from 'node:assert/strict';
import { casesToCsv } from '../plugins/reconqa/scripts/cases-csv.mjs';

const MD = `# Test cases: Notes

Ticket: tickets/n.md · Atlas: notes.md · Checked live: 2026-12-22

### TC-N-001 Save a note
**Priority:** High · **Area:** Notes · **Source:** AC1
**Preconditions:** Logged in.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Save» | «Saved» shows |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: ten notes | five notes | mismatch | Which is right? |
| 2 | AC3: red | blue | mismatch | Which is right? |
`;

test('csv: rows of the mismatch table are never steps of the last case', () => {
  const r = casesToCsv(MD);
  assert.deepEqual(r.problems, []);
  assert.equal(r.csv.trim().split('\n').length, 2);
  assert.doesNotMatch(r.csv, /ten notes/);
});
