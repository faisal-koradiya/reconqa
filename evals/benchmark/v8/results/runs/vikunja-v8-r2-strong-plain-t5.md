<!-- file: cases.md -->
# Manual test cases: Kanban board, adding tasks to a bucket and reaching a limit

Source ticket: tickets/vikunja-kanban-buckets-followup-4.md
App checked: http://127.0.0.1:3456 (Vikunja test copy), user "labuser", 2026-12-19.
All expected results below were observed in the app. Test data names start with "qa-".

## Common setup (referred to by the cases)

**S1 – Project:** create a project named `qa-board`. It gets the views List, Gantt, Table, Kanban and, in Kanban, the buckets "To-Do" (default bucket), "Doing", "Done" (Done bucket), all with "Limit: Not set".
**S2 – Limit of 2:** Kanban view → hover the "To-Do" header → click "Bucket options" → click "Limit: Not set" → type `2` in the number field → press Enter. Header then shows "0/2" and the option reads "Limit: 2". (Close the options menu by clicking "Bucket options" again, otherwise it covers the "Add a task" button.)

## Cases

### TC-01 (AC 1) Add-a-task field and placeholder
Preconditions: S1.
1. Open Kanban view. In "To-Do" click "Add a task".
Expected: a text field appears in the bucket with the placeholder `Enter the new task title…`.
2. Press Enter with the field empty.
Expected: the text `Please specify a title.` is shown under the field; no task is created.

### TC-02 (AC 2) Order of tasks added in a bucket
Preconditions: S1.
1. Kanban → "To-Do" → "Add a task" → type `qa-first` → Enter.
2. In the same field type `qa-second` → Enter.
Expected (observed): each task is created with a number (`#1`, `#2`); the field stays open under the tasks. **The newest task `qa-second` (#2) is shown ABOVE `qa-first` (#1)**, also after reloading the page. (See discrepancy D1.)
Pass criterion for the ticket as written: `qa-second` below `qa-first` – the app fails this.

### TC-03 (AC 3) Bucket with limit 2 reaches its limit
Preconditions: S1, S2.
1. Add `qa-first` → header shows `1/2`.
2. Add `qa-second`.
Expected: header shows `2/2` and a badge `Limit reached`. The button below the tasks now reads `Add another task` and is disabled.
Also: with no tasks the add button reads `Add a task`, once a task exists it reads `Add another task` (ticket says only "Add a task").

### TC-04 (AC 4) Full bucket after reload
Preconditions: S1, S2, and tasks `qa-first`, `qa-second` created in "To-Do" (TC-03 steps).
1. Reload the Kanban page (F5).
Expected: "To-Do" still shows `2/2`, `Limit reached`, both tasks, and the disabled `Add another task` button.

### TC-05 (AC 5) List-view task is in the same bucket after reload
Preconditions: S1 (To-Do is default bucket).
1. Open List view. In the `Add a task…` field type `qa-list-a`, press Enter.
2. Open Kanban view, reload.
Expected: `qa-list-a` appears in "To-Do" (the default bucket) with a number (#1).

### TC-06 (AC 6) List-view task position in the bucket
Preconditions: S1; in Kanban "To-Do" add `qa-first` and `qa-second`.
1. List view → `Add a task…` → `qa-list-a` → Enter.
2. Kanban view, reload.
Expected: order in "To-Do" from top: `qa-list-a` (#3), `qa-second` (#2), `qa-first` (#1) – matches ticket (top). Note that bucket-added tasks also go on top (D1).

### TC-07 (AC 7) Default bucket other than the first
Preconditions: S1.
1. Kanban → "Doing" → "Bucket options" → "Default bucket".
2. List view → add `qa-list-c`.
3. Kanban view, reload.
Expected: `qa-list-c` is in "Doing"; "To-Do" is empty (shows only `Add a task`).

### TC-08 (AC 8) Done in List view moves task to Done bucket
Preconditions: S1; List view task `qa-list-b` created.
1. List view → tick the checkbox "Mark 'qa-list-b' as done".
2. Kanban view, reload.
Expected: `qa-list-b` is in the "Done" bucket (marked as Done bucket in S1); the Done bucket column has count 1.

### TC-09 (AC 9) Numbers kept when a bucket is deleted
Preconditions: S1; in Kanban click "Create a bucket", type `qa-bucket`, Enter; in qa-bucket add `qa-del-1` (#1) and `qa-del-2` (#2) (numbers depend on existing tasks in the project; note them).
1. "Bucket options" of `qa-bucket` → "Delete".
Expected: dialog "Delete the bucket" with text `Are you sure you want to delete this bucket?` / `This will not delete any tasks but move them into the default bucket.` and buttons `Cancel`, `Do it!`.
2. Click `Do it!`, then reload.
Expected: bucket is gone; both tasks are in the default bucket with their original numbers unchanged.

### TC-10 (extra, relates to AC 3/5) Limit vs List view
Preconditions: S1, S2, `qa-first` and `qa-second` in "To-Do" (full).
1. List view → add `qa-list-a`.
2. Kanban view.
Expected (observed): the task is added to the full bucket anyway; header shows `3/2` with `Limit reached`. The limit is not enforced for the List view.

### TC-11 (extra, AC 3 error path) Negative limit
Preconditions: S1.
1. "To-Do" → "Bucket options" → "Limit: Not set" → type `-1` → Enter.
Expected: no error text appeared; option still reads `Limit: Not set` (value was not saved).

## Disagreements between ticket and app

| # | AC | Ticket says | App does |
|---|----|-------------|----------|
| D1 | 2 | A task added in a bucket appears at the bottom, below earlier tasks | It appears at the TOP, above earlier tasks (qa-second above qa-first, qa-del-2 above qa-del-1; same after reload). The "Add a task" field/button stays below the list. |
| D2 | 1, 3 | Button is called "Add a task" | Only when the bucket is empty. Once it holds a task it is `Add another task` (this is also the disabled button at the limit). |
| D3 | 3 (implied by 4/5) | A full bucket cannot take more tasks | Only the board button is disabled. A task added in List view still goes into the full bucket: header `3/2`, `Limit reached`. |

AC 4, 5, 6, 7, 8, 9 matched the app. AC 1 and the `2/2` / `Limit reached` texts of AC 3 matched.

## Not checked

- Dragging a task between buckets or into a full bucket (drag-and-drop not exercised).
- The message shown when a drag exceeds the limit – not triggered.
- Limit values other than 2, -1 and 0 (decimals, very large numbers).
- Adding via the List view when the default bucket is the Done bucket; other kanban views in the same project.
- Behaviour for users with read-only access.

## Test data cleanup

Created: project `qa-board` (views, buckets `qa-bucket`, tasks qa-first, qa-second, qa-list-a, qa-list-b, qa-list-c, qa-del-1, qa-del-2). I deleted the project; the API returned 200 and the tasks then returned 404. Nothing left to remove. The project's trash/archive listing shows only "Inbox" (not mine, untouched).
