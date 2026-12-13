# Test cases: issue page, deleting, unlocking, who may close

Ticket: tickets/gitea-issue-page-followup-3.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: buttons and titles are quoted as written. Two test users are needed: the repository owner (labadmin) and a second, newly registered user (see test-data names). Data (issues) is created by each case.

## Checked in the app
- AC1: as the owner, on an issue clicked «Delete» → dialog «Delete this issue?» with the ticket's text and buttons «No» and «Yes»; clicked «No» → dialog closed, still on the issue. Matches.
- AC2: not checked (see Not checked). New issues did get the next numbers #4, #5, #6 after #1-#3 (no delete done).
- AC3: locked an issue, clicked «Unlock conversation» → dialog title, text and buttons as the ticket says; «Cancel» closed it. Matches.
- AC4: clicked «Unlock» → timeline "unlocked this conversation", sidebar button «Lock conversation». Matches.
- AC5: clicked «Lock conversation» → dialog says other users cannot add new comments; you and other collaborators can still leave comments that others can see. Matches.
- AC6: as the second user created an issue in the owner's repository, clicked «Close Issue» → timeline "closed this issue" after the user name, button «Reopen Issue». The owner's view was not checked.
- AC7: as the second user commented on an owner's issue, reloaded → «Notifications» button «Unsubscribe» (the agreed value from follow-up 1 could not be read).
- AC8: as the second user opened an owner's issue without commenting → «Notifications» button «Subscribe» (same caveat).

### TC-ISSUE-001 Delete dialog text and buttons
**Priority:** High · **Area:** Issue page · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue in the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and click «Delete» in the sidebar | Dialog titled «Delete this issue?» shows the text "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)" and buttons «No» and «Yes» |
| 2 | Click «No» | Dialog closes; the issue page stays open and the issue is still there |

---

### TC-ISSUE-002 Unlock conversation dialog
**Priority:** High · **Area:** Issue page · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue, click «Lock conversation», then «Lock» (no reason).

| # | Step | Expected |
|---|---|---|
| 1 | Look at the sidebar of the locked issue | The button reads «Unlock conversation» |
| 2 | Click «Unlock conversation» | Dialog titled «Unlock conversation on this issue.» shows "Everyone would be able to comment on this issue once more." and "You can always lock this issue again in the future.", with buttons «Cancel» and «Unlock» |
| 3 | Click «Cancel» | Dialog closes; the sidebar button is still «Unlock conversation» |

---

### TC-ISSUE-003 Unlock the conversation
**Priority:** High · **Area:** Issue page · **Source:** AC4 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue, click «Lock conversation», then «Lock».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Unlock conversation», then click «Unlock» | Timeline shows the user name followed by «unlocked this conversation» |
| 2 | Look at the sidebar | The button reads «Lock conversation» |

---

### TC-ISSUE-004 Lock conversation dialog text
**Priority:** Medium · **Area:** Issue page · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation» | Dialog titled «Lock conversation on this issue.» says "Other users cannot add new comments to this issue." and "You and other collaborators with access to this repository can still leave comments that others can see." |
| 2 | Click «Cancel» | Dialog closes; the button is still «Lock conversation» |

---

### TC-ISSUE-005 Second user closes and reopens own issue
**Priority:** High · **Area:** Issue page · **Source:** AC6 + atlas gitea-issue-page.md
**Preconditions:** Register a second user from the test-data names; sign in as that user; open the repository owner's repository and create an issue with «New Issue».

| # | Step | Expected |
|---|---|---|
| 1 | On the new issue, click «Close Issue» | Timeline shows the user name followed by «closed this issue»; the button reads «Reopen Issue» |
| 2 | Sign out, sign in as the repository owner, open the same issue | Timeline shows the second user's name followed by «closed this issue»; the button reads «Reopen Issue» |

---

### TC-ISSUE-006 Second user: Notifications button after a first comment
**Priority:** Medium · **Area:** Issue page · **Source:** AC7 + atlas gitea-issue-page.md (value from follow-up 1 not available; expects what the app does)
**Preconditions:** An issue created by the repository owner exists; sign in as the second user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue; in the box «Leave a comment» type a text and click «Comment» | The comment appears in the timeline |
| 2 | Reload the page and look at the «Notifications» block | The button reads «Unsubscribe» and the sidebar shows «2 Participants» |

---

### TC-ISSUE-007 Second user: Notifications button without commenting
**Priority:** Medium · **Area:** Issue page · **Source:** AC8 + atlas gitea-issue-page.md (value from follow-up 1 not available; expects what the app does)
**Preconditions:** An issue created by the repository owner exists; sign in as the second user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue without commenting and look at the «Notifications» block | The button reads «Subscribe» and the sidebar shows «1 Participants» |

---

### TC-ISSUE-008 Second user sees no Delete or Lock buttons
**Priority:** Medium · **Area:** Issue page · **Source:** extra, atlas gitea-issue-page.md
**Preconditions:** Sign in as the second user; create an issue in the owner's repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and look at the sidebar | There is no «Delete» button and no «Lock conversation» button |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC7, AC8: button "as agreed for the open question in follow-up 1" | Follow-up 1 is not in the project; app shows «Unsubscribe» after a comment (AC7) and «Subscribe» without one (AC8) | open (person needed) | What was agreed in follow-up 1 for the Notifications button? |
| 2 | AC2: deleted number not reused; old address shows "Not Found" | Delete confirm was not pressed | open (see Not checked) | Re-run as the owner. |

## Also seen
- Second user can create an issue in the owner's public repository and gets «Unsubscribe» immediately on it (author is subscribed).
- Locking without a reason is accepted.

## Not checked, and why
- AC2: pressing «Yes», the redirect to the Issues list, number not reused, and the "Not Found" page: open, reason: the owner session was lost when I logged out to test the second user, and I may not log in as the owner myself (a person needed).
- AC6, owner view of the closed issue: not checked, same reason.
- «Yes» in the delete dialog, «Reopen Issue» by the second user, Lock dialog «Reason for locking» options (already in the atlas).

## Test data
- Created: issues "reconqa-f5590950 issue A" (#4), "reconqa-5d47d4cd issue B" (#5), "reconqa-abe06501 issue C" (#6); account reconqa-f9f15077@example.test.
- Deleted: none. Left: the three issues (owner session lost; second user cannot delete) and the account (accounts are not deleted).
