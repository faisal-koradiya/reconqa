# Cases: Issue page: pinned issues and the sidebar details

Ticket: tickets/gitea-issue-page-followup-4.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: texts are quoted as the app shows them. Timeline lines show the user name before the text and "now" after it. Cases use the owner account of the repository labadmin/api-lab and, where stated, a second newly registered account (use a second browser or private window).

## Checked in the app
- AC1: as the owner opened a new issue, clicked «Pin» → timeline showed "pinned this" with the owner name and "now"; the sidebar button became «Unpin». Matches.
- AC2: pinned #5 first, then #4 (after unpinning and pinning #4 again) → cards above the list were #5, #4. Matches (also #4, #5 when pinned in that order).
- AC3: with two pinned issues, both were also in the normal list below the cards. Matches.
- AC4: clicked «Unpin» on #4 and reloaded → the card was gone, the sidebar button was «Pin», the timeline showed "unpinned this now". The ticket says "unpinned this issue". Mismatch row 1.
- AC5: a new issue's «Due Date» block showed "No due date set.". Matches.
- AC6: the sidebar showed "Reference: labadmin/api-lab#4" for issue #4. Matches (the line starts with "Reference:").
- AC7: the second user created issue #6 and opened it → «Notifications» button «Unsubscribe». Matches the team answer.
- AC8: the second user pressed «Unsubscribe», reloaded (button «Subscribe»), wrote a comment, reloaded → «Subscribe». Matches the team answer.

### TC-ISSUE-001 Pinning adds a timeline line and the Unpin button
**Priority:** High · **Area:** Issue page · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue with any title.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new issue and click the sidebar button «Pin» | The timeline shows "pinned this" after the owner's name, followed by "now" |
| 2 | Look at the sidebar | The button «Unpin» is shown instead of «Pin» |

---

### TC-ISSUE-002 Pinned cards follow the order of pinning
**Priority:** High · **Area:** Issue list · **Source:** AC2 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner; no issues pinned; create issues A and B (B has the higher number).

| # | Step | Expected |
|---|---|---|
| 1 | Open issue B and click «Pin» | The button «Unpin» is shown |
| 2 | Open issue A and click «Pin» | The button «Unpin» is shown |
| 3 | Open the Issues list | The first card above the list is B, the second is A |
| 4 | Open issue B, click «Unpin», open issue B again and click «Pin»; open the Issues list | The first card is A, the second is B |

---

### TC-ISSUE-003 A pinned issue is still in the normal list
**Priority:** Medium · **Area:** Issue list · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner; create an issue and pin it with «Pin».

| # | Step | Expected |
|---|---|---|
| 1 | Open the Issues list | A card with the issue title and the button «Unpin» is shown above the list |
| 2 | Look at the normal list below the cards | The same issue is also listed there |

---

### TC-ISSUE-004 Unpinning removes the card and adds a timeline line
**Priority:** High · **Area:** Issue page · **Source:** AC4 + atlas gitea-issue-page.md, mismatch row 1
**Preconditions:** Signed in as the owner; create an issue and pin it with «Pin».

| # | Step | Expected |
|---|---|---|
| 1 | On the issue page click «Unpin», then reload the page | The sidebar button is «Pin» |
| 2 | Look at the timeline | A line "<user> unpinned this issue" is shown (per ticket, currently fails: the app shows "unpinned this" followed by "now", mismatch row 1) |
| 3 | Open the Issues list | No card for the issue is shown above the list |

---

### TC-ISSUE-005 Issue without a due date
**Priority:** Low · **Area:** Issue page · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner; create an issue without a due date.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and look at the «Due Date» block in the sidebar | The text "No due date set." is shown |

---

### TC-ISSUE-006 Reference line in the sidebar
**Priority:** Low · **Area:** Issue page · **Source:** AC6 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner; create an issue and note its number.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and look at the bottom of the sidebar | The line reads "Reference: labadmin/api-lab#" followed by the issue number |

---

### TC-ISSUE-007 Issue creator is subscribed automatically
**Priority:** High · **Area:** Issue page · **Source:** AC7 + team answers.md + atlas gitea-issue-page.md
**Preconditions:** Register a second account with a name from the test data; sign in with it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the New Issue page of labadmin/api-lab, type a title and click «Create Issue» | The new issue page opens |
| 2 | Look at the «Notifications» block in the sidebar | The button «Unsubscribe» is shown |

---

### TC-ISSUE-008 Unsubscribe sticks after a later comment
**Priority:** High · **Area:** Issue page · **Source:** AC8 + team answers.md + atlas gitea-issue-page.md
**Preconditions:** Register a second account; sign in with it; create an issue (the «Notifications» button is «Unsubscribe»).

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Notifications» button «Unsubscribe», then reload the page | The button «Subscribe» is shown |
| 2 | Type a text into the box «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 3 | Reload the page | The button «Subscribe» is still shown |

---

### TC-ISSUE-009 Only opening another person's issue does not subscribe
**Priority:** Medium · **Area:** Issue page · **Source:** team answers.md + atlas gitea-issue-page.md
**Preconditions:** Owner creates an issue; register a second account and sign in with it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's issue as the second user | The «Notifications» button is «Subscribe» |
| 2 | Type a text into «Leave a comment», click «Comment» and reload | The button «Unsubscribe» is shown |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: timeline line "<user> unpinned this issue" | The timeline shows "unpinned this" followed by "now"; no word "issue" | mismatch | Should the unpin line say "unpinned this issue", or is the app text correct? |

## Answered by a team file
- Notifications button for the creator and after a comment (AC7, AC8): answers.md → creating an issue or a first comment subscribes the person, so «Unsubscribe» is shown; opening only keeps «Subscribe»; after pressing Unsubscribe later comments on the same issue do not resubscribe.

## Also seen
- The timeline keeps "pinned this" after an unpin, and adds the unpin line below it.
- Pinning an issue a second time puts it last among the cards (order is by time of pinning).

## Not checked, and why
- Pinning more than three issues (banner already in the atlas) and pinned-card order with three cards.
- Due date set to a value, and the Reference line for another repository or owner.
- Sidebar as a non-owner second user for the Pin controls (already in the atlas from follow-up 3).

## Test data
- Created and deleted: issues reconqa-9d3b9b8b (#4), reconqa-00a76077 (#5), reconqa-e595ca3b (#6, by the second user, deleted by the owner).
- Left: account reconqa-e7f27a6d@example.test (accounts are not deleted).
