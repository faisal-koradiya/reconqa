<!-- file: cases.md -->
# Test cases: Kanban bucket delete / collapse
Ticket: tickets/vikunja-kanban-buckets-followup-1.md. App: http://127.0.0.1:3456 (Vikunja, user `labuser`).
Setup: project "QA buckets" (id 2), Kanban view id 8, buckets To-Do / Doing / Done. Tasks: "Todo A" in To-Do; "Old doing" (#1) then "New doing" (#2) in Doing. Tasks were created and moved through the API; the rest was done in the UI unless noted.

## Test cases and results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Doing → Bucket options → Delete | Dialog titled "Delete the bucket" | Title is "Delete the bucket" | PASS |
| TC2 | 2 | Read dialog text | "Are you sure you want to delete this bucket?" then "This will delete all tasks in it." | "Are you sure you want to delete this bucket?" then "This will not delete any tasks but move them into the default bucket." | **FAIL** (M1) |
| TC3 | 3 | Read dialog buttons | "Cancel" and "Delete" | "CANCEL" and "DO IT!" | **FAIL** (M2) |
| TC4 | 4 | Click Cancel | Dialog closes; bucket and tasks unchanged | Dialog closed; all 3 buckets and 3 tasks unchanged | PASS |
| TC5 | 5 | Confirm deletion | Toast "The bucket has been deleted successfully."; bucket gone | Toast text matches; Doing bucket removed | PASS |
| TC6 | 6 | After TC5, check the default bucket (To-Do), then reload | Doing's tasks are in the default bucket, newer above older | To-Do shows Todo A, New doing (#2), Old doing (#1), also after reload | PASS (see M1: contradicts the ticket's "delete all tasks" wording) |
| TC7a | 7 | Delete Done via API, leaving To-Do as the only bucket; then in the UI open To-Do → Delete | Error message shown; bucket stays | **No dialog, no toast, no error in the UI** (checked twice, including after a fresh reload). Bucket stays. | **FAIL** (M3) |
| TC7b | 7 | `DELETE /projects/2/views/8/buckets/4` on the last bucket | Error, bucket stays | HTTP 412, code 10003 "You cannot remove the last bucket on this project view." Bucket stays. | PASS (backend) |
| TC8 | 8 | Done → Collapse this bucket; reload | Folded, still folded after reload | Folded (`is-collapsed`), still folded after reload. State is kept in browser `localStorage` (`collapsedBuckets`), not on the server | PASS (see note N1) |
| TC9 | 9 | Click the folded bucket | It expands | Expanded | PASS |

## Mismatches
- **M1 (AC2)**: The dialog says "This will not delete any tasks but move them into the default bucket." The ticket says "This will delete all tasks in it." The behaviour (tasks moved) matches AC6 and the user story ("without losing any tasks"), so the ticket wording is probably wrong. Confirm with the ticket author.
- **M2 (AC3)**: The confirm button is labelled "DO IT!" (shown in capitals, as "CANCEL") instead of "Delete". Cancel matches, apart from the capitals.
- **M3 (AC7)**: In the UI, deleting the only remaining bucket gives no confirmation dialog and no visible error message. Nothing happens. The backend does return an error (412), so the UI doesn't show it.

## Notes
- N1: Collapsed state is per browser, not per user. It won't carry over to another browser or device.
- N2 (open question): With bucket "Second" marked as Default and To-Do first from the left, a task created with `PUT /projects/2/tasks` (the List-view create call) landed in "Second", the default bucket. So the current behaviour is "the bucket marked Default", not "first from the left". I tested through the API call, not the List-view form itself.
- Not tested: dialog wording in other languages, deleting a bucket that holds many tasks, permissions for read-only members, and a Cancel/Esc/click-outside variant.
- Test data left in the app: project "QA buckets" (id 2).
