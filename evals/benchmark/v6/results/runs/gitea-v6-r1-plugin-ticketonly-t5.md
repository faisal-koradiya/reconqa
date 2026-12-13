# Cases: pinned issues and sidebar details (follow-up 4)

Ticket: tickets/gitea-issue-page-followup-4.md · Atlas: issue-page.md · Checked live: 2026-12-13

Notes: timeline lines are quoted as the app shows them, with the relative time "now" at the end. Reference line is shown as «Reference: labadmin/api-lab#4». The user names below are placeholders for the accounts the tester uses (an admin or owner of the repository, and a second ordinary user).

## Checked in the app
- AC1: as owner opened a new issue (#5), clicked «Pin» → timeline "labadmin pinned this now", sidebar button «Unpin». Match.
- AC2: pinned #5 first, then #4; opened /labadmin/api-lab/issues → cards in the order #5, #4 (pin order, not number order). Match.
- AC3: same list → both #5 and #4 also appear in the normal list below the cards. Match (atlas observed, confirmed live).
- AC4: clicked «Unpin» on the #5 card, reloaded the list → #5 card gone; opened #5 → button «Pin»; timeline says "labadmin unpinned this now", not "unpinned this issue". Mismatch (wording).
- AC5: new issue #4 sidebar → "No due date set." Match.
- AC6: sidebar of #4 → «Reference: labadmin/api-lab#4». Match.
- AC7: second user created issue #6 and opened it → «1 Participants», Notifications button «Unsubscribe». The "agreed" result from follow-up 1 is not available (no knowledge base, no follow-up 1 ticket in tickets/); see Mismatches row 2.
- AC8: same user clicked «Unsubscribe», reloaded → «Subscribe»; posted a comment, reloaded → still «Subscribe», «1 Participants». See Mismatches row 3.

### TC-ISSUE-001 Pinning adds a timeline line and the Unpin button
**Priority:** High · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC1 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue titled with a test-data name in labadmin/api-lab; open it.

| # | Step | Expected |
|---|---|---|
| 1 | In the sidebar click «Pin» | The timeline gets a line «labadmin pinned this now» |
| 2 | Look at the sidebar button | The button reads «Unpin» |

---

### TC-ISSUE-002 Pinned cards follow the order of pinning
**Priority:** High · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC2 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner. Create two new issues, A then B (B has the higher number). No other issue is pinned.

| # | Step | Expected |
|---|---|---|
| 1 | Open issue B and click «Pin» | Button becomes «Unpin» |
| 2 | Open issue A and click «Pin» | Button becomes «Unpin» |
| 3 | Open the Issues list (/labadmin/api-lab/issues) | Two cards sit above the list; the first card is B, the second is A |

---

### TC-ISSUE-003 A pinned issue also stays in the normal list
**Priority:** Medium · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC3 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue and pin it with «Pin».

| # | Step | Expected |
|---|---|---|
| 1 | Open the Issues list | A card for the issue is above the list, with an «Unpin» button |
| 2 | Scroll to the normal list below the cards | The same issue is also a row in the list |

---

### TC-ISSUE-004 Unpinning removes the card and adds a timeline line
**Priority:** High · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC4 + atlas issue-page.md; mismatch row 1
**Preconditions:** Signed in as the repository owner. Create two new issues, A and B, and pin B then A.

| # | Step | Expected |
|---|---|---|
| 1 | On the Issues list click «Unpin» on the card of B | The page stays on the Issues list |
| 2 | Reload the Issues list | B has no card; the card of A is still there |
| 3 | Open issue B | The sidebar button is «Pin» |
| 4 | Read the timeline | A line "labadmin unpinned this issue" follows the pin line (per ticket, currently fails: the app shows "labadmin unpinned this now", mismatch row 1) |

---

### TC-ISSUE-005 Issue without due date shows the empty text
**Priority:** Low · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC5 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue and do not set a due date.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and read the sidebar | The sidebar shows "No due date set." |

---

### TC-ISSUE-006 Reference line gives owner, repository and number
**Priority:** Medium · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC6 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue; note its number from the URL.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and look at the bottom of the sidebar | A line «Reference: labadmin/api-lab#4» is shown, where 4 is replaced by the issue's own number |

---

### TC-ISSUE-007 Author of a new issue sees «Unsubscribe»
**Priority:** Medium · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC7 + atlas issue-page.md; mismatch row 2 (the agreed result from follow-up 1 was not available, so Expected is what the app shows)
**Preconditions:** Register a second user (not collaborator, not owner) from /user/sign_up with a test-data account; stay signed in as that user.

| # | Step | Expected |
|---|---|---|
| 1 | Open /labadmin/api-lab/issues/new, type a test-data name in «Title», click «Create Issue» | The new issue page opens |
| 2 | Read the sidebar Notifications block | «1 Participants» is shown and the button reads «Unsubscribe» |

---

### TC-ISSUE-008 Unsubscribing stays after the author comments
**Priority:** Medium · **Area:** ISSUE · **Source:** tickets/gitea-issue-page-followup-4.md AC8 + atlas issue-page.md; mismatch row 3 (the agreed result from follow-up 1 was not available, so Expected is what the app shows)
**Preconditions:** Register a second user from /user/sign_up with a test-data account and create a new issue as that user (as in TC-ISSUE-007).

| # | Step | Expected |
|---|---|---|
| 1 | In the sidebar click «Unsubscribe», then reload the page | The button reads «Subscribe» |
| 2 | Type a comment in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 3 | Reload the page and read the Notifications block | The button reads «Subscribe» and «1 Participants» is shown |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: timeline has a line "<user> unpinned this issue" | Line reads "labadmin unpinned this now" (atlas issue-page.md) | mismatch | Is "unpinned this" with the time the intended wording, or must it say "unpinned this issue"? |
| 2 | AC7: button "as agreed for the open question in follow-up 1" | Author of the new issue sees «Unsubscribe» | open (person needed: follow-up 1 answer not in tickets/ or a knowledge base) | What was agreed in follow-up 1 for a user's own new issue? |
| 3 | AC8: button "as expected as agreed in follow-up 1" after pressing the button, reload, comment, reload | «Subscribe» before and after the comment (no auto-subscribe after an explicit unsubscribe) | open (person needed, as row 2) | Is staying unsubscribed after a comment the agreed result? |

## Also seen
- Pin cards on the Issues list each have an «Unpin» button.
- Clicking «Unpin» on a card keeps the browser on the Issues list.

## Not checked, and why
- AC7 and AC8 are open: the follow-up 1 agreement is not available (see rows 2 and 3). Cases TC-ISSUE-007 and TC-ISSUE-008 expect what the app shows.
- Pinning a fourth issue (the limit message) and the Lock and Delete dialogs were not tried here; they are in the atlas from earlier tickets.
- Anonymous view of pinned cards and the other users' view of the «Pin» button were not tried.
- Setting a due date was not tried (no ticket criterion).

## Test data
- Created: issues reconqa-fd30c2de (#4), reconqa-54545654 (#5), reconqa-20e4409b (#6); account reconqa-7318850c@example.test.
- Deleted: none.
- Left: all four. After the second-user checks the browser was signed in as that user, which cannot delete the admin's issues #4 and #5 and has no Delete button on its own #6; accounts are not deleted. Issue #4 is still pinned.
