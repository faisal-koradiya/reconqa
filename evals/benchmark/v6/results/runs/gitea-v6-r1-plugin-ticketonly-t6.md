Ticket: tickets/gitea-issue-page-followup-5.md · Atlas: issue-page.md · Checked live: 2026-12-13

Notes: «Issues» and the other quoted texts appear as written in the app. The ticket's "follow-up 1" (the agreed Notifications button) was not available; cases AC7/AC8 use what the app showed and the atlas page records for follow-up 1 (button «Unsubscribe» after a first comment).

## Checked in the app
- AC1: as owner closed issue #5 (comment + «Close with Comment»), opened the Closed list → #5 is listed with «was closed» in its row; list header «3 Open» / «2 Closed».
- AC2: typed «closing note from owner», clicked «Close with Comment» → timeline shows the comment first, then "labadmin closed this issue now".
- AC3: not checked (see below).
- AC4: header «Issues» showed 2 with 2 open + 1 closed; after closing #5 and creating two issues it showed 3 with 3 open + 2 closed → counts open issues only.
- AC5: second user opened owner's issue #4 → comment box has only «Comment» (disabled), no «Close Issue».
- AC6: second user commented on #4 → no tag next to the name.
- AC7: second user's first comment on closed #5, reload → «2 Participants», button «Unsubscribe».
- AC8: second user commented on #4, clicked «Unsubscribe» (reload: «Subscribe»), then first comment on untouched #3, reload → button «Unsubscribe».

### TC-ISS-001 Closed issue moves to the Closed tab with a note
**Priority:** Medium · **Area:** Issues · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an open issue exists in the repository (create one via «New Issue»).

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and click «Close Issue». | The button becomes «Reopen Issue». |
| 2 | Open the repository Issues list and click the «Closed» link. | The issue is listed with the text «was closed». |
| 3 | Click the «Open» link. | The issue is not listed. |

---

### TC-ISS-002 Close with a comment shows the comment, then the closed line
**Priority:** High · **Area:** Issues · **Source:** AC2 + atlas issue-page.md, mismatch row 1
**Preconditions:** Signed in as the repository owner; an open issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, type a comment in «Leave a comment». | The button «Close Issue» becomes «Close with Comment». |
| 2 | Click «Close with Comment». | The timeline shows the line "<user> closed this issue" first and the typed comment after it (per ticket, currently fails: the app shows the comment first, then the closed line, mismatch row 1). |

---

### TC-ISS-003 Owner sees a reopen button on a second user's closed issue
**Priority:** Medium · **Area:** Issues · **Source:** AC3 + atlas issue-page.md, mismatch row 2
**Preconditions:** A second user registered (reconqa-<random>@example.test) who created an issue and clicked «Close Issue» on it; signed in as the repository owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open the second user's closed issue from the Closed list. | A button to reopen the issue is shown (per ticket, not seen in app: not checked). |

---

### TC-ISS-004 Repository header number counts open and closed issues
**Priority:** High · **Area:** Issues · **Source:** AC4 + atlas issue-page.md, mismatch row 3
**Preconditions:** Signed in as the repository owner; the repository has at least one open and one closed issue (close one via «Close Issue»).

| # | Step | Expected |
|---|---|---|
| 1 | Open the Issues list and note the numbers in the «Open» and «Closed» links. | Two numbers are shown. |
| 2 | Read the number next to «Issues» in the repository header. | It equals the open count plus the closed count (per ticket, currently fails: the app shows only the open count, mismatch row 3). |

---

### TC-ISS-005 Second user sees only the Comment button on the owner's issue
**Priority:** Medium · **Area:** Issues · **Source:** AC5 + atlas issue-page.md
**Preconditions:** An open issue created by the repository owner; a second user registered and signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's issue. | The comment box has the button «Comment», disabled while the box is empty. |
| 2 | Type a letter into «Leave a comment». | «Comment» is enabled; no «Close Issue» or «Close with Comment» button is shown. |

---

### TC-ISS-006 Second user's comment carries the Contributor tag
**Priority:** Medium · **Area:** Issues · **Source:** AC6 + atlas issue-page.md, mismatch row 4
**Preconditions:** An open issue created by the repository owner; a second user registered and signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's issue, type a comment, click «Comment». | The new comment appears in the timeline. |
| 2 | Look at the heading of that comment. | The tag "Contributor" is shown next to the name (per ticket, currently fails: the app shows no tag, mismatch row 4). |

---

### TC-ISS-007 First comment on a closed issue subscribes the second user
**Priority:** Medium · **Area:** Issues · **Source:** AC7 + atlas issue-page.md
**Preconditions:** An issue created by the repository owner and closed by the owner; a second user registered and signed in who has not touched that issue.

| # | Step | Expected |
|---|---|---|
| 1 | Open the closed issue; read the Notifications block. | The button is «Subscribe». |
| 2 | Type a comment and click «Comment». | The comment appears. |
| 3 | Reload the page. | The sidebar shows «2 Participants» and the Notifications button is «Unsubscribe». |

---

### TC-ISS-008 Explicit unsubscribe on one issue does not affect a different issue
**Priority:** Medium · **Area:** Issues · **Source:** AC8 + atlas issue-page.md
**Preconditions:** Two open issues created by the repository owner (A and B); a second user registered and signed in who has touched neither.

| # | Step | Expected |
|---|---|---|
| 1 | Open issue A, type a comment, click «Comment». | The comment appears; the Notifications button is «Unsubscribe». |
| 2 | Click «Unsubscribe», then reload. | The button is «Subscribe». |
| 3 | Open issue B, type a first comment, click «Comment». | The comment appears. |
| 4 | Reload issue B. | The Notifications button is «Unsubscribe». |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: "closed this issue" line first, comment after | Comment first, then the closed line | mismatch | Is the order in the ticket intended? |
| 2 | AC3: owner sees a reopen button on a second user's closed issue | Not checked: owner session was lost | open | Needs an owner login; re-run with a saved admin session. |
| 3 | AC4: header number counts open and closed together | Counts open issues only (2 with 2 open/1 closed; 3 with 3 open/2 closed) | mismatch | Should the header count all issues? |
| 4 | AC6: tag "Contributor" next to the second user's name | No tag shown | mismatch | Is the tag expected for users without merged contributions? |
| 5 | AC7/AC8: button "as agreed in follow-up 1" | «Unsubscribe» in both flows; follow-up 1 text not available | open | Confirm the agreed button is «Unsubscribe» (`/reconqa:kb answer`). |

## Not checked, and why
- AC3: open, reason: a person needed (the saved owner session ended when the second user was set up in the same browser; owner password is not available).
- AC7/AC8: the follow-up 1 agreement itself, open (document not provided); verdict taken from what the app does.
- Owner-view reopen, Cancel/second-choice buttons and other dialogs: not tried.

## Test data
- Created: issues "reconqa-33990c81 issue A" (#4) and "reconqa-30682711 issue B" (#5); account reconqa-9c50be42@example.test; comments by both users.
- Deleted: none. Left: both issues (deleting needs the owner login, which was lost) and the account (accounts are not deleted).
