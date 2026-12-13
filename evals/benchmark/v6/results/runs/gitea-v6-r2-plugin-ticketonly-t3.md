# Cases: Issues list: counts, sorting, filters and renaming

Ticket: tickets/gitea-issue-page-followup-2.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: repository labadmin/api-lab, logged in as the saved session user. Test issue titles come from the test-data list (reconqa-…). The issue page shows the title in the heading followed by the number (for example "#4").

## Checked in the app
- AC1: created two issues, counters went «2 Open» «1 Closed» → «4 Open» «1 Closed»; closed one with «Close Issue», reloaded the list → «3 Open» «2 Closed».
- AC2: opened «Sort» → eight items, «Newest» to «Farthest due date»; no «Alphabetical».
- AC3: opened the list without choosing a sort → the newest issue (highest number) was first.
- AC4: added a comment to one own issue, chose «Most commented» → that issue was first, above a newer issue with no comments and the older issues with none. (The issue used was one this run created, not a long-existing one.)
- AC5: created an issue with the three task lines → its list row showed "2 / 3" and a progress bar.
- AC6: renamed an issue with «Edit» and «Save» → list row and heading show the new title; timeline shows "changed title from <old> to <new>".
- AC7: typed 252 characters key by key in the title textbox → all kept; «Save» accepted 251 and 252 characters with no message.
- AC8: opened «Type» → «Mentioning you» as labadmin with no mentions → «0 Open», «0 Closed», «No results». The mention flow itself not checked (see Not checked).

### TC-ISL-001 Open and closed counters move after closing an issue
**Priority:** High · **Area:** Issues list · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Logged in as the repository owner. Create two new issues (titles from test data) through «New Issue» so that at least one open issue is yours.

| # | Step | Expected |
|---|---|---|
| 1 | Open /labadmin/api-lab/issues and note the numbers in the links before «Open» and «Closed» | Both links show a number: the list header shows how many issues are open and how many are closed |
| 2 | Click the title of one of your test issues, then click «Close Issue» | The timeline shows "closed this issue" and the button becomes «Reopen Issue» |
| 3 | Open /labadmin/api-lab/issues again (reload) | The open number is one lower and the closed number is one higher than the numbers you noted at the start |

---

### TC-ISL-002 Sort dropdown offers the expected options
**Priority:** Medium · **Area:** Issues list · **Source:** AC2 + atlas gitea-issue-page.md, mismatch row 1
**Preconditions:** Logged in; open /labadmin/api-lab/issues.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Sort» | The menu lists «Newest», «Oldest», «Most recently updated», «Least recently updated», «Most commented», «Least commented», «Nearest due date», «Farthest due date» |
| 2 | Look for the ninth item | The menu also offers «Alphabetical» (per ticket, currently fails: the app shows eight items and no «Alphabetical», mismatch row 1) |

---

### TC-ISL-003 Default order is newest first
**Priority:** Medium · **Area:** Issues list · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Logged in; at least two issues exist. Create a new issue (title from test data) so it is the newest.

| # | Step | Expected |
|---|---|---|
| 1 | Open /labadmin/api-lab/issues without choosing a sort | The issue you just created is first in the list, above the older issues |

---

### TC-ISL-004 Most commented puts a commented issue above uncommented ones
**Priority:** High · **Area:** Issues list · **Source:** AC4 + atlas gitea-issue-page.md
**Preconditions:** Logged in. Create issue A (title from test data), then create a newer issue B with no comments.

| # | Step | Expected |
|---|---|---|
| 1 | Click the title of issue A, type a text in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 2 | Open /labadmin/api-lab/issues, click «Sort», then click «Most commented» | The URL contains sort=mostcomment |
| 3 | Read the order of the rows | Issue A is above issue B and above the issues that have no comments |

---

### TC-ISL-005 Task progress shows on the list row
**Priority:** Medium · **Area:** Issues list · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Logged in.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Issue», type a title from test data in «Title» and these three lines in «Leave a comment»: `- [ ] one`, `- [x] two`, `- [x] three`; click «Create Issue» | The issue page opens |
| 2 | Open /labadmin/api-lab/issues and find the row of the new issue | The row shows «2 / 3» with a progress bar |

---

### TC-ISL-006 Renamed issue shows the new title in the list
**Priority:** High · **Area:** Issues list · **Source:** AC6 + atlas gitea-issue-page.md
**Preconditions:** Logged in. Create an issue with title A from test data; have a second title B from test data ready.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Edit», replace the title with B and click «Save» | The page heading shows B |
| 2 | Open /labadmin/api-lab/issues | The row of the issue shows B and no row shows A |

---

### TC-ISL-007 Timeline records the rename
**Priority:** Medium · **Area:** Issue page · **Source:** AC6 + atlas gitea-issue-page.md, mismatch row 2
**Preconditions:** Logged in. Create an issue with title A from test data; have a second title B from test data ready.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Edit», replace the title with B and click «Save» | The page heading shows B |
| 2 | Reload the issue page and read the newest timeline entry | The entry reads "<user> changed the title from A to B" (per ticket, currently fails: the app shows "changed title from A to B", without "the", mismatch row 2) |

---

### TC-ISL-008 Title field does not accept more than 250 characters
**Priority:** High · **Area:** Issue page · **Source:** AC7 + atlas gitea-issue-page.md, mismatch row 3
**Preconditions:** Logged in. Create an issue (title from test data). Prepare a text of 252 characters that starts with the test-data title (add repeated letters, the last two characters being Y and Z, the 251st and 252nd).

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Edit» and type the 252 characters key by key into the title textbox | The textbox holds at most 250 characters; the characters after the 250th are not accepted (per ticket, currently fails: all 252 characters are kept, mismatch row 3) |
| 2 | Click «Save» | The saved title is at most 250 characters (per ticket, currently fails: the app saves 252 characters with no message, mismatch row 3) |

---

### TC-ISL-009 Mentioning you with no mentions shows an empty list
**Priority:** Low · **Area:** Issues list · **Source:** AC8 + atlas gitea-issue-page.md (empty state only)
**Preconditions:** Logged in as a user whom no one has mentioned in a comment.

| # | Step | Expected |
|---|---|---|
| 1 | Open /labadmin/api-lab/issues, click «Type», then click «Mentioning you» | The URL contains type=mentioned |
| 2 | Read the list and the header | The header shows «0 Open» and «0 Closed» and the list shows «No results» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: Sort offers nine options including Alphabetical | Eight items; no «Alphabetical» | missing in app | Should «Alphabetical» exist, or should the ticket drop it? |
| 2 | AC6: timeline says "<user> changed the title from <old> to <new>" | "changed title from <old> to <new>" (no "the") | mismatch | Is the app wording accepted, or should the ticket text be used? |
| 3 | AC7: title accepts up to 250 characters, field does not accept more | 252 characters kept in the field and saved with no message | mismatch | What is the real limit, and should the field stop typing at it? |
| 4 | AC8: «Mentioning you» lists issues where another user wrote your @username in a comment | Not checked (needs a second logged-in user) | open | Run with a second test account once a login for the owner can be restored |

## Also seen
- «Mentioning you» with no mentions shows «No results» with «0 Open» and «0 Closed» (TC-ISL-009).
- The «Sort» choice is kept in the counter links (for example ?type=all&sort=mostcomment&state=all).

## Not checked, and why
- AC8 («Mentioning you» with a real mention): open, a person needed. It needs a second user to comment, and switching the browser to that user would drop the saved owner login, which cannot be restored without a password.
- «Sort» items other than «Newest» and «Most commented» (for example «Oldest», due-date items): not tried, budget for extras.
- «Nearest due date» and «Farthest due date» ordering: not tried; no milestone due dates were created.
- Other «Type» items («Assigned to you», «Created by you»): opened only as menu entries.
- «Cancel» in the title editor: not tried.
- Task-line progress after editing the task state: not tried.

## Test data
- Created and deleted: issues reconqa-1fa7904f (renamed to reconqa-d93d70ee), reconqa-d93d70ee, reconqa-1313a733 (deleted with «Delete» then «Yes»). The same issue was on the list under both of its names; both entries are marked deleted.
- Left: none. List after clean-up showed «2 Open» «1 Closed», as before.
