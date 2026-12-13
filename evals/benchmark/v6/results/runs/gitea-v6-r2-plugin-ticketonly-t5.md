# Test cases: pinned issues and sidebar details (follow-up 4)

Ticket: tickets/gitea-issue-page-followup-4.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: timeline entries are written as shown on the page. The "Reference" sidebar line shows the text "Reference: <owner>/<repository>#<number>".

### TC-ISSUE-001 Pinning adds a timeline line and the button becomes Unpin
**Priority:** High · **Area:** Issue page · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue (title from test data) in the repository and open it.

| # | Step | Expected |
|---|---|---|
| 1 | In the sidebar, click «Pin» | The timeline shows the user name followed by "pinned this" and "now" |
| 2 | Look at the sidebar button | The button is labelled «Unpin» |

---

### TC-ISSUE-002 Pinned cards follow the pinning order
**Priority:** High · **Area:** Issues list · **Source:** AC2 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create issue A, then issue B (so B has the higher number). No other issue is pinned.

| # | Step | Expected |
|---|---|---|
| 1 | Open issue B and click «Pin» | The button becomes «Unpin» |
| 2 | Open issue A and click «Pin» | The button becomes «Unpin» |
| 3 | Open the Issues list | Two cards are above the list: the first is issue B (pinned first), the second is issue A |

---

### TC-ISSUE-003 A pinned issue also stays in the normal list
**Priority:** Medium · **Area:** Issues list · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create an issue and pin it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Issues list | A card for the issue is above the list, with the button «Unpin» |
| 2 | Look at the list below the cards | The same issue is also listed as a normal row |

---

### TC-ISSUE-004 Unpinning removes the card and shows the timeline line
**Priority:** High · **Area:** Issue page · **Source:** AC4, mismatch row 1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create an issue, pin it, then open it.

| # | Step | Expected |
|---|---|---|
| 1 | In the sidebar, click «Unpin» | The button becomes «Pin» |
| 2 | Reload the page | The sidebar button is «Pin» |
| 3 | Look at the timeline | A line "<user> unpinned this issue" is shown (per ticket, currently fails: the app shows "unpinned this" without the word "issue", mismatch row 1) |
| 4 | Open the Issues list | No card for the issue is above the list |

---

### TC-ISSUE-005 Issue without a due date shows the empty text
**Priority:** Low · **Area:** Issue page · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the «Due Date» block in the sidebar | The text "No due date set." is shown |

---

### TC-ISSUE-006 Reference line shows owner, repository and number
**Priority:** Medium · **Area:** Issue page · **Source:** AC6, Also seen + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue and open it; note its number from the heading.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the Reference line near the bottom of the sidebar | The line reads "Reference: <owner>/<repository>#<number>" with the number from the heading |

---

### TC-ISSUE-007 Notifications button for a second user on their own new issue
**Priority:** Medium · **Area:** Issue page · **Source:** AC7 (open, mismatch row 2) + atlas gitea-issue-page.md
**Preconditions:** Register a second account with test data and sign in as it; it is not the owner or a collaborator of the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Issue», enter a title and click «Create Issue» | The new issue opens |
| 2 | Look at the «Notifications» block | The button is «Unsubscribe» (as seen in the app earlier; the value agreed in follow-up 1 was not available, see row 2) |

---

### TC-ISSUE-008 Notifications button after pressing it and commenting
**Priority:** Medium · **Area:** Issue page · **Source:** AC8 (open, mismatch row 3) + atlas gitea-issue-page.md
**Preconditions:** A second account as in TC-ISSUE-007, and an issue created by the owner that the second user has not commented on.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open the issue and note the «Notifications» button | The button is «Subscribe» |
| 2 | Click the «Notifications» button, then reload | The button state after the click is recorded for the open question in row 3 |
| 3 | Type a comment in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 4 | Reload the page | The button is «Unsubscribe» and «2 Participants» is shown (as seen earlier when commenting without pressing the button) |

---

## Checked in the app
- AC1: as labadmin on a new issue clicked «Pin» → timeline "pinned this" with "now", button «Unpin».
- AC2: pinned #5 then #4, opened the Issues list → cards in order #5, #4.
- AC3: same list → both pinned issues also in the normal list below.
- AC4: clicked «Unpin» on #5, reloaded → button «Pin», timeline "unpinned this now", card gone from the list.
- AC5: new issue sidebar → "No due date set.".
- AC6: new issue #5 sidebar → "Reference: labadmin/api-lab#5".

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: timeline line "<user> unpinned this issue" | "unpinned this" (no "issue") | mismatch | Should the timeline text include "issue"? |
| 2 | AC7: button "as agreed in follow-up 1" | Follow-up 1 answer is not in the knowledge base; the app (atlas, observed earlier) shows «Unsubscribe» on the user's own new issue | open (person needed: agreed answer missing) | What was agreed in follow-up 1? |
| 3 | AC8: button "as agreed in follow-up 1" after pressing and commenting | Not checked live; atlas shows «Unsubscribe» after commenting | open (person needed: agreed answer missing) | What was agreed in follow-up 1? |

## Also seen
- The Reference line has the prefix "Reference:" before the owner/repository#number text.

## Not checked, and why
- AC7 and AC8 live: need the agreed answer from follow-up 1 (not in the knowledge base), and a second account would need logging out of the saved session. Cases TC-ISSUE-007 and TC-ISSUE-008 rely on earlier atlas observations.
- Pin limit (fourth pin), lock, time tracker and other sidebar controls: not part of this ticket.

## Test data
- Created and deleted: issues reconqa-d890e8ea (#4) and reconqa-264c7a74 (#5). Nothing left.
