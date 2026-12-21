<!-- file: qa/cases/vikunja-kanban-buckets-followup-1.md -->
# Test cases: Kanban deleting and collapsing buckets

Ticket: tickets/vikunja-kanban-buckets-followup-1.md · Atlas: project-kanban-board.md · Checked live: 2026-12-19

Header notes: Test data names come from the project's test-data list; a "new project" has the buckets «To-Do», «Doing», «Done» and its default bucket is «To-Do». Menu entries are quoted as written.

## Checked in the app
- AC1: Doing → «Bucket options» → «Delete» → dialog titled «Delete the bucket» opened → matches.
- AC2: dialog text read: «Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket.» → mismatch (second sentence differs).
- AC3: buttons seen: «Cancel» and «Do it!» → mismatch (no «Delete» button in the dialog).
- AC4: clicked «Cancel» → dialog closed, «Doing» and its two tasks still on the board → match.
- AC5: clicked «Do it!» → message «The bucket has been deleted successfully.» shown, «Doing» gone → match.
- AC6: tasks #1 (older) and #2 (newer) moved from «Doing» to «To-Do»; #2 listed above #1 → match.
- AC7: with only «To-Do» left, clicked «Delete» in its options menu twice → no dialog, no error message, bucket stays → mismatch.
- AC8: «Collapse this bucket» on «Doing» → folded; after reloading the page still folded → match.
- AC9: clicked the folded «Doing» → opened again with its tasks → match.

### TC-KANBAN-001 Delete dialog shows its title and the buttons
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC1, AC2, AC3 + atlas project-kanban-board.md (mismatch rows 1, 2)
**Preconditions:** Log in, create a project with a test-data name and open its Kanban tab (buckets «To-Do», «Doing», «Done»).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of the «Doing» bucket | The menu lists «Limit: Not set», «Done bucket», «Default bucket», «Collapse this bucket» and «Delete» |
| 2 | Click «Delete» | A dialog titled «Delete the bucket» opens |
| 3 | Read the dialog text | The text asks «Are you sure you want to delete this bucket?» followed by a sentence saying the tasks are deleted (per ticket, currently fails: the app shows «This will not delete any tasks but move them into the default bucket.», mismatch row 1) |
| 4 | Look at the dialog buttons | The buttons «Cancel» and «Delete» are shown (per ticket, currently fails: the app shows «Cancel» and «Do it!», mismatch row 2) |

---

### TC-KANBAN-002 Cancel keeps the bucket and its tasks
**Priority:** High · **Area:** Kanban buckets · **Source:** AC4 + atlas project-kanban-board.md
**Preconditions:** Log in, create a project with a test-data name, open its Kanban tab and add two tasks (test-data names) to the «Doing» bucket.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «Doing», then «Delete» | The dialog «Delete the bucket» opens |
| 2 | Click «Cancel» | The dialog closes |
| 3 | Look at the board | The «Doing» bucket is still there with both tasks |

---

### TC-KANBAN-003 Confirming the delete removes the bucket and shows the message
**Priority:** High · **Area:** Kanban buckets · **Source:** AC5 + atlas project-kanban-board.md
**Preconditions:** Log in, create a project with a test-data name and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «Doing», then «Delete» | The dialog «Delete the bucket» opens |
| 2 | Click «Do it!» | The message «The bucket has been deleted successfully.» is shown |
| 3 | Look at the board | The «Doing» bucket is gone; «To-Do» and «Done» remain |

---

### TC-KANBAN-004 Tasks of a deleted bucket move to the default bucket in order
**Priority:** High · **Area:** Kanban buckets · **Source:** AC6 + atlas project-kanban-board.md
**Preconditions:** Log in, create a project with a test-data name, open its Kanban tab, add a first task and then a second task (test-data names) to «Doing». The second task is listed above the first.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «Doing», then «Delete», then «Do it!» | The «Doing» bucket is gone |
| 2 | Look at the «To-Do» bucket | Both tasks are listed in «To-Do», the second task above the first task |

---

### TC-KANBAN-005 The last remaining bucket cannot be deleted
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC7 + atlas project-kanban-board.md (mismatch row 3)
**Preconditions:** Log in, create a project with a test-data name, open its Kanban tab and delete «Doing» and «Done» with «Do it!», so only «To-Do» is left.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «To-Do», then «Delete» | An error message is shown (per ticket, currently fails: the app shows no dialog and no message, mismatch row 3) |
| 2 | Look at the board | The «To-Do» bucket is still there |

---

### TC-KANBAN-006 A collapsed bucket stays folded after reload
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC8 + atlas project-kanban-board.md
**Preconditions:** Log in, create a project with a test-data name and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «Doing», then «Collapse this bucket» | The «Doing» bucket is folded and only its title shows |
| 2 | Reload the page | The «Doing» bucket is still folded |

---

### TC-KANBAN-007 Clicking a folded bucket opens it again
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC9 + atlas project-kanban-board.md
**Preconditions:** Log in, create a project with a test-data name, open its Kanban tab, add a task (test-data name) to «Doing» and fold «Doing» with «Collapse this bucket».

| # | Step | Expected |
|---|---|---|
| 1 | Click the folded «Doing» bucket | The bucket opens and its task is shown again |
| 2 | Reload the page | The «Doing» bucket is still open |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: "This will delete all tasks in it." | Dialog text «Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket.» | mismatch | Ticket text contradicts AC6 (tasks are kept); is the ticket sentence a typo? |
| 2 | AC3: buttons "Cancel" and "Delete" | «Cancel» and «Do it!» | mismatch | Should the confirm button be renamed «Delete»? |
| 3 | AC7: deleting the only bucket shows an error message | «Delete» in the last bucket's menu does nothing: no dialog, no message | mismatch | What error text is expected? |
| 4 | Open question: List-view task lands in first bucket or the one marked «Default bucket»? | Not checked in the List view; tasks of a deleted bucket landed in «To-Do» (the new project's default) | open (a person needed: product decision on intent) | Which bucket should a List-view task land in? |

## Not checked, and why
- Open question (List view placement, row 4): open, a person needed: the team must decide which bucket is intended.
- «Done bucket», «Default bucket» menu entries, limit, drag and drop: outside the ticket.
- Escape/close icon of the delete dialog: not tried.

## Test data
- Created: project reconqa-4ea7ac4a, tasks reconqa-fc985f97 and reconqa-8cb02c46.
- Deleted: all three (tasks went to the trash with the project; the trash is not emptied).
