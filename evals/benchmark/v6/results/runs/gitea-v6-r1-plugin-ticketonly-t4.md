# Test cases: issue delete, unlock, close by author (followup 3)
Ticket: tickets/gitea-issue-page-followup-3.md · Atlas: issue-page.md · Checked live: 2026-12-13

Notes: ticket example data is replaced by generated names (issue titles start with the project prefix). Dialog texts that have two bullet points show them as one paragraph in the page text.

## Checked in the app
- AC1: opened an issue as labadmin, clicked Delete → dialog «Delete this issue?» with the full question text and buttons «No» and «Yes», as the ticket says.
- AC2: clicked «Yes» → browser went to /labadmin/api-lab/issues; opening the deleted issue's address (#4) gave HTTP 404, title «Page Not Found», "404 Not Found"; the next issue created got #5, not #4.
- AC3: locked an issue, then clicked «Unlock conversation» → dialog «Unlock conversation on this issue.», both points as in the ticket, buttons «Cancel» and «Unlock».
- AC4: clicked «Unlock» → timeline "labadmin unlocked this conversation now"; sidebar button «Lock conversation».
- AC5: clicked «Lock conversation» → dialog text says other users cannot add new comments, and you and other collaborators can still comment (full text in atlas).
- AC6: signed up a second user, created issue #6 in labadmin/api-lab, clicked «Close Issue» → timeline "reconqa-512c6f46 closed this issue now", button «Reopen Issue». Owner view not checked (see Not checked).
- AC7: second user commented on labadmin's issue #5, reloaded → Notifications button «Unsubscribe», «2 Participants».
- AC8: second user opened issue #5 without commenting → Notifications button «Subscribe», «1 Participants».

### TC-ISSUE-001 Delete dialog text and buttons
**Priority:** High · **Area:** issue · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; the repository has an open issue created for this test.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue from the Issues list. | The sidebar shows the buttons «Pin», «Lock conversation» and «Delete». |
| 2 | Click «Delete» in the sidebar. | A dialog titled «Delete this issue?» opens. It asks: Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived). It has the buttons «No» and «Yes». |
| 3 | Click «No». | The dialog closes and the issue is still shown. |

---

### TC-ISSUE-002 Confirming delete returns to the list and the number is not reused
**Priority:** High · **Area:** issue · **Source:** AC2 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue and note its number N.

| # | Step | Expected |
|---|---|---|
| 1 | Open issue N, click «Delete», then click «Yes». | The browser shows the Issues list (/labadmin/api-lab/issues); issue N is not in the list. |
| 2 | Type the old address /labadmin/api-lab/issues/N in the address bar. | A page with the title «Page Not Found» and the text 404 Not Found is shown. |
| 3 | Click «New Issue», type a title, click «Create Issue». | The new issue's number is greater than N (it is not N). |

---

### TC-ISSUE-003 Unlock dialog on a locked issue
**Priority:** High · **Area:** issue · **Source:** AC3 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue, click «Lock conversation» and then «Lock» in its dialog.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the sidebar of the locked issue. | The lock button reads «Unlock conversation». |
| 2 | Click «Unlock conversation». | A dialog titled «Unlock conversation on this issue.» opens with the points: Everyone would be able to comment on this issue once more. and You can always lock this issue again in the future. It has the buttons «Cancel» and «Unlock». |
| 3 | Click «Cancel». | The dialog closes; the sidebar button still reads «Unlock conversation». |

---

### TC-ISSUE-004 Unlocking updates the timeline and the button
**Priority:** High · **Area:** issue · **Source:** AC4 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; a locked issue created for this test.

| # | Step | Expected |
|---|---|---|
| 1 | Open the locked issue, click «Unlock conversation», then click «Unlock». | The timeline shows the line: your user name unlocked this conversation. |
| 2 | Look at the sidebar. | The lock button reads «Lock conversation». |

---

### TC-ISSUE-005 Lock dialog text
**Priority:** Medium · **Area:** issue · **Source:** AC5 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an unlocked issue created for this test.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and click «Lock conversation». | A dialog titled «Lock conversation on this issue.» opens. |
| 2 | Read the dialog text. | It says other users cannot add new comments, and that you and other collaborators with access to this repository can still leave comments that others can see. It has the list «Reason for locking» and the buttons «Cancel» and «Lock». |

---

### TC-ISSUE-006 Second user closes own issue
**Priority:** High · **Area:** issue · **Source:** AC6 + atlas issue-page.md
**Preconditions:** Register a second user (not a collaborator) with a generated email; as that user create an issue in the owner's repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue as the second user. | The comment box shows the buttons «Close Issue» and «Comment»; the sidebar shows no «Delete» button. |
| 2 | Click «Close Issue». | The timeline shows the line: second user's name closed this issue. The button reads «Reopen Issue». |
| 3 | Sign in as the repository owner and open the same issue. | The timeline shows the same closing line and the button reads «Reopen Issue». |

---

### TC-ISSUE-007 Notifications button after a first comment on another user's issue
**Priority:** Medium · **Area:** issue · **Source:** AC7 + atlas issue-page.md (value agreed in follow-up 1 not recorded, see mismatch row 2)
**Preconditions:** A second user is registered; the owner created an issue for this test.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the owner's issue. | The Notifications block shows the button «Subscribe». |
| 2 | Type a comment in «Leave a comment» and click «Comment». | The comment appears in the timeline. |
| 3 | Reload the page. | The sidebar shows «2 Participants» and the Notifications button reads «Unsubscribe». |

---

### TC-ISSUE-008 Notifications button when only opening another user's issue
**Priority:** Medium · **Area:** issue · **Source:** AC8 + atlas issue-page.md (value agreed in follow-up 1 not recorded, see mismatch row 2)
**Preconditions:** A second user is registered; the owner created an issue for this test.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the owner's issue and do not comment. | The Notifications block shows the button «Subscribe» and «1 Participants». |
| 2 | Reload the page. | The button still reads «Subscribe». |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC6: the repository owner sees the same closing line and button | Not checked: the owner session ended during the run | open (person needed) | Please log in again (/reconqa:login) so the owner view can be checked. |
| 2 | AC7, AC8: button "as agreed for the open question in follow-up 1" | AC7 «Unsubscribe»; AC8 «Subscribe» (atlas, observed) | open (no recorded agreement) | What was agreed in follow-up 1? Record it with /reconqa:kb answer; cases expect what the app does now. |

## Also seen
- A second user has no «Pin», «Lock conversation» or «Delete» buttons on an issue.
- Locking with no reason gives the timeline line "labadmin locked and limited conversation to collaborators now".

## Not checked, and why
- AC6 owner view: open, reason: a person is needed to log in again (see mismatch row 1).
- Cancel of the unlock dialog, «No» of the delete dialog and the second user's closed issue being reopened: not tried (budget on extra actions).
- A non-collaborator's view of a locked issue (ticket says only "other users cannot comment"): not tried.

## Test data
- Created and deleted: issue reconqa-fada4629 (#4).
- Left: issue reconqa-02a78b3a (#5) and issue reconqa-499d8a97 (#6): deleting needs the labadmin session, which ended when I logged out in the shared browser.
- Left: account reconqa-512c6f46@example.test (accounts are not deleted).
