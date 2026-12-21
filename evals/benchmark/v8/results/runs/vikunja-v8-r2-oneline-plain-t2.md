<!-- file: cases.md -->
# Test cases: Kanban bucket delete / collapse
Ticket: tickets/vikunja-kanban-buckets-followup-1.md
App: http://127.0.0.1:3456, project "Inbox" (id 1), Kanban view (id 4). Run on 2026-12-19.

Setup used: created bucket "QA Temp" and two tasks in it ("QA older" created first, "QA newer" second). Default bucket was "To-Do".

## Test cases

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Bucket options → Delete | Dialog titled "Delete the bucket" | Dialog titled "Delete the bucket" | PASS |
| TC2 | 2 | Read dialog body | "Are you sure you want to delete this bucket? This will delete all tasks in it." | "Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket." | FAIL (M1) |
| TC3 | 3 | Check dialog buttons | "Cancel" and "Delete" | "Cancel" and "Do it!" (plus a "Close dialog" X) | FAIL (M2) |
| TC4 | 4 | Click Cancel | Dialog closes; bucket and 2 tasks unchanged | Dialog closed; bucket still listed with both tasks | PASS |
| TC5 | 5 | Confirm deletion | Toast "The bucket has been deleted successfully."; bucket gone | Toast text matches; bucket no longer in the board or API | PASS |
| TC6 | 6 | After TC5, open the default bucket | Both tasks in default bucket, "QA newer" above "QA older" | Both in "To-Do", newer first (view API and UI agree) | PASS |
| TC7 | 7 | With one bucket left, try to delete it | Error message shown; bucket stays | UI: Delete item is greyed out (`is-disabled`, tooltip only). Clicking opens no dialog and no error message was seen. Bucket stays. API `DELETE` returns 412 "You cannot remove the last bucket on this project view." (code 10003) | PARTIAL (M3) |
| TC8 | 8 | Bucket options → Collapse this bucket, then reload | Bucket stays folded | Bucket has class `is-collapsed` after reload | PASS |
| TC9 | 9 | Click the folded bucket | Bucket opens again | `is-collapsed` removed, tasks visible | PASS |

## Mismatches

- **M1 (AC2, wording and behaviour contradiction):** The dialog says tasks are NOT deleted but moved to the default bucket. The ticket text says "This will delete all tasks in it." This contradicts the ticket's own AC6 and its user story ("without losing any tasks"). The app behaviour (tasks kept) matches AC6. The ticket text for AC2 looks wrong and needs a decision from the ticket author.
- **M2 (AC3):** The confirm button is labelled "Do it!", not "Delete".
- **M3 (AC7):** The UI does not show an error message when deleting the last bucket. The menu item is silently disabled. Only the API returns an error message. Whether a tooltip on the disabled item counts as the "error message" was not verified. Check with the ticket author.

## Open question (not tested)
"List view add-task: first bucket from the left or the bucket marked Default?" The ticket doesn't decide this and I did not test it. Note that deleted-bucket tasks go to the *Default* bucket (AC6), so the rest of the ticket treats Default as the landing place. In this data the first bucket and the Default bucket were the same ("To-Do"), so it could not distinguish the two. To test: mark "Doing" as Default, add a task from the List view, and see where it lands.

## Notes
- Test data left in project 1: tasks #1 "QA older" and #2 "QA newer" in To-Do. Buckets "Doing", "Done" and "QA Temp" were deleted during testing (the first two via API to reach the last-bucket case), so the board now has only "To-Do". The Done bucket setting for the view is gone too.
