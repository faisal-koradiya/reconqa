<!-- file: cases.md -->
# Test cases: Kanban board – adding tasks to a bucket and reaching a limit

Ticket: tickets/vikunja-kanban-buckets-followup-4.md
App: http://127.0.0.1:3456 (test copy, logged in as labuser). Every label below was copied from the screen.

## Common setup (referred to as "Fresh project")
1. Create a project named `qa-board` (Projects → new project). It gets four views: List, Gantt, Table, Kanban.
2. Open the Kanban view. It has three buckets: **To-Do** (default bucket), **Doing**, **Done** (done bucket). Each shows an "Add a task" button. After a bucket holds a task, the button reads "Add another task".

Bucket menu ("Bucket options" button in the header) items: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete".

---

## TC-01 Add-task field placeholder (AC 1)
Preconditions: Fresh project.
Steps:
1. In Kanban view click "Add a task" in the To-Do bucket.
Expected: A text field appears with the placeholder `Enter the new task title…` (one character "…").

## TC-02 Order of tasks added in a bucket (AC 2)
Preconditions: Fresh project.
Steps:
1. In To-Do click "Add a task", type `qa-first`, press Enter.
2. In the same field type `qa-second`, press Enter.
3. Reload the page.
Expected: The field stays open after each Enter. Tasks get numbers #1 and #2. Record the order. (Observed in the app: `qa-second` (#2) is ABOVE `qa-first` (#1), before and after reload; see Discrepancy D1. The ticket expects the newer one at the bottom.)

## TC-03 Limit reached in a bucket (AC 3)
Preconditions: Fresh project.
Steps:
1. Open "Bucket options" of Doing → click "Limit: Not set" → a number field and "Save" button appear → enter `2` → press Enter or click "Save".
2. Reload. Header of Doing shows `0/2`.
3. Click "Add a task" in Doing, add `qa-d1`, then `qa-d2`.
Expected: Header shows `2/2` and the text `Limit reached`. The button "Add another task" in Doing is disabled (greyed, not clickable). Other buckets' buttons are still enabled.

## TC-04 Full state survives reload (AC 4)
Preconditions: Fresh project; Doing has limit 2 and holds `qa-d1`, `qa-d2` (as TC-03).
Steps:
1. Reload the Kanban page.
Expected: Doing still shows `2/2`, `Limit reached`, and the "Add another task" button is disabled.

## TC-05 List-view task is in the same bucket after reload (AC 5)
Preconditions: Fresh project (default bucket = To-Do).
Steps:
1. Open the List view. In the field "Add a task…" type `qa-list1`, press Enter.
2. Open Kanban view, reload.
Expected: `qa-list1` is in the To-Do bucket (the default bucket), and in no other.

## TC-06 List-view task position in the bucket (AC 6)
Preconditions: Fresh project with `qa-first` and `qa-second` created in To-Do (TC-02 steps).
Steps:
1. In List view add `qa-list1`.
2. Open Kanban, reload.
Expected (observed): `qa-list1` (#3) is at the top of To-Do, above `qa-second` and `qa-first`.

## TC-07 Other default bucket gets the List-view tasks (AC 7)
Preconditions: Fresh project.
Steps:
1. Kanban → Doing "Bucket options" → "Default bucket".
2. List view: add `qa-list2`.
3. Kanban, reload.
Expected (observed): `qa-list2` is in Doing; To-Do receives nothing.

## TC-08 Limit is not enforced for List-view adds (extra, related to AC 3/7)
Preconditions: Fresh project; Doing has limit 2, holds `qa-d1`, `qa-d2`, and Doing is the default bucket (TC-03 + TC-07 step 1).
Steps:
1. List view: add `qa-list2`. Kanban, reload.
Expected (observed): `qa-list2` goes into Doing; header shows `3/2` and `Limit reached`. Confirm with product whether this is intended.

## TC-09 Tick task done in List view (AC 8)
Preconditions: Fresh project; task `qa-list1` created in List view (stays in To-Do).
Steps:
1. In List view tick the checkbox "Mark 'qa-list1' as done".
2. Kanban, reload.
Expected (observed): `qa-list1` is in the "Done" bucket (the done bucket), shown with a "Done" badge next to its number (#).

## TC-10 Numbers kept after bucket deletion (AC 9)
Preconditions: Fresh project. Doing is default bucket (TC-07 step 1) so the move target is known.
Steps:
1. Kanban → "Create a bucket" → name `qa-tmp` → Enter.
2. In `qa-tmp` add `qa-t1`, `qa-t2` (numbers noted, e.g. #7, #8).
3. `qa-tmp` "Bucket options" → "Delete". Dialog "Delete the bucket": "Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket." Click "Do it!".
4. Reload.
Expected (observed): bucket is gone; `qa-t1`, `qa-t2` are in the default bucket with the same numbers (#7, #8). (If the default bucket has a limit, the counter may exceed it, e.g. `5/2`.)

## TC-11 Negative limit (error path)
Preconditions: Fresh project.
Steps:
1. To-Do "Bucket options" → "Limit: Not set" → enter `-1` → Enter.
Expected (observed): No error message seen; menu stays open; the limit remains "Limit: Not set". (No message could be captured, see Not checked.)

---

## Discrepancies: ticket vs. real app

| # | AC | Ticket says | App does |
|---|----|-------------|----------|
| D1 | 2 | Task added via "Add a task" appears at the bottom, below earlier ones | It appears at the TOP of the bucket: `qa-second` (#2) above `qa-first` (#1), also after reload. |
| D2 | 3 | Add button "can no longer be used" (wording of ticket implies the button is called "Add a task") | Works (disabled), but after the first task the button's label is "Add another task", not "Add a task". Header shows `2/2` and `Limit reached` – these match. |
| D3 | 3 / 7 | Limit means the bucket is full and no more tasks go in | Tasks added from the List view ignore the limit: Doing showed `3/2`, later `5/2` after a bucket deletion moved tasks in. |
| D4 | 6 | List-view tasks land at the top, "above older tasks" | Matches (top). But it means board and List add behave the same, which contradicts AC 2 (D1). |
| D5 | 1 | Field opens after "Add a task" | Matches. Extra: the field stays open for the next task after Enter. |
| D6 | 4, 5, 7, 8, 9 | – | Matched the ticket. AC 8 note: the "Done" bucket was the view's done bucket from the start; I did not re-assign it. |

(Only AC 2 is a real mismatch of the stated behaviour; D2/D3 are wording/gaps worth confirming. D4–D6 are confirmations.)

## Not checked
- Limit of exactly `0`, very large numbers, and non-numeric input: not tried.
- Error/toast message for the negative limit (-1): no message visible at the time I looked; it may have been a short-lived toast I missed.
- AC 8 with a different bucket explicitly set via "Done bucket" in the menu: not tried (the default Done bucket was used).
- AC 7 using a bucket other than the second: not tried.
- Other views (Table, Gantt), other users, permissions, and keyboard-only use: out of scope, not checked.
- Pressing Escape / clicking away in the add-task field: not checked.

## Test data cleanup
Created: project `qa-board` (views, buckets To-Do/Doing/Done/qa-tmp, tasks qa-first, qa-second, qa-d1, qa-d2, qa-list1, qa-list2, qa-t1, qa-t2). Deleted the project, then removed it from Trash with "Delete forever". Trash shows "There are no projects in the trash." and "There are no tasks in the trash." Nothing left over. Existing project "Inbox" was not touched.
