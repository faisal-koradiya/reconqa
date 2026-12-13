# Test cases: issue page, delete, unlock, who may close, subscription

Ticket: tickets/gitea-issue-page-followup-3.md · Atlas: issue-page.md · Checked live: 2026-12-13

Notes: the timeline shows "now" after each event line. The «Lock conversation» and «Unlock conversation» dialogs show their points as a dash list. Issue numbers differ per run; use the number your new issue gets.

## Checked in the app
- AC1: as labadmin opened «Delete» on a new issue → dialog «Delete this issue?» with the ticket's question text and buttons «No» and «Yes»; «No» closed it and the issue stayed. Matches.
- AC2: pressed «Yes» → Issues list. Opened the old address → "Page Not Found" / "404 Not Found". Created a new issue → got the next number (#6 after deleting #4 while #5 existed). Matches.
- AC3: locked issue shows «Unlock conversation»; dialog «Unlock conversation on this issue.» with both points and buttons «Cancel» and «Unlock». Matches.
- AC4: pressed «Unlock» → timeline "labadmin unlocked this conversation now"; sidebar «Lock conversation». Matches.
- AC5: «Lock conversation» dialog text says other users cannot add new comments and that you and other collaborators can still leave comments others can see. Matches. «Cancel» closes it with no change.
- AC6: second user (reconqa-c7f53290) created an issue, pressed «Close Issue» → timeline "reconqa-c7f53290 closed this issue now", button «Reopen Issue»; labadmin's browser after reload shows the same. Matches.
- AC7: per answers.md: second user's first comment on labadmin's issue; after reload Notifications button «Unsubscribe» (was «Subscribe» before). Matches the team answer.
- AC8: second user only opened another issue (#3) → «Subscribe». Matches the team answer.

### TC-ISSUE-001 Delete dialog text and buttons
**Priority:** High · **Area:** Issue page · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue in the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new issue and click «Delete» in the sidebar | Dialog titled «Delete this issue?» shows "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)" with buttons «No» and «Yes» |

---

### TC-ISSUE-002 Delete dialog No keeps the issue
**Priority:** Medium · **Area:** Issue page · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Delete» in the sidebar | The delete dialog opens |
| 2 | Click «No» | The dialog closes; the issue page is still shown at the same address |

---

### TC-ISSUE-003 Deleting an issue returns to the list and frees no number
**Priority:** High · **Area:** Issue page · **Source:** AC2 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create issue A and then issue B (B's number is A's number plus 1). Note A's address.

| # | Step | Expected |
|---|---|---|
| 1 | Open issue A, click «Delete», click «Yes» | The browser shows the Issues list; issue A is not listed |
| 2 | Open A's old address | A page titled "Page Not Found" is shown with "404 Not Found" |
| 3 | Create a new issue | The new issue's number is B's number plus 1 (A's number is not reused) |

---

### TC-ISSUE-004 Unlock dialog on a locked issue
**Priority:** High · **Area:** Issue page · **Source:** AC3 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue, click «Lock conversation» and click «Lock» without choosing a reason.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the sidebar of the locked issue | The button reads «Unlock conversation» |
| 2 | Click «Unlock conversation» | Dialog «Unlock conversation on this issue.» shows "Everyone would be able to comment on this issue once more." and "You can always lock this issue again in the future." with buttons «Cancel» and «Unlock» |

---

### TC-ISSUE-005 Unlocking restores Lock conversation
**Priority:** High · **Area:** Issue page · **Source:** AC4 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue, lock it without a reason.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Unlock conversation», then click «Unlock» | The timeline shows "<your user name> unlocked this conversation" |
| 2 | Look at the sidebar | The button reads «Lock conversation» |

---

### TC-ISSUE-006 Lock dialog explains who can comment
**Priority:** Medium · **Area:** Issue page · **Source:** AC5 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation» | Dialog «Lock conversation on this issue.» shows "Other users cannot add new comments to this issue." and "You and other collaborators with access to this repository can still leave comments that others can see." |
| 2 | Click «Cancel» | The dialog closes; the sidebar button still reads «Lock conversation» |

---

### TC-ISSUE-007 Second user closes own issue
**Priority:** High · **Area:** Issue page · **Source:** AC6 + atlas issue-page.md
**Preconditions:** Register a second user (reconqa-<random>@example.test) who is not a collaborator; as that user create an issue in the owner's repository.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the issue and click «Close Issue» | The timeline shows "<second user> closed this issue" |
| 2 | Look at the comment box buttons | The button reads «Reopen Issue» |
| 3 | As the owner, open the same issue and reload | The timeline shows "<second user> closed this issue" and the button reads «Reopen Issue» |

---

### TC-ISSUE-008 First comment subscribes the commenter
**Priority:** High · **Area:** Issue page · **Source:** AC7 + answers.md (team answer) + atlas issue-page.md
**Preconditions:** Owner creates an issue; register a second user who is not a collaborator.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the owner's issue | Notifications block shows the button «Subscribe» |
| 2 | Type a comment and click «Comment»; reload the page | Notifications block shows the button «Unsubscribe» |

---

### TC-ISSUE-009 Only opening an issue does not subscribe
**Priority:** Medium · **Area:** Issue page · **Source:** AC8 + answers.md (team answer) + atlas issue-page.md
**Preconditions:** Owner creates an issue; register a second user who is not a collaborator.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the owner's issue without commenting and reload | Notifications block shows the button «Subscribe» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| – | No mismatches found for AC1-AC8 | – | – | – |

## Answered by a team file
- AC7, AC8: answers.md says creating or writing the first comment subscribes the person («Unsubscribe»); only opening leaves «Subscribe». The app did the same. Not recorded in the knowledge base yet.
- answers.md does not say what happens after the second user presses «Unsubscribe» and comments again (not asked by AC7 or AC8).

## Also seen
- A second user who creates their own issue is shown as «1 Participants» and «Unsubscribe».
- The Lock dialog without a reason gives the timeline "labadmin locked and limited conversation to collaborators now".

## Not checked, and why
- Unlock dialog «Cancel» button: not tried (extra budget kept for other buttons).
- Closing an issue of another user's by the second user (not author): not tried; outside the ticket.
- After «Unsubscribe», a later comment does not resubscribe (rule in answers.md): not in AC7/AC8, not tried.
- Locked issue seen by a non-collaborator: not tried.

## Test data
- Created and deleted: issue reconqa-f790ac67 (#4), issue reconqa-7caf1c6c (#5, by second user, deleted by owner), issue reconqa-dab4b6b7 (#6).
- Left: account reconqa-c7f53290@example.test (second user; accounts are not deleted).
