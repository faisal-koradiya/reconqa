Ticket: tickets/gitea-issue-page.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Header notes: the repository is labadmin/api-lab, Gitea 28.4.0. Timeline lines start with the user name of whoever acted. Every case creates its own issue; give it a title from the test-data list (prefix reconqa).

## Checked in the app
- AC1: opened a new issue, looked at the comment box with nothing typed → «Comment» is disabled, «Close Issue» is shown.
- AC2: typed text into «Leave a comment» → the button changed from «Close Issue» to «Close with Comment»; «Comment» became enabled.
- AC3: clicked «Close with Comment» → state «Closed», timeline "closed this issue", button «Reopen Issue»; clicked «Reopen Issue» → state «Open», timeline "reopened this issue".
- AC4: clicked «Pin» → sidebar button «Unpin»; the Issues list shows a card with «Unpin» above the list; the same issue is also still in the normal list below → mismatch row 1.
- AC5: pinned three issues, then clicked «Pin» on a fourth → toast "() You can't pin more issues"; button stayed «Pin».
- AC6: opened «Lock conversation» and the «Reason for locking» drop-down → options (blank), «Too heated», «Off-topic», «Spam», «Resolved»; no «Other» → mismatch row 2.
- AC7: locked with «Too heated» → timeline "locked as Too heated and limited conversation to collaborators".
- AC8: signed up a second user in the second browser and opened the locked issue → no comment box and no message.

### TC-issue-001 Comment button is disabled while the comment box is empty
**Priority:** High · **Area:** issue · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue in api-lab with a test-data title.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new issue from the Issues list by clicking its title | The issue page shows the comment box «Leave a comment» |
| 2 | Look at the buttons under the comment box without typing | «Comment» is disabled and «Close Issue» is shown |

---

### TC-issue-002 Comment button is enabled once text is typed
**Priority:** Medium · **Area:** issue · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue in api-lab with a test-data title and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click into «Leave a comment» and type one word | «Comment» is enabled |
| 2 | Delete the typed word | «Comment» is disabled again |

---

### TC-issue-003 Close button label changes when text is typed
**Priority:** High · **Area:** issue · **Source:** AC2 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue in api-lab with a test-data title and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the buttons under the empty comment box | The button reads «Close Issue» |
| 2 | Type one word into «Leave a comment» | The button reads «Close with Comment» |
| 3 | Delete the typed word | The button reads «Close Issue» again |

---

### TC-issue-004 Closing an issue with a comment is recorded and can be reopened
**Priority:** High · **Area:** issue · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue in api-lab with a test-data title and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Type one word into «Leave a comment» and click «Close with Comment» | The state label shows «Closed» |
| 2 | Look at the timeline | A line shows the signed-in user name followed by «closed this issue» |
| 3 | Look at the buttons under the comment box | «Reopen Issue» is shown |
| 4 | Click «Reopen Issue» | The state label shows «Open» and the timeline gets a line with the user name followed by «reopened this issue» |

---

### TC-issue-005 Pinning an issue shows Unpin and a card on the Issues page
**Priority:** High · **Area:** issue · **Source:** AC4 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Fewer than 3 issues are pinned in api-lab. Create a new issue with a test-data title and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Pin» in the sidebar | The sidebar button reads «Unpin» |
| 2 | Open the Issues page of api-lab | A card with the issue title and an «Unpin» button is shown above the list |

---

### TC-issue-006 A pinned issue is not repeated in the normal list
**Priority:** Medium · **Area:** issue · **Source:** AC4 (mismatch row 1) + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Fewer than 3 issues are pinned in api-lab. Create a new issue with a test-data title, open it and click «Pin».

| # | Step | Expected |
|---|---|---|
| 1 | Open the Issues page of api-lab | The issue is shown as a card above the list |
| 2 | Look through the normal list below the card | The issue does not appear in the list (per ticket, currently fails: the app shows it again in the list, mismatch row 1) |

---

### TC-issue-007 Pinning over the limit is refused
**Priority:** High · **Area:** issue · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create four issues with test-data titles. Open each of the first three and click «Pin».

| # | Step | Expected |
|---|---|---|
| 1 | Open the fourth issue and click «Pin» | A message "You can't pin more issues" is shown |
| 2 | Look at the sidebar | The button still reads «Pin» |
| 3 | Open the Issues page of api-lab | Three cards are shown above the list; the fourth issue is not one of them |

---

### TC-issue-008 Lock dialog offers the five reasons
**Priority:** Medium · **Area:** issue · **Source:** AC6 (mismatch row 2) + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue in api-lab with a test-data title and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation» in the sidebar | A dialog titled «Lock conversation on this issue.» opens with «Reason for locking», «Cancel» and «Lock» |
| 2 | Open the «Reason for locking» drop-down | The options include «Too heated», «Off-topic», «Spam» and «Resolved» |
| 3 | Look for the fifth reason | An option named «Other» is offered (per ticket, currently fails: the app shows only a blank option after the four named ones, mismatch row 2) |

---

### TC-issue-009 Locking as Too heated is recorded in the timeline
**Priority:** High · **Area:** issue · **Source:** AC7 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner. Create a new issue in api-lab with a test-data title and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation», choose «Too heated» in «Reason for locking» and click «Lock» | The dialog closes |
| 2 | Look at the timeline | A line shows the user name, «locked as», «Too heated» and «and limited conversation to collaborators» |
| 3 | Look at the sidebar | The button reads «Unlock conversation» |

---

### TC-issue-010 Non-collaborator cannot comment on a locked issue
**Priority:** High · **Area:** issue · **Source:** AC8 + atlas gitea-issue-page.md
**Preconditions:** Create a new issue in api-lab as the repository owner and lock it with «Too heated». Register a second user on the sign-up page (not added as a collaborator) in a second browser.

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open the locked issue | The issue page opens and the timeline shows the lock line |
| 2 | (second user) Scroll to the end of the page | No comment box and no «Comment» button are shown |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: a pinned issue is not repeated in the normal list below the card | The pinned issue is shown both as a card and in the normal list | mismatch | Should a pinned issue be hidden from the normal list? |
| 2 | AC6: reasons are Too heated, Off-topic, Spam, Resolved and Other | Options are a blank one, Too heated, Off-topic, Spam, Resolved; no Other | mismatch | Is the blank option meant to be "Other"? |

## Also seen
- The pin-limit message reads "() You can't pin more issues" with an empty "()" in front; the limit was 3 pinned issues.
- The timeline shows the reason as "Too heated" (capital T); the ticket writes it in lower case.
- The second user sees no message explaining why the comment box is missing.
- The confirm dialog for deleting an issue has «No» and «Yes».

## Not checked, and why
- «Unpin» on the issue page and the Issues list: not tried (budget).
- «Close Issue» without a comment: not tried.
- Locking with «Off-topic», «Spam», «Resolved» or the blank reason: not tried.
- «Unlock conversation»: not tried.
- Whether a collaborator can still comment on a locked issue: needs a collaborator account (permission change, forbidden action).
- The «No» button in the delete dialog: not tried.
- The «Cancel» button in the lock dialog: not tried.

## Test data
- Created issues reconqa-561531cb, reconqa-1dff7abc, reconqa-5db58f92, reconqa-a2fe65e6 (api-lab): all deleted.
- Created account reconqa-16e9d653@example.test (second user): left, accounts are not deleted.
