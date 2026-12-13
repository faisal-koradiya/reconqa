Ticket: tickets/gitea-issue-page.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: the checks ran as the already signed-in user labadmin in repository labadmin/api-lab. Timeline lines end with a time ("now"). Every case creates its own issue first (title from the test-data list, prefix reconqa).

## Checked in the app
- AC1: opened a new issue, looked at the comment box with it empty → «Comment» is disabled.
- AC2: typed "hello" in the comment box → «Close Issue» became «Close with Comment».
- AC3: clicked «Close with Comment» → timeline "closed this issue", button «Reopen Issue»; clicked it → "reopened this issue", button «Close Issue» again.
- AC4: clicked «Pin» → sidebar shows «Unpin»; Issues page shows a card with the issue and «Unpin», and the same issue is also still in the normal list below.
- AC5: pinned three issues, then clicked «Pin» on a fourth → banner «() You can't pin more issues», button stays «Pin» (server answered 400).
- AC6: opened «Lock conversation» → list «Reason for locking» offers (empty), «Too heated», «Off-topic», «Spam», «Resolved»; no «Other».
- AC7: locked with «Too heated» → timeline "locked as Too heated and limited conversation to collaborators".
- AC8: not checked (see Not checked).

### TC-ISSUE-001 Comment button is disabled while the comment box is empty
**Priority:** High · **Area:** issue page · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as a repository maintainer; create an issue in the repository and open its page.

| # | Step | Expected |
|---|---|---|
| 1 | Scroll to the comment box at the bottom without typing | The button «Comment» is disabled |
| 2 | Type "hello" in «Leave a comment» | The button «Comment» becomes usable |
| 3 | Delete the typed text | The button «Comment» is disabled again |

---

### TC-ISSUE-002 Close button label changes when text is typed
**Priority:** Medium · **Area:** issue page · **Source:** AC2 + atlas gitea-issue-page.md
**Preconditions:** Signed in as a maintainer; create an open issue and open its page.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the buttons under the comment box | The button «Close Issue» is shown |
| 2 | Type "hello" in «Leave a comment» | The button is labelled «Close with Comment» |
| 3 | Delete the typed text | The button is labelled «Close Issue» again |

---

### TC-ISSUE-003 Close and reopen an issue is recorded in the timeline
**Priority:** High · **Area:** issue page · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as a maintainer; create an open issue and open its page.

| # | Step | Expected |
|---|---|---|
| 1 | Type "hello" in «Leave a comment» and click «Close with Comment» | The timeline shows "closed this issue" after your user name; the button «Reopen Issue» is shown |
| 2 | Click «Reopen Issue» | The timeline shows "reopened this issue" after your user name; the button «Close Issue» is shown |

---

### TC-ISSUE-004 Pinned issue is a card above the list and not repeated below
**Priority:** High · **Area:** issues list · **Source:** AC4 + atlas gitea-issue-page.md (mismatch row 1)
**Preconditions:** Signed in as a maintainer; create an issue and open its page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Pin» in the sidebar | The sidebar button is «Unpin» |
| 2 | Open the Issues page of the repository (Issues tab) | The issue is shown as a card above the list with an «Unpin» button |
| 3 | Look for the issue in the normal list below the card | The issue is not repeated in the list (per ticket, currently fails: the app also lists it in the normal list, mismatch row 1) |

---

### TC-ISSUE-005 Pin limit refuses a fourth pinned issue
**Priority:** Medium · **Area:** issue page · **Source:** AC5 + atlas gitea-issue-page.md (mismatch row 2)
**Preconditions:** Signed in as a maintainer; create four issues; open the first three and click «Pin» on each.

| # | Step | Expected |
|---|---|---|
| 1 | Open the fourth issue and click «Pin» | A message is shown: «() You can't pin more issues» |
| 2 | Look at the sidebar of the fourth issue | The button is still «Pin» |
| 3 | Open the Issues page | Only three cards are shown above the list |

---

### TC-ISSUE-006 Lock dialog reasons
**Priority:** Medium · **Area:** issue page · **Source:** AC6 + atlas gitea-issue-page.md (mismatch row 3)
**Preconditions:** Signed in as a maintainer; create an issue and open its page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation» in the sidebar | A dialog opens with the label «Reason for locking», and the buttons «Cancel» and «Lock» |
| 2 | Open the «Reason for locking» list | The options are: Too heated, Off-topic, Spam, Resolved and Other (per ticket, currently fails: the app offers an empty entry, «Too heated», «Off-topic», «Spam», «Resolved» and no Other, mismatch row 3) |

---

### TC-ISSUE-007 Lock with reason Too heated is recorded in the timeline
**Priority:** High · **Area:** issue page · **Source:** AC7 + atlas gitea-issue-page.md
**Preconditions:** Signed in as a maintainer; create an issue and open its page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation», choose «Too heated» in the «Reason for locking» list and click «Lock» | The timeline shows your user name, "locked as", «Too heated» and "and limited conversation to collaborators" |
| 2 | Look at the sidebar | The button «Unlock conversation» is shown |

---

### TC-ISSUE-008 Cancel in the lock dialog leaves the issue unlocked
**Priority:** Low · **Area:** issue page · **Source:** atlas gitea-issue-page.md (not tried live; see Not checked)
**Preconditions:** Signed in as a maintainer; create an issue and open its page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Lock conversation», then click «Cancel» | The dialog closes and the sidebar still shows «Lock conversation» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: a pinned issue is not repeated in the normal list below the card | The pinned issue is shown in the card and again in the normal list | mismatch | Should pinned issues be hidden from the normal list? |
| 2 | AC5: refused "with a message" (no limit given) | Limit is three pinned issues; message text is «() You can't pin more issues» with a leading "()" | likely defect (low) | Is the "()" prefix intended? What is the intended limit? |
| 3 | AC6: reasons Too heated, Off-topic, Spam, Resolved and Other | List has an empty entry, «Too heated», «Off-topic», «Spam», «Resolved»; no Other | mismatch | Is "Other" expected, or is the empty entry the "no reason" choice? |
| 4 | AC7: "locked as too heated" | "locked as Too heated" (capital T) and a trailing "now" | mismatch (wording only, case) | Is the capital T acceptable? |
| 5 | AC8: second user cannot comment on a locked issue | Not checked | open | See Not checked |

## Also seen
- Pinning adds a timeline line "pinned this" (with "now").
- Deleting an issue asks «Delete this issue?» with «Yes».

## Not checked, and why
- AC8 (open, a person needed): needs a second browser session for a newly registered user; the only session is the saved labadmin login, and logging out would lose it. The code-run tool was not used.
- Cancel in the lock dialog (TC-ISSUE-008 is written from the dialog's buttons, not clicked live), the empty reason entry on «Lock», unlocking, commenting on a locked issue as the maintainer.

## Test data
- Created issues reconqa-30dc9275, reconqa-02496dce, reconqa-5d5e354d, reconqa-9c5dcd32 in labadmin/api-lab; all four deleted. Nothing left. No account was created.
