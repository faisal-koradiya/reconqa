<!-- file: cases.md -->
# Manual test cases: Kanban board – deleting and collapsing buckets

Ticket: tickets/vikunja-kanban-buckets-followup-1.md
App: http://127.0.0.1:3456 (logged in as labuser). Expected results below are text seen in the app.

## Common precondition data (create in each case as needed)
- Project `qa-board` (new projects get a Kanban view with buckets "To-Do" (default bucket), "Doing", "Done" (done bucket)).
- Bucket `qa-extra` created with "Create a bucket" in the Kanban view.
- Tasks `qa-old` (created first) and `qa-new` (created second), both placed in `qa-extra`.
- Open the Kanban view of `qa-board`, bucket menu = "Bucket options" button in the bucket header. Menu entries seen: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete".

## TC-01 Delete dialog title and text (AC1, AC2)
Pre: `qa-board` with `qa-extra` holding `qa-old`, `qa-new`.
1. Kanban view → "Bucket options" on `qa-extra` → "Delete".
Expected: dialog titled "Delete the bucket" opens. Text: "Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket."

## TC-02 Delete dialog buttons (AC3)
Pre: as TC-01.
1. Open the Delete dialog on `qa-extra`.
Expected: buttons "Cancel" and "Do it!" (plus a "Close dialog" X button).

## TC-03 Cancel keeps bucket and tasks (AC4)
Pre: as TC-01.
1. Open Delete dialog on `qa-extra` → "Cancel".
Expected: dialog closes; `qa-extra` still on the board with `qa-new` above `qa-old`.

## TC-04 Confirm delete (AC5)
Pre: as TC-01.
1. Delete dialog on `qa-extra` → "Do it!".
Expected: toast with heading "Success" and message "The bucket has been deleted successfully."; `qa-extra` no longer on board.

## TC-05 Tasks move to default bucket, order kept (AC6)
Pre: as TC-01; default bucket is "To-Do".
1. Delete `qa-extra` as in TC-04.
Expected: "To-Do" shows `qa-new` (#2) above `qa-old` (#1). Doing/Done stay empty.
Variant: mark another bucket (e.g. `qa-second`) as "Default bucket" first; tasks should go to that bucket (not checked, see Not checked).

## TC-06 Last bucket cannot be deleted (AC7)
Pre: `qa-board` where only one bucket remains (delete the others; buckets "Doing"/"Done" delete without error).
1. Open "Bucket options" on the remaining bucket.
Expected (observed): "Delete" is rendered greyed out (is-disabled); clicking it opens no dialog and shows no message. The bucket stays. (API DELETE returns 412 "You cannot remove the last bucket on this project view.")

## TC-07 Collapse and persistence (AC8)
Pre: as TC-01.
1. "Bucket options" on `qa-extra` → "Collapse this bucket".
2. Reload the page.
Expected: bucket shows only its title `qa-extra`, tasks hidden; after reload still collapsed.

## TC-08 Expand by click (AC9)
Pre: as TC-07 (bucket collapsed).
1. Click the folded `qa-extra`.
Expected: bucket opens, shows `qa-new`, `qa-old` and "Add another task".

## TC-09 List view new task goes to the default bucket (open question)
Pre: `qa-board`; create bucket `qa-second`, mark it "Default bucket" in its menu.
1. List view → "Add a task…" → type `qa-list-task` → Enter.
2. Open Kanban view.
Expected (observed): `qa-list-task` is in `qa-second` (the Default bucket), not in the first bucket "To-Do".

## Disagreements between ticket and app
| AC | Ticket says | App does |
|----|-------------|----------|
| 2 | "...This will delete all tasks in it." | "Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket." (opposite meaning; also contradicts the ticket's own user story/AC6) |
| 3 | Buttons "Cancel" and "Delete" | "Cancel" and "Do it!" |
| 5 | Message "The bucket has been deleted successfully." | Text matches; toast also has heading "Success" (minor) |
| 7 | Attempt shows an error message | No error message in UI: "Delete" is greyed out and click does nothing visible. Error text exists only in the API response (412). |
| 6 | Tasks go to "the default bucket" | Matches (To-Do, order kept). Only checked with the original default bucket. |
| Open question | First bucket vs "Default bucket" | App uses the bucket marked "Default bucket" |

AC1, AC4, AC8, AC9 agree with the app.

## Not checked
- AC6 with a non-first default bucket: after deleting a bucket, where tasks land when the default is not the first bucket (not run).
- Deleting the "Done bucket" / "Default bucket" via the UI dialog (deleted Doing/Done by API for setup; no UI check).
- Tooltip/hover text on the disabled Delete: hover showed none.
- Collapse state for another user/browser (whether stored server-side or locally) not determined.
- Permissions (read-only member) not checked: only one user available.

## Cleanup
Project `qa-board` (with all its buckets and tasks `qa-old`, `qa-new`, `qa-list-task`) was deleted; verified the project list shows only "Inbox" and no tasks remain. Nothing left to remove.
