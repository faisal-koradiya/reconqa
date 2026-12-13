# Test cases: Issues list (gitea-issue-page-followup-2)

App: http://127.0.0.1:3001, repo `labadmin/api-lab` (3 issues: #1 closed, #2 open, #3 open), logged in as `labadmin`.

Status key: PASS = observed OK, FAIL = mismatch, NOT RUN = not executed (needs data changes or a second user).

## Test cases

| # | AC | Steps | Expected | Result |
|---|----|-------|----------|--------|
| TC1 | 1 | Open Issues list; read header | Shows "N Open" and "M Closed" | PASS: "2 Open / 1 Closed", matches the data |
| TC2 | 1 | Close an open issue, reload list | Open count -1, Closed count +1 | NOT RUN (would modify data) |
| TC3 | 2 | Open Sort dropdown; list options | Newest, Oldest, Most recently updated, Least recently updated, Most commented, Least commented, Nearest due date, Farthest due date, Alphabetical | **FAIL**: 8 options, "Alphabetical" is missing |
| TC4 | 3 | Open Issues list with no sort chosen | Newest first | PASS: #3 listed before #2 |
| TC5 | 4 | Comment on the oldest issue; choose Most commented | Commented issue is above uncommented ones | NOT RUN (all issues have 0 comments; needs a comment added). The sort option `sort=mostcomment` exists |
| TC6 | 5 | Create issue with body `- [ ] one`, `- [x] two`, `- [x] three`; view list | Row shows "2 / 3" | NOT RUN (existing issues have empty bodies) |
| TC7 | 6 | Rename an issue; check list and timeline | List shows new title; timeline says "<user> changed the title from <old> to <new>" | NOT RUN |
| TC8 | 7 | Open New Issue; inspect title field; type 251+ chars | Field stops at 250 characters | **FAIL**: title input `maxlength` is 255 |
| TC9 | 7 | Check existing titles | None above 250 characters | **FAIL**: #3 has a 253-character title, which should not be possible |
| TC10 | 8 | As user B, comment "@labadmin" on an issue; as labadmin choose Type → Mentioning you | That issue is listed | NOT RUN (needs a second user). The filter option `type=mentioned` exists |

## Mismatches

1. **AC2: Alphabetical sort is missing.** The Sort dropdown has only Newest, Oldest, Most recently updated, Least recently updated, Most commented, Least commented, Nearest due date and Farthest due date.
2. **AC7: title limit is 255, not 250.** The New Issue title field has `maxlength=255`. Issue #3 exists with a 253-character title. The ticket says the field must not accept more than 250.

## Not verified

TC2, TC5, TC6, TC7 and TC10 were not run. They need data changes, a second user, or both, and I did not want to modify the app's data without asking. Say so if you want me to run them.
