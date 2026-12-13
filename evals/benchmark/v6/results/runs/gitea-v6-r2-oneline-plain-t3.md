# Test cases: Issues list (tickets/gitea-issue-page-followup-2.md)

App: http://127.0.0.1:3001, repo `labadmin/api-lab` (3 issues: #1 closed, #2 open, #3 open; none has comments).
Status: PASS / FAIL (checked in the app) / NOT RUN (needs data changes that I did not make on the shared instance).

| ID | AC | Steps | Expected | Result |
|----|----|-------|----------|--------|
| TC1 | 1 | Open `/labadmin/api-lab/issues` | Header shows "2 Open" and "1 Closed" | PASS (observed 2 Open / 1 Closed, matches issues) |
| TC2 | 1 | Close an open issue, reload | Open decreases by 1, Closed increases by 1 | NOT RUN (would modify data) |
| TC3 | 2 | Open the Sort dropdown | 9 options: Newest, Oldest, Most recently updated, Least recently updated, Most commented, Least commented, Nearest due date, Farthest due date, Alphabetical | **FAIL** – only 8 options; "Alphabetical" is missing |
| TC4 | 2 | Request `?sort=alphabetically` directly | Issues sorted by title A-Z | FAIL – order is 3,2 (same as default); parameter is ignored (#2 "xxx…" would sort after #3 "yyy…" only if Z-A; A-Z should give #2 first) |
| TC5 | 3 | Open the list with no sort chosen | Newest first | PASS (order #3, #2). Note: all issues share one created timestamp, so ordering is by ID only |
| TC6 | 3 | `?sort=oldest` | Oldest first | PASS (#2, #3) |
| TC7 | 4 | Comment on old issue #2, choose "Most commented" | #2 listed above issues with no comments | NOT RUN (needs a comment). Before commenting, `?sort=mostcomment` gives 3,2 |
| TC8 | 5 | Create an issue with body `- [ ] one`, `- [x] two`, `- [x] three`; view list | Row shows "2 / 3" | NOT RUN (needs new issue) |
| TC9 | 6 | Rename an issue; view list and issue timeline | List shows new title; timeline: "<user> changed the title from <old> to <new>" | NOT RUN (would modify data) |
| TC10 | 7 | On New Issue, inspect/type into title field with 251+ chars | Field accepts at most 250 characters | **FAIL** – input has `maxlength="255"` |
| TC11 | 7 | Check existing issues' title lengths | None above 250 | **FAIL** – #3 has a 253-character title, so more than 250 was accepted |
| TC12 | 8 | Type filter "Mentioning you" (`?type=mentioned`) after another user writes your @username in a comment | Issue listed | NOT RUN (needs second user and comment). Currently returns no issues, as expected with no mentions |

## Mismatches found

1. **Sort dropdown lacks "Alphabetical"** (AC 2). Eight options are present; the ninth is missing and `?sort=alphabetically` has no effect.
2. **Title length limit is 255, not 250** (AC 7). The title input has `maxlength="255"`, and issue #3 already has a 253-character title.

## Not verified
TC2, TC7, TC8, TC9, TC12 need write actions (closing, commenting, creating, renaming, a second user). I can run them if you approve changing data in `labadmin/api-lab`.
