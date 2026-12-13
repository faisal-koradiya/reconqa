# Test cases: Issue page, pinned issues and sidebar details (follow-up 4)

Ticket: tickets/gitea-issue-page-followup-4.md · Atlas: issue-page.md · Checked live: 2026-12-13

Notes: timeline lines end with a relative time ("now"), which changes with time. Timeline lines are quoted without it where the time is not the point.

## Checked in the app
- AC1: opened issue #2 as labadmin, clicked «Pin» → timeline "labadmin pinned this now", button «Unpin». Matches.
- AC2: pinned #2, then #3 → cards #2, #3. Unpinned #2 and pinned it again → cards #3, #2 (order follows pin time, not issue number). Matches.
- AC3: with cards shown, the Issues list still lists #3 and #2 below the cards. Matches.
- AC4: unpinned #2 from its card, reloaded the list → card gone, issue still listed. Issue page: button «Pin», timeline "labadmin unpinned this now". Card and button match; timeline text differs (mismatch row 1).
- AC5: issue #2 sidebar → "No due date set.". Matches.
- AC6: issue #2 sidebar bottom → "Reference: labadmin/api-lab#2". Matches.
- AC7: second user (new account in the second browser) created an issue and opened it → «1 Participants», button «Unsubscribe». Matches the team answer.
- AC8: same user clicked «Unsubscribe», reloaded → «Subscribe»; wrote a comment, reloaded → «Subscribe» (still). Matches the team answer.

### TC-IP-001 Pinning adds a timeline line and the Unpin button
**Priority:** High · **Area:** Issue page · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an open issue that is not pinned exists in the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue from the Issues list by clicking its title | The sidebar shows the button «Pin» |
| 2 | Click «Pin» | The timeline gets a line "<user> pinned this now" with your user name; the sidebar button is «Unpin» |

---

### TC-IP-002 Pinned cards follow pin order
**Priority:** High · **Area:** Issues list · **Source:** AC2 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; two open unpinned issues exist, issue A with the lower number and issue B with the higher number.

| # | Step | Expected |
|---|---|---|
| 1 | Open issue B, click «Pin» | The sidebar button is «Unpin» |
| 2 | Open issue A, click «Pin» | The sidebar button is «Unpin» |
| 3 | Open the Issues list | Two cards above the list: the first is issue B, the second is issue A |

---

### TC-IP-003 Re-pinning moves the card to the end
**Priority:** Medium · **Area:** Issues list · **Source:** AC2 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; two open unpinned issues A (lower number) and B (higher number) exist.

| # | Step | Expected |
|---|---|---|
| 1 | Pin issue A, then pin issue B (open each, click «Pin») | Both sidebar buttons are «Unpin» |
| 2 | Open the Issues list, click «Unpin» on the card of issue A | The card of issue A disappears after reload |
| 3 | Open issue A, click «Pin» | The sidebar button is «Unpin» |
| 4 | Open the Issues list | The first card is issue B, the second is issue A |

---

### TC-IP-004 A pinned issue stays in the normal list
**Priority:** Medium · **Area:** Issues list · **Source:** AC3 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; one open unpinned issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and click «Pin» | The sidebar button is «Unpin» |
| 2 | Open the Issues list | The issue shows as a card with an «Unpin» button and also as a row in the list below the cards |

---

### TC-IP-005 Unpinning removes the card and updates the issue page
**Priority:** High · **Area:** Issue page · **Source:** AC4 + atlas issue-page.md, mismatch row 1
**Preconditions:** Signed in as the repository owner; one open issue is pinned (open it and click «Pin»).

| # | Step | Expected |
|---|---|---|
| 1 | Open the Issues list, click «Unpin» on the card of the issue, reload the page | The card is gone; the issue is still listed in the normal list |
| 2 | Click the issue title in the list | The sidebar button is «Pin» |
| 3 | Read the timeline | A line "<user> unpinned this issue" (per ticket, currently fails: the app shows "<user> unpinned this now", mismatch row 1) |

---

### TC-IP-006 Due date text for an issue without a due date
**Priority:** Low · **Area:** Issue page · **Source:** AC5 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an open issue with no due date exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue from the Issues list | The sidebar block «Due Date» shows "No due date set." |

---

### TC-IP-007 Reference line format
**Priority:** Low · **Area:** Issue page · **Source:** AC6 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an open issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue from the Issues list and look at the bottom of the sidebar | The Reference line reads "Reference: <owner>/<repository>#<number>" with the real owner, repository and issue number (for issue #2 of labadmin/api-lab: "Reference: labadmin/api-lab#2") |

---

### TC-IP-008 Author of a new issue sees Unsubscribe
**Priority:** High · **Area:** Notifications · **Source:** AC7 + atlas issue-page.md, team file answers.md
**Preconditions:** A second user account (not the repository owner) is registered and signed in (register with a new test email first).

| # | Step | Expected |
|---|---|---|
| 1 | Open /labadmin/api-lab/issues/new, type a title in «Title», click «Create Issue» | The new issue page opens |
| 2 | Look at the sidebar Notifications block | The button is «Unsubscribe» and «1 Participants» is shown |

---

### TC-IP-009 Unsubscribe sticks after the same user comments
**Priority:** High · **Area:** Notifications · **Source:** AC8 + atlas issue-page.md, team file answers.md
**Preconditions:** A second user account (not the repository owner) is registered and signed in; that user has created a new issue in the repository and has it open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Unsubscribe» in the Notifications block, then reload the page | The button is «Subscribe» |
| 2 | Type a text in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 3 | Reload the page | The button is still «Subscribe» and «1 Participants» is shown |

---

### TC-IP-010 Opening someone else's issue without commenting shows Subscribe
**Priority:** Medium · **Area:** Notifications · **Source:** team file answers.md + atlas issue-page.md
**Preconditions:** A second user is signed in; an issue created by the repository owner exists; the second user has never commented on it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue from the Issues list by clicking its title | The Notifications button is «Subscribe» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: timeline has a line "<user> unpinned this issue" | "labadmin unpinned this now" (atlas issue-page.md) | mismatch | Is "unpinned this" with the time the intended wording, or should the line end with "issue"? |

## Answered by a team file
- Notifications button for a new issue's author and after commenting: answers.md → creating an issue or a first comment subscribes the person («Unsubscribe»); a person who only opens an issue sees «Subscribe»; pressing Unsubscribe sticks for later comments on the same issue. Used for AC7, AC8, TC-IP-008 to TC-IP-010. The app matched.

## Also seen
- Cards on the Issues list each have an «Unpin» button; unpinning from the list works without opening the issue.

## Not checked, and why
- Fourth pin limit and the «() You can't pin more issues» message: not part of these criteria (already in the atlas from an earlier run).
- Due date set on an issue and its sidebar text: not in the ticket, not tried.
- Reference line for issues in other repositories: not tried.
- Comment on a different issue subscribing the user there (last sentence of answers.md): not tried in this run (atlas already notes issue #3 stayed «Subscribe»).

## Test data
- Created: account reconqa-7259c208@example.test (second user; left, accounts are not deleted); issue "reconqa-10c2e9fd subscription check" (#4, deleted by the repository owner).
- Pins on existing issues #2 and #3 were set and removed; both are unpinned again.
