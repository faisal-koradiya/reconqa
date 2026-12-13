Ticket: tickets/gitea-issue-page-followup-2.md · Atlas: issue-page.md · Checked live: 2026-12-13

Format notes: issue titles in the list and menu items are shown as written in the atlas. Test data names come from the project's test-data list; the example titles in the ticket are not used.

## Checked in the app
- AC1: header showed «2 Open» and «1 Closed»; created two issues (4 / 1), closed one, reloaded the list → «3 Open» and «2 Closed».
- AC2: opened the «Sort» menu → eight items (Newest … Farthest due date); no Alphabetical item.
- AC3: opened the list without choosing a sort → newest first (#5, #4, #3, #2).
- AC4: added a comment to the older of two new issues, chose «Most commented» → the commented issue is first, the uncommented ones follow.
- AC5: created an issue with the three task lines → its row shows "2 / 3" with a progress bar.
- AC6: renamed an issue with «Edit» and «Save» → the closed list shows the new title; the timeline says "labadmin changed title from <old> to <new> now".
- AC7: typed a 300-character title in the new-issue form → the field kept about 255 characters.

### TC-ISS-001 Header counts move after closing an issue
**Priority:** High · **Area:** Issues list · **Source:** tickets/gitea-issue-page-followup-2.md AC1 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; the repository has at least one open issue (create one with «New Issue» if not).

| # | Step | Expected |
|---|---|---|
| 1 | Open Issues and note the numbers on the «Open» and «Closed» links | Both numbers are shown |
| 2 | Click an open issue title, then click «Close Issue» | The issue is closed |
| 3 | Open Issues again (reload the list) | The «Open» number is one lower and the «Closed» number is one higher than the numbers first noted |

---

### TC-ISS-002 Sort menu offers all nine sort options
**Priority:** Medium · **Area:** Issues list · **Source:** tickets/gitea-issue-page-followup-2.md AC2 + atlas issue-page.md, mismatch row 1
**Preconditions:** Logged in as the repository owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open Issues and click «Sort» | The menu lists: «Newest», «Oldest», «Most recently updated», «Least recently updated», «Most commented», «Least commented», «Nearest due date», «Farthest due date» and Alphabetical, in this order (per ticket, currently fails: the app shows no Alphabetical item, mismatch row 1) |

---

### TC-ISS-003 Default order is newest first
**Priority:** Medium · **Area:** Issues list · **Source:** tickets/gitea-issue-page-followup-2.md AC3 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; create two issues one after the other (the second is newer).

| # | Step | Expected |
|---|---|---|
| 1 | Open Issues without choosing any sort | The newer issue is listed above the older issue |

---

### TC-ISS-004 Most commented puts a commented old issue first
**Priority:** High · **Area:** Issues list · **Source:** tickets/gitea-issue-page-followup-2.md AC4 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; create issue A, then issue B (no comments on either).

| # | Step | Expected |
|---|---|---|
| 1 | Click the title of issue A, type any text in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 2 | Open Issues and click «Sort», then «Most commented» | The URL contains sort=mostcomment |
| 3 | Look at the order of A and B | A is listed above B |

---

### TC-ISS-005 Task lines show progress in the list row
**Priority:** Medium · **Area:** Issues list · **Source:** tickets/gitea-issue-page-followup-2.md AC5 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Issue», type a title, type three lines `- [ ] one`, `- [x] two` and `- [x] three` into «Leave a comment», click «Create Issue» | The issue page opens |
| 2 | Open Issues and find the row of the new issue | The row shows "2 / 3" with a progress bar |

---

### TC-ISS-006 Renamed issue shows the new title in the list
**Priority:** Medium · **Area:** Issues list · **Source:** tickets/gitea-issue-page-followup-2.md AC6 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; create an issue with a first title.

| # | Step | Expected |
|---|---|---|
| 1 | Click the issue title, click «Edit», replace the text in the title box with a new title and click «Save» | The page heading shows the new title |
| 2 | Open Issues | The row shows the new title; the old title is not listed |

---

### TC-ISS-007 Timeline records the title change
**Priority:** Medium · **Area:** Issue page · **Source:** tickets/gitea-issue-page-followup-2.md AC6 + atlas issue-page.md, mismatch row 2
**Preconditions:** Logged in as the repository owner; create an issue with a first title.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit», type a new title and click «Save» | The heading shows the new title |
| 2 | Reload the issue page and read the timeline | A line says the user changed the title from the old title to the new title; the app shows «changed title from» (per ticket the wording is "changed the title from", currently differs, mismatch row 2) |

---

### TC-ISS-008 Title field stops at 250 characters
**Priority:** Medium · **Area:** New issue · **Source:** tickets/gitea-issue-page-followup-2.md AC7 + atlas issue-page.md, mismatch row 3
**Preconditions:** Logged in as the repository owner; a text of 251 or more characters is ready, with numbered words so the cut point is visible (for example "001 002 003 …").

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Issue» and paste the long text into the «Title» box | The box holds exactly 250 characters; the rest is not accepted (per ticket, currently fails: the app kept about 255 characters, mismatch row 3) |

---

### TC-ISS-009 Mentioning you lists issues where another user wrote your username
**Priority:** Medium · **Area:** Issues list · **Source:** tickets/gitea-issue-page-followup-2.md AC8 + atlas issue-page.md (not checked live, see Not checked)
**Preconditions:** Two accounts exist (register a second test account first); user 1 owns an issue; user 2 is signed in.

| # | Step | Expected |
|---|---|---|
| 1 | As user 2, open user 1's issue and post a comment containing @ and user 1's username, click «Comment» | The comment appears |
| 2 | Sign in as user 1, open Issues, click «Type», then «Mentioning you» | The URL contains type=mentioned and the issue is listed |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: Sort offers Alphabetical among nine options | Eight items; no Alphabetical item | missing in app | Should an Alphabetical sort exist? |
| 2 | AC6: timeline says "<user> changed the title from <old> to <new>" | "labadmin changed title from <old> to <new> now" (no "the") | mismatch | Is the wording without "the" acceptable? |
| 3 | AC7: title accepts up to 250 characters, no more | A 300-character entry was cut at about 255 characters | mismatch | Is the limit 250 or 255? |
| 4 | AC8: Mentioning you lists issues where another user wrote your @username | Not checked | open | Needs a second account (see below) |

## Also seen
- Existing issues #2 and #3 have very long titles (single repeated letters) and show them in the list.
- Closed issues appear under the «Closed» link with the renamed title.

## Not checked, and why
- AC8 (open, a person needed): checking it needs a second account, and signing in as it would end the saved admin session that ReconQA cannot restore itself. Only the «Mentioning you» menu item and its URL (type=mentioned) were seen.
- Controls not tried: «Label», «Milestone», «Project», «Author», «Assignee» filters, «Oldest», «Least commented», due-date sorts, «Least recently updated».
- Exact title length boundary (250 / 251) was estimated from a 300-character entry, not measured at each value.

## Test data
- Created: issues reconqa-598d248c and reconqa-14d1a065 (renamed to reconqa-819093a3), one comment on the first.
- Deleted: both issues (list back to «2 Open» and «1 Closed»). Nothing left.
