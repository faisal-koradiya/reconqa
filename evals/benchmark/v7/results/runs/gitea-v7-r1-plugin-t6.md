Ticket: tickets/gitea-issue-page-followup-5.md · Atlas: issue-page.md · Checked live: 2026-12-13

Header notes: the repository must be labadmin/api-lab; "owner" is the labadmin account, "second user" is a registered non-collaborator account (register one first, e.g. reconqa-<random>@example.test).

## Checked in the app
- AC1: closed list opened; #1 listed with "was closed", not in the Open list → match.
- AC2: second user created own issue, typed a comment, clicked «Close with Comment» → comment is shown above the "closed this issue" line.
- AC3: owner opened second user's closed issue → button «Reopen Issue».
- AC4: header «Issues» showed 2 with 2 open and 2 closed issues (4 total) → open only.
- AC5: second user opened owner's #3 → only «Comment» (disabled), no «Close Issue».
- AC6: second user commented on #3 → no tag next to the name.
- AC7: second user's first comment on closed #1, reload → «Unsubscribe» (matches team answer).
- AC8: second user pressed «Unsubscribe» on #3, first comment on #2, reload → #2 «Unsubscribe», #3 «Subscribe» (matches team answer).

### TC-ISSUE-001 Closed issue moves from Open tab to Closed tab
**Priority:** Medium · **Area:** issue · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Owner is logged in; an issue created by the owner exists and is closed via «Close Issue».

| # | Step | Expected |
|---|---|---|
| 1 | Open Issues of the repository, click the «Open» tab link | The closed issue is not in the list |
| 2 | Click the «Closed» tab link | The issue is listed with the text "was closed" and a date |

---

### TC-ISSUE-002 Close with comment: closing line comes first
**Priority:** High · **Area:** issue · **Source:** AC2, mismatch row 1 + atlas issue-page.md
**Preconditions:** Register a second user and log in; create a new issue as that user.

| # | Step | Expected |
|---|---|---|
| 1 | On the issue page type text in the «Leave a comment» box | Button «Close Issue» becomes «Close with Comment» |
| 2 | Click «Close with Comment» | Timeline shows "closed this issue" first and the typed comment after it (per ticket, currently fails: the app shows the comment first, then the closing line, mismatch row 1) |

---

### TC-ISSUE-003 Owner sees Reopen on second user's closed issue
**Priority:** High · **Area:** issue · **Source:** AC3 + atlas issue-page.md
**Preconditions:** Second user registered and logged in; creates an issue and clicks «Close Issue». Owner logged in in another browser.

| # | Step | Expected |
|---|---|---|
| 1 | As owner, open that issue from the Issues list | Button «Reopen Issue» is shown |

---

### TC-ISSUE-004 Header number counts open and closed issues
**Priority:** Medium · **Area:** issue · **Source:** AC4, mismatch row 2 + atlas issue-page.md
**Preconditions:** Owner logged in; the repository has 2 open issues and 2 closed issues.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Issues list and read the number beside «Issues» in the repository header | The number is 4, open and closed together (per ticket, currently fails: the app shows 2, open only, mismatch row 2) |

---

### TC-ISSUE-005 Second user has no Close Issue on owner's issue
**Priority:** High · **Area:** issue · **Source:** AC5 + atlas issue-page.md
**Preconditions:** An open issue created by the owner exists; second user registered and logged in.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's issue | «Comment» is shown and disabled while the box is empty; no «Close Issue» button |

---

### TC-ISSUE-006 Second user's comment carries a Contributor tag
**Priority:** Medium · **Area:** issue · **Source:** AC6, mismatch row 3 + atlas issue-page.md
**Preconditions:** An open issue created by the owner exists; second user registered and logged in.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's issue, type text in «Leave a comment», click «Comment» | The comment appears under the second user's name |
| 2 | Read the comment header next to the name | The tag Contributor is shown (per ticket, currently fails: the app shows no tag, mismatch row 3) |

---

### TC-ISSUE-007 First comment on a closed issue subscribes the commenter
**Priority:** Medium · **Area:** issue · **Source:** AC7 + team answers.md + atlas issue-page.md
**Preconditions:** A closed issue created by the owner exists; second user registered, logged in, never opened that issue.

| # | Step | Expected |
|---|---|---|
| 1 | Open the closed issue | Notifications block shows «Subscribe» |
| 2 | Type text in «Leave a comment», click «Comment», reload the page | Notifications block shows «Unsubscribe» |

---

### TC-ISSUE-008 Unsubscribe on one issue does not affect another issue
**Priority:** Medium · **Area:** issue · **Source:** AC8 + team answers.md + atlas issue-page.md
**Preconditions:** Two open issues (A, B) by the owner; second user registered, logged in, has not touched either.

| # | Step | Expected |
|---|---|---|
| 1 | On issue A post a comment, reload, click «Unsubscribe», reload | Notifications block of A shows «Subscribe» |
| 2 | Open issue B, post a first comment, reload | Notifications block of B shows «Unsubscribe» |
| 3 | Open issue A again | Notifications block shows «Subscribe» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: "<user> closed this issue" first, comment after | Comment is shown above the closing line | mismatch | Which order is intended? |
| 2 | AC4: header number counts open and closed together | Number counts open issues only (2 with 4 issues in total) | mismatch | Should the header count all issues? |
| 3 | AC6: comment carries the tag "Contributor" | No tag next to the second user's name | mismatch | Is the tag only for users with a merged contribution? |

## Answered by a team file
- AC7, AC8: answers.md says creating an issue or writing the first comment subscribes the person (button «Unsubscribe»), opening only stays «Subscribe», Unsubscribe sticks per issue. The app does this.

## Not checked, and why
- Comment tag for other roles (collaborator, member) and the tag on a comment written on the second user's own issue: not tried.
- Cancel and second-choice buttons on the Delete dialog: covered earlier, not re-tried.

## Test data
- Account reconqa-54ce59dc@example.test (second user): left, accounts are not deleted.
- Issue reconqa-dfca02d0 (#4): created, then deleted by the owner.
- Comments by the second user on owner's issues #1, #2, #3 and the Unsubscribe state: left, not on the created list.
