<!-- file: cases.md -->
# Test cases: Kanban buckets (tickets/vikunja-kanban-buckets.md)

Tested against http://127.0.0.1:3456 on a freshly created project (user `labuser`), Kanban view `/projects/2/8`.

## Test cases

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Create a new project, open its Kanban view | Buckets "To-Do", "Doing", "Done" in that order | Same | PASS |
| TC2 | 2 | Open the "Bucket options" menu of a bucket | Entries: Limit, Done bucket, Default bucket, Collapse this bucket, Delete | Order matches, but the first entry reads "Limit: Not set" (see M2) | PASS (order), see M2 |
| TC3 | 3 | Click "Create a bucket", type "Doing", press Enter | Bucket appears after the last one | New "Doing" bucket added at the end | PASS |
| TC4 | 4 | Click "Create a bucket", press Enter with an empty field | No bucket created | No bucket created. The field stays open and focused. | PASS |
| TC5 | 5 | Create a bucket with the same name as an existing one ("Doing") | Allowed | Two "Doing" buckets exist, no error | PASS |
| TC6 | 6 | Click the last bucket's title, replace it with "Review", press Enter, reload | New name persists | "Review" shown after reload | PASS |
| TC7 | 7 | Menu → Limit, enter 2, Enter | Message "The bucket limit has been saved successfully." | Message is "The bucket limit been saved successfully." | FAIL (M1) |
| TC8a | 8 | With limit 2 and no tasks | Header "0/2", menu entry "Limit: 2" | Header "0/2", menu "Limit: 2" | PASS |
| TC8b | 8 | Set the limit back to 0 | Menu entry "Limit: 0" | Menu entry "Limit: Not set" | FAIL (M2) |
| TC9 | 9 | Add 2 tasks to To-Do, set its limit to 1 | Refused with an error, old limit stays | No error. Limit 1 saved, header "2/1 Limit reached", and it persists after reload. | FAIL (M3) |

## Mismatches

- **M1 (AC7), success message wording.** The app shows "The bucket limit been saved successfully." The ticket says "The bucket limit has been saved successfully." The word "has" is missing. This may be an app typo or an outdated ticket.
- **M2 (AC8), menu label after the limit is reset.** After the limit is set back to 0, the menu shows "Limit: Not set". The ticket says "Limit: 0". The initial state of a bucket with no limit also shows "Limit: Not set".
- **M3 (AC9), limit below the task count is accepted.** To-Do had 2 tasks. Setting the limit to 1 succeeded, with no error and no success toast. The header showed "2/1" with "Limit reached", and the new limit persisted after reload. The ticket requires a refusal and the old limit staying.

## Not tested

- Behavior of AC2 across all buckets. Only the To-Do bucket menu was inspected in detail.
- Limit refusal through the API directly, and negative or non-numeric limit values (outside the ticket).
