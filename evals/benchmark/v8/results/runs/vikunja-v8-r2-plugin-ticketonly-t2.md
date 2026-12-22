<!-- file: qa/cases/vikunja-kanban-buckets-followup-1.md -->
# Test cases: Kanban board, deleting and collapsing buckets

Ticket: tickets/vikunja-kanban-buckets-followup-1.md · Atlas: kanban-board.md · Checked live: 2026-12-19

Header notes: the Kanban link is at /projects/<id>/<view id> (Kanban tab of a project). Every case starts with a new project (title from the test-data list) opened on its Kanban tab; a new project has the buckets «To-Do», «Doing», «Done». «To-Do» is the default bucket.

## Checked in the app
- AC1: opened «Bucket options» on «Doing», clicked «Delete» → dialog titled «Delete the bucket» (match).
- AC2: read the dialog text → «Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket.» (mismatch, row 1).
- AC3: read the dialog buttons → «Cancel» and «Do it!» (mismatch, row 2).
- AC4: clicked «Cancel» → dialog closed, «Doing» and its two tasks unchanged (match).
- AC5: clicked «Do it!» → message «The bucket has been deleted successfully.», «Doing» gone (match).
- AC6: the two tasks of «Doing» (older first, newer second) → now in «To-Do», newer above older (match).
- AC7: deleted «Done», then chose «Delete» on «To-Do» (the last one), twice → no dialog, no message, no DELETE request; bucket stays (mismatch: message not shown, row 3).
- AC8: «Collapse this bucket» on «To-Do», reloaded → only the title «To-Do» is shown (match).
- AC9: clicked the folded bucket → it opened again with its tasks (match).

### TC-KAN-001 Delete dialog title and buttons
**Priority:** High · **Area:** Kanban buckets · **Source:** AC1, AC3 + atlas kanban-board.md (mismatch row 2)
**Preconditions:** Logged in. Create a project with a test-data name and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on the bucket «Doing» | The menu opens with an entry «Delete» |
| 2 | Click «Delete» | A dialog titled «Delete the bucket» opens with two buttons: «Cancel» and «Delete» (per ticket, currently fails: the app shows «Cancel» and «Do it!», mismatch row 2) |

---

### TC-KAN-002 Delete dialog text
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC2 + atlas kanban-board.md (mismatch row 1)
**Preconditions:** Logged in. Create a project with a test-data name and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on the bucket «Doing», then click «Delete» | The dialog «Delete the bucket» opens |
| 2 | Read the text in the dialog | The text is «Are you sure you want to delete this bucket?» followed by the sentence: This will delete all tasks in it. (per ticket, not seen in app; currently fails: the app shows «Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket.», mismatch row 1) |

---

### TC-KAN-003 Cancel keeps the bucket and its tasks
**Priority:** High · **Area:** Kanban buckets · **Source:** AC4 + atlas kanban-board.md
**Preconditions:** Logged in. Create a project with a test-data name, open its Kanban tab and add two tasks to «Doing» (test-data names).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on «Doing», then click «Delete» | The dialog «Delete the bucket» opens |
| 2 | Click «Cancel» | The dialog closes; «Doing» is still on the board with both tasks |

---

### TC-KAN-004 Confirm deleting a bucket
**Priority:** High · **Area:** Kanban buckets · **Source:** AC5 + atlas kanban-board.md
**Preconditions:** Logged in. Create a project with a test-data name and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on «Doing», then click «Delete» | The dialog «Delete the bucket» opens |
| 2 | Click «Do it!» | The message «The bucket has been deleted successfully.» is shown; «Doing» is no longer on the board; «To-Do» and «Done» remain |

---

### TC-KAN-005 Tasks of a deleted bucket move to the default bucket in order
**Priority:** High · **Area:** Kanban buckets · **Source:** AC6 + atlas kanban-board.md
**Preconditions:** Logged in. Create a project with a test-data name, open its Kanban tab, add task A to «Doing», then add task B to «Doing» (test-data names). B is shown above A.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on «Doing», then click «Delete» | The dialog «Delete the bucket» opens |
| 2 | Click «Do it!» | «Doing» is gone |
| 3 | Look at the bucket «To-Do» | Tasks A and B are in «To-Do», B above A |

---

### TC-KAN-006 Deleting the only remaining bucket
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC7 + atlas kanban-board.md (mismatch row 3)
**Preconditions:** Logged in. Create a project with a test-data name and open its Kanban tab. Delete «Doing» and «Done» so only «To-Do» is left.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on «To-Do», then click «Delete» | An error message is shown and «To-Do» stays on the board (per ticket, currently fails: the app shows no dialog and no message; «To-Do» stays, mismatch row 3) |

---

### TC-KAN-007 Collapsed bucket stays folded after reload
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC8 + atlas kanban-board.md
**Preconditions:** Logged in. Create a project with a test-data name, open its Kanban tab and add one task to «To-Do» (test-data name).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on «To-Do», then click «Collapse this bucket» | «To-Do» is folded: only its title is shown |
| 2 | Reload the page | «To-Do» is still folded and its task is not shown |

---

### TC-KAN-008 Clicking a folded bucket opens it
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC9 + atlas kanban-board.md
**Preconditions:** Logged in. Create a project with a test-data name, open its Kanban tab, add one task to «To-Do» (test-data name) and collapse «To-Do» with «Collapse this bucket».

| # | Step | Expected |
|---|---|---|
| 1 | Click the folded bucket «To-Do» | «To-Do» opens again and its task is shown |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: text ends "This will delete all tasks in it." | «Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket.» The tasks are kept (AC6 matches) | mismatch | Should the ticket text be changed? AC2 contradicts AC6 and the user story (no tasks lost). |
| 2 | AC3: buttons "Cancel" and "Delete" | «Cancel» and «Do it!» | mismatch | Should the confirm button be renamed «Delete»? |
| 3 | AC7: deleting the only bucket shows an error message | Choosing «Delete» on the last bucket does nothing: no dialog, no message, no request; the bucket stays | mismatch: message not shown | Which error text is expected? |
| 4 | Open question: List view task lands in first bucket or «Default bucket»? | With «Doing» marked «Default bucket», a task added in the List view landed in «Doing», not in the first bucket «To-Do» | missing in ticket | Is landing in the marked «Default bucket» the intended answer? Needs a team answer (`/reconqa:kb answer`). |

## Also seen
- A bucket with tasks and no limit shows the add button as «Add another task».

## Not checked, and why
- Open question (List view task placement): what the app does was checked once (row 4); the intended rule needs a person (the team) to decide, and no answer file or knowledge-base decision exists.
- Delete menu entries «Limit», «Done bucket», «Default bucket»: not part of this ticket; deleting the bucket marked «Default bucket» not tried.
- «Delete» with a tasks-bearing bucket other than the default when the default was changed: not tried.
- Dialog close button (X) and Esc key: not tried.

## Test data
Created: projects (2), tasks (3) with test-data names. Deleted: all five (tasks via their task page, projects via the delete dialog; the projects are in the trash for 30 days). Left: none. The saved login was used; no account was created.
