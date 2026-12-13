# Test cases: issue page, delete / unlock / close / subscription

Ticket: tickets/gitea-issue-page-followup-3.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: Users: "owner" = the repository owner labadmin; "second user" = a separate signed-up account that is neither author nor collaborator of the owner's repository. Repository: labadmin/api-lab. Button texts are quoted as written in the app.

## Checked in the app
- AC1: as owner opened an issue and clicked «Delete» → dialog «Delete this issue?» with the ticket's exact question text and buttons «No», «Yes»; «No» closed the dialog and the page stayed on the issue. Matches.
- AC2: clicked «Yes» → browser went to the Issues list; opening the old address gave HTTP 404, «Page Not Found»; the next issue created got the next number (#4 deleted, next was #5). Matches.
- AC3: locked an issue, then clicked «Unlock conversation» → dialog «Unlock conversation on this issue.» with both points and buttons «Cancel», «Unlock»; «Cancel» kept it locked. Matches.
- AC4: clicked «Unlock» → timeline "unlocked this conversation", sidebar button «Lock conversation». Matches.
- AC5: clicked «Lock conversation» → dialog text contains "Other users cannot add new comments to this issue." and "You and other collaborators with access to this repository can still leave comments that others can see.". Matches.
- AC6: as second user created an issue and clicked «Close Issue» → timeline "closed this issue", button «Reopen Issue»; owner loaded the issue and saw the same. Matches.
- AC7: second user wrote a first comment on the owner's issue, reloaded → «Notifications» shows «Unsubscribe» (agrees with the team answer). Matches.
- AC8: second user only opened the owner's issue → «Notifications» shows «Subscribe». Matches.

### TC-ISSUE-001 Delete dialog text and buttons
**Priority:** Medium · **Area:** Issue page · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Create an issue titled with a test-data name in labadmin/api-lab and stay on its page.

| # | Step | Expected |
|---|---|---|
| 1 | In the sidebar click «Delete» | A dialog titled «Delete this issue?» opens with the text "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)" and the buttons «No» and «Yes» |
| 2 | Click «No» | The dialog closes and the issue page stays open |

---

### TC-ISSUE-002 Confirming delete returns to the list and the number is not reused
**Priority:** High · **Area:** Issue page · **Source:** AC2 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Create an issue (note its number N) and stay on its page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Delete», then click «Yes» | The browser shows the Issues list (URL ends with /issues) and the issue is not in it |
| 2 | Open the address of issue N directly | A «Page Not Found» page is shown with "404 Not Found" |
| 3 | Open /labadmin/api-lab/issues/new, type a new test-data title in «Title» and click «Create Issue» | The new issue's number is N + 1 |

---

### TC-ISSUE-003 Unlock dialog text and Cancel
**Priority:** Medium · **Area:** Issue page · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Create an issue, click «Lock conversation» and click «Lock» so the issue is locked.

| # | Step | Expected |
|---|---|---|
| 1 | In the sidebar click «Unlock conversation» | A dialog titled «Unlock conversation on this issue.» opens with the points "Everyone would be able to comment on this issue once more." and "You can always lock this issue again in the future.", and the buttons «Cancel» and «Unlock» |
| 2 | Click «Cancel» | The dialog closes and the sidebar button is still «Unlock conversation» |

---

### TC-ISSUE-004 Unlocking updates timeline and sidebar
**Priority:** High · **Area:** Issue page · **Source:** AC4 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Create an issue and lock it (click «Lock conversation», then «Lock»).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Unlock conversation», then click «Unlock» | The timeline shows "unlocked this conversation" after the owner's name |
| 2 | Look at the sidebar | The button is «Lock conversation» |

---

### TC-ISSUE-005 Lock dialog explains who can comment
**Priority:** Low · **Area:** Issue page · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Create an issue and stay on its page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation» | The dialog «Lock conversation on this issue.» opens |
| 2 | Read the dialog text | It says "Other users cannot add new comments to this issue." and "You and other collaborators with access to this repository can still leave comments that others can see." |
| 3 | Click «Cancel» | The dialog closes; the issue stays unlocked |

---

### TC-ISSUE-006 Second user closes their own issue
**Priority:** High · **Area:** Issue page · **Source:** AC6 + atlas gitea-issue-page.md
**Preconditions:** A second user account is signed up and signed in (a separate browser session). The owner is signed in in another session.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open /labadmin/api-lab/issues/new, type a test-data title in «Title», click «Create Issue» | The new issue page opens |
| 2 | Click «Close Issue» | The timeline shows "closed this issue" after the second user's name and the button is «Reopen Issue» |
| 3 | As the owner open the same issue | The timeline shows "closed this issue" by the second user and the button is «Reopen Issue» |

---

### TC-ISSUE-007 First comment on someone else's issue subscribes the commenter
**Priority:** Medium · **Area:** Issue page · **Source:** AC7 + atlas gitea-issue-page.md
**Preconditions:** The owner has created an issue. A second user is signed in in a separate session.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open the owner's issue and type text in «Leave a comment», click «Comment» | The comment appears in the timeline |
| 2 | Reload the page | The «Notifications» block shows the button «Unsubscribe» and "2 Participants" |

---

### TC-ISSUE-008 Only opening someone else's issue does not subscribe
**Priority:** Medium · **Area:** Issue page · **Source:** AC8 + atlas gitea-issue-page.md
**Preconditions:** The owner has created an issue. A second user is signed in in a separate session and has not commented on it.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open the owner's issue | The «Notifications» block shows the button «Subscribe» and "1 Participants" |

---

### TC-ISSUE-009 Unsubscribing sticks after a later comment
**Priority:** Medium · **Area:** Issue page · **Source:** team answer (answers.md) for AC7 + atlas gitea-issue-page.md
**Preconditions:** The owner has created an issue. A second user is signed in in a separate session, has written a first comment on it and the «Notifications» button is «Unsubscribe».

| # | Step | Expected |
|---|---|---|
| 1 | As the second user click «Unsubscribe» in the «Notifications» block | The button changes to «Subscribe» |
| 2 | Type a second comment in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 3 | Reload the page | The «Notifications» button is «Subscribe» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| – | No mismatches found: all eight criteria match the app. | – | – | – |

## Answered by a team file
- AC7, AC8: answers.md. "Creating an issue or writing the first comment subscribes automatically (Unsubscribe); a person who only opens an issue sees Subscribe; Unsubscribe sticks; subscription is per issue." The app agrees; TC-ISSUE-007, -008 and -009 follow it.

## Also seen
- A second user who creates an issue is subscribed automatically (button «Unsubscribe», "1 Participants").
- The second user's sidebar has no «Pin», «Lock conversation» or «Delete» buttons.
- Locking without a reason shows "locked and limited conversation to collaborators" in the timeline.

## Not checked, and why
- That a comment on a different issue subscribes the commenter there (part of the team answer): not tried.
- «Reopen Issue» by the second user, and the lock dialog «Reason for locking» options: already mapped earlier / not part of this ticket.
- Closing an issue with the comment box filled («Close with Comment»): not tried here.

## Test data
- Created and deleted: issues reconqa-100b6026 (#4), reconqa-ad56804e (#5), reconqa-7a17c6d5 (#6, second user's, deleted by the owner).
- Left: account reconqa-15096838@example.test (accounts are not deleted).
