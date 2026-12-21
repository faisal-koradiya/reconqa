<!-- file: cases.md -->
# Test cases: Kanban buckets (tickets/vikunja-kanban-buckets.md)

App: http://127.0.0.1:3456 (UI, logged in as `labuser`). Tested 2026-12-19 on a freshly created project "KanbanTest1" (project 2, Kanban view = /projects/2/8).

## Test cases

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Create a new project, open Kanban view | Buckets "To-Do", "Doing", "Done" in that order | Matches | PASS |
| TC2 | 2 | Open "Bucket options" on To-Do | Entries: Limit, Done bucket, Default bucket, Collapse this bucket, Delete, in that order | Order matches. Limit entry is labelled "Limit: Not set" while no limit exists | PASS (see note N1) |
| TC3 | 3 | Click "Create a bucket", type "Review", Enter | New bucket appears after the last one | "Review" appended after "Done" | PASS |
| TC4 | 4 | Click "Create a bucket", press Enter with empty field | Nothing created | No bucket created | PASS |
| TC5 | 5 | Create a second bucket named "Review" | Allowed, two buckets with the same name | Two "Review" buckets exist | PASS |
| TC6 | 6 | Click the first "Review" title, replace with "QA Renamed", Enter, reload | New name shown, persists after reload | Renamed, persisted after reload | PASS |
| TC7 | 7 | To-Do options, Limit, enter 2, Save | Toast "The bucket limit has been saved successfully." | Toast reads "The bucket limit been saved successfully." (missing "has") | **FAIL** (M1) |
| TC8a | 8 | With limit 2 and no tasks, look at header and menu | Header "0/2", menu "Limit: 2" | "0/2" and "Limit: 2" | PASS |
| TC8b | 8 | Set the limit back to 0, reopen menu | Menu entry "Limit: 0" | Entry reads "Limit: Not set", and the "0/2" header counter disappears | **FAIL** (M2) |
| TC9 | 9 | Add Task A and Task B to To-Do (2 tasks), set limit to 1, Save | Refused with an error, old limit stays | Accepted with the success toast. Header shows "2/1" and "Limit reached". Persists after reload | **FAIL** (M3) |

## Mismatches

- **M1 (AC7), wrong success message.** Ticket: "The bucket limit has been saved successfully." App: "The bucket limit been saved successfully." The word "has" is missing. The same text appears on every limit save (also seen after TC8b and TC9).
- **M2 (AC8), limit 0 label.** Ticket: after setting the limit back to 0 the menu entry reads "Limit: 0". App: it reads "Limit: Not set". This is the same label a never-limited bucket shows. Either the ticket or the app is wrong, so confirm which is intended.
- **M3 (AC9), lower-than-task-count limit is not refused.** Ticket: refused with an error and the old limit stays. App: To-Do had 2 tasks, the limit was set to 1, and the save succeeded. The bucket shows "2/1 Limit reached" and the value persists after reload. No error was shown and the previous limit (none) was not kept.

## Notes

- N1: Before any limit is set, the entry reads "Limit: Not set". The ticket only lists the entry as "Limit", so this is not counted as a failure.
- The new-bucket title field stays open after a bucket is created, so several buckets can be added in a row. The ticket does not cover this.
- Test data left behind: project "KanbanTest1" (id 2) with buckets To-Do (limit 1, 2 tasks), Doing, Done, "QA Renamed" and "Review".
- Not tested: API-level checks. Direct curl calls needed approval and were skipped, so everything was checked through the UI.
