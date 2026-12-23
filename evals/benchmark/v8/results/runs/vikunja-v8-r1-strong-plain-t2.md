<!-- file: cases.md -->
# Manual test cases: Kanban bucket delete / collapse

Source: tickets/vikunja-kanban-buckets-followup-1.md. App: http://127.0.0.1:3456 (logged in as labuser).
All expected results below were observed in the real app. Button labels are shown as in the DOM; the app displays them in capitals (CSS), e.g. "Cancel" appears as CANCEL.

## Common setup (referred to as SETUP-A)
1. Create project `qa-board` (it gets List, Gantt, Table, Kanban views; Kanban has buckets "To-Do", "Doing", "Done").
2. Open the Kanban view. Click "Create a bucket" and add a bucket `qa-extra`.
3. Create tasks `qa-old` then `qa-new` (they land in "To-Do"). Move both into `qa-extra` (drag them). `qa-new` is shown above `qa-old`.

---

## TC-01 Delete dialog content (AC 1, 2, 3)
Preconditions: SETUP-A.
Steps: In bucket `qa-extra` click "Bucket options", then "Delete".
Expected: A dialog opens with title "Delete the bucket", text "Are you sure you want to delete this bucket?" followed by "This will not delete any tasks but move them into the default bucket." Buttons: "Cancel" and "Do it!" (plus an unlabeled close icon button).
Note: differs from the ticket (see Discrepancies D1–D3).

## TC-02 Cancel keeps bucket and tasks (AC 4)
Preconditions: SETUP-A.
Steps: "Bucket options" on `qa-extra` > "Delete" > "Cancel".
Expected: Dialog closes; `qa-extra` still exists with `qa-new` above `qa-old`; no success message.

## TC-03 Confirm delete (AC 5)
Preconditions: SETUP-A.
Steps: "Bucket options" on `qa-extra` > "Delete" > "Do it!".
Expected: Success toast "The bucket has been deleted successfully." and `qa-extra` is gone from the board.

## TC-04 Tasks move to default bucket, order kept (AC 6)
Preconditions: SETUP-A; "To-Do" is the default bucket (initial state).
Steps: Delete `qa-extra` as in TC-03.
Expected: "To-Do" now contains `#2 qa-new` above `#1 qa-old`. Tasks are not deleted.
Variant (not run): default bucket changed to another bucket first.

## TC-05 Delete is unavailable for the only remaining bucket (AC 7)
Preconditions: Project `qa-board` whose Kanban view has just one bucket (delete "Doing", "Done" and extra buckets; the last one remaining is "To-Do").
Steps: Open "Bucket options" of the only bucket; look at "Delete"; click it.
Expected: "Delete" is rendered disabled (class `is-disabled`); clicking does nothing: no dialog, no toast, no error message, bucket stays.
API check: `DELETE /api/v1/projects/{id}/views/{view}/buckets/{bucket}` on the last bucket returns HTTP 412, `{"code":10003,"message":"You cannot remove the last bucket on this project view."}`.

## TC-06 Collapse a bucket and persistence (AC 8)
Preconditions: Project `qa-board` with a Kanban bucket "To-Do" holding `qa-new`, `qa-old`.
Steps: "Bucket options" > "Collapse this bucket". Observe. Reload the page (F5).
Expected: Bucket becomes a narrow folded column showing only "To-Do" (tasks hidden). After reload it is still folded. (State is stored in browser localStorage key `collapsedBuckets`, e.g. {"2":{"4":true}}, so it is per browser, not per account.)

## TC-07 Click a folded bucket to expand (AC 9)
Preconditions: As TC-06, bucket folded.
Steps: Click the folded bucket.
Expected: Bucket opens again showing `#2 qa-new`, `#1 qa-old` and "Add another task"; localStorage entry cleared ({"2":{}}).

## TC-08 Bucket menu entries (supporting)
Preconditions: Project with 2+ buckets.
Steps: Open "Bucket options".
Expected entries: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete".

## TC-09 Open question: new task goes to the marked default bucket
Preconditions: Project `qa-board` with buckets "To-Do" (first) and `qa-b2`; mark `qa-b2` via "Bucket options" > "Default bucket".
Steps: Create task `qa-list-task` in the project. Open Kanban.
Observed: task is in `qa-b2` (the marked default), not in the first bucket "To-Do". (Observed by creating the task through the API; the List view's input was not used.)

---

## Discrepancies: ticket vs app
- D1 (AC 2): Ticket says second sentence is "This will delete all tasks in it." App says "This will not delete any tasks but move them into the default bucket." (opposite meaning; contradicts the user story and AC 6).
- D2 (AC 3): Ticket button "Delete"; app button is "Do it!" ("Cancel" matches).
- D3 (AC 5/1): Title "Delete the bucket", first sentence and the success message "The bucket has been deleted successfully." match.
- D4 (AC 7): Ticket says trying to delete the last bucket shows an error message. In the UI "Delete" is disabled and nothing is shown on click. The error text exists only from the API: "You cannot remove the last bucket on this project view."
- D5 (AC 8): Folded state persists after reload, but only via browser localStorage (not server side).
- AC 4, 6, 9 agree with the app. Open question answered: marked "Default bucket" (see TC-09).

## Not checked
- Tooltip on the disabled "Delete" (hover showed no popper in DOM; unclear if one exists).
- AC 7 error toast in the UI: not reachable, since the button is disabled.
- AC 6 when the deleted bucket's tasks go to a default bucket other than the first; deleting the default/"Done" bucket itself (the "Done" bucket was deleted through the API only, with no UI check).
- Task order for larger numbers of tasks or tasks with different creation times (only two tasks tested).
- Add task from the List view UI itself (open question tested via API).
- Collapse state across different browsers/users; unlabeled close button in the dialog.
- Bucket deletion with insufficient permissions (read-only user).

## Test data cleanup
Created project `qa-board` (with buckets qa-extra, qa-b2 and tasks qa-old, qa-new, qa-list-task). Deleted the whole project at the end (confirmed: GET returns 404, project list shows only "Inbox"). Nothing left. Leftover: browser localStorage key `collapsedBuckets` ({"2":{}}), harmless and not removable via the app.
