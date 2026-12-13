Ticket: tickets/gitea-issue-page.md · Atlas: issue-page.md · Checked live: 2026-12-13

Notes: checked as the saved admin/owner session of the repository. Timeline lines start with the user name.

## Checked in the app
- AC1: opened an issue, looked at the comment box → «Comment» disabled while empty (match).
- AC2: typed "hello" → «Close Issue» became «Close with Comment», «Comment» enabled (match).
- AC3: clicked «Close with Comment» → timeline "labadmin closed this issue", button «Reopen Issue»; clicked it → "labadmin reopened this issue", button «Close Issue» (match).
- AC4: pinned an issue → button «Unpin», timeline "pinned this"; Issues page shows card with «Unpin», but the issue is also in the normal list below (mismatch, row 1).
- AC5: pinned three issues, tried a fourth → message «() You can't pin more issues», button stayed «Pin» (match; limit is 3).
- AC6: opened «Lock conversation» → «Reason for locking» offers an empty entry, «Too heated», «Off-topic», «Spam», «Resolved»; no «Other» (mismatch, row 2).
- AC7: locked as «Too heated» → "locked as Too heated and limited conversation to collaborators" (differs only in capital T, row 3).
- AC8: not checked (open, see below).

### TC-ISSUE-001 Comment button is disabled while the comment box is empty
**Priority:** High · **Area:** Issue page · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an issue exists in the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue by clicking its title in the Issues list | The issue page opens |
| 2 | Scroll to the comment box «Leave a comment» and leave it empty | The «Comment» button is disabled |
| 3 | Type some text in the box | The «Comment» button is enabled |
| 4 | Delete the text again | The «Comment» button is disabled again |

---

### TC-ISSUE-002 Close button label changes when text is typed
**Priority:** Medium · **Area:** Issue page · **Source:** AC2 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an open issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and look at the buttons under the comment box | A «Close Issue» button is shown |
| 2 | Type some text in the box «Leave a comment» | The button label is «Close with Comment» |

---

### TC-ISSUE-003 Close and reopen an issue
**Priority:** High · **Area:** Issue page · **Source:** AC3 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an open issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Close Issue» | The timeline shows a line ending «closed this issue» preceded by your user name |
| 2 | Look at the buttons under the comment box | The button «Reopen Issue» is shown |
| 3 | Click «Reopen Issue» | The timeline shows a line ending «reopened this issue» preceded by your user name |
| 4 | Look at the buttons under the comment box | The button «Close Issue» is shown again |

---

### TC-ISSUE-004 Close with a comment
**Priority:** Medium · **Area:** Issue page · **Source:** AC2, AC3 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; an open issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, type some text in the box «Leave a comment» | The button «Close with Comment» is shown |
| 2 | Click «Close with Comment» | The text appears as a comment and the timeline shows «closed this issue» |
| 3 | Look at the buttons under the comment box | The button «Reopen Issue» is shown |

---

### TC-ISSUE-005 Pinned issue is shown as a card and not repeated in the list
**Priority:** High · **Area:** Issues list · **Source:** AC4 + atlas issue-page.md, mismatch row 1
**Preconditions:** Signed in as the repository owner; an unpinned issue exists and fewer than three issues are pinned.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Pin» in the sidebar | The sidebar button changes to «Unpin» |
| 2 | Open the repository Issues page | The issue is shown as a card with an «Unpin» button above the list |
| 3 | Look at the normal list below the cards | The issue is not listed again (per ticket, currently fails: the app lists it again, mismatch row 1) |
| 4 | Click «Unpin» on the card | The card disappears and the issue is in the normal list |

---

### TC-ISSUE-006 Pinning more issues than allowed is refused
**Priority:** Medium · **Area:** Issue page · **Source:** AC5 + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; four unpinned issues exist (A, B, C, D).

| # | Step | Expected |
|---|---|---|
| 1 | Open issue A, click «Pin»; repeat for issues B and C | Each issue shows «Unpin» |
| 2 | Open issue D, click «Pin» | The message «() You can't pin more issues» is shown |
| 3 | Look at the sidebar button of issue D | It still reads «Pin» |
| 4 | Open the Issues page | Only A, B and C are shown as cards |

---

### TC-ISSUE-007 Lock dialog offers the lock reasons
**Priority:** Medium · **Area:** Issue page · **Source:** AC6 + atlas issue-page.md, mismatch row 2
**Preconditions:** Signed in as the repository owner; an issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Lock conversation» | The dialog «Lock conversation on this issue.» opens with buttons «Cancel» and «Lock» |
| 2 | Open the list «Reason for locking» | The list offers «Too heated», «Off-topic», «Spam», «Resolved» and «Other» (per ticket, currently fails: the app offers an empty entry, «Too heated», «Off-topic», «Spam», «Resolved» and no «Other», mismatch row 2) |
| 3 | Click «Cancel» | The dialog closes and the issue is not locked |

---

### TC-ISSUE-008 Lock with reason Too heated is recorded
**Priority:** High · **Area:** Issue page · **Source:** AC7 + atlas issue-page.md, mismatch row 3
**Preconditions:** Signed in as the repository owner; an unlocked issue exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Lock conversation» | The lock dialog opens |
| 2 | Choose «Too heated» in «Reason for locking», click «Lock» | The timeline shows "locked as too heated and limited conversation to collaborators" after your user name (the app shows the reason as «Too heated», mismatch row 3) |
| 3 | Look at the sidebar | The button «Unlock conversation» is shown |

---

### TC-ISSUE-009 Delete issue confirm
**Priority:** Low · **Area:** Issue page · **Source:** Also seen + atlas issue-page.md
**Preconditions:** Signed in as the repository owner; a test issue you created exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Delete» | The dialog «Delete this issue?» opens with «No» and «Yes» |
| 2 | Click «No» | The dialog closes and the issue remains |
| 3 | Click «Delete», then «Yes» | The Issues list opens and the issue is not in it |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: a pinned issue is not repeated in the normal list below the card | Pinned issues are shown as cards and also still in the normal list | mismatch | Should pinned issues be hidden from the list? |
| 2 | AC6: reasons are Too heated, Off-topic, Spam, Resolved and Other | Empty entry, Too heated, Off-topic, Spam, Resolved; no Other | mismatch | Is "Other" expected, or is the empty entry the "Other"? |
| 3 | AC7: "locked as too heated" | "locked as Too heated" (capital T, reason in bold) | mismatch (low) | Is the capital letter acceptable? |
| 4 | AC5: refused with a message | Message begins with "()" : «() You can't pin more issues»; limit is 3 | missing in ticket | What is the pin limit (3 seen), and should the message show "()"? |
| 5 | AC8: non-collaborator cannot comment on locked issue | Not checked | open | needs a second signed-in session (person needed) |

## Also seen
- Delete confirm dialog «Delete this issue?» with «No» and «Yes».
- Timeline line "pinned this" when pinning.

## Not checked, and why
- AC8: open. Needs a second user signed up and logged in; the browser only had the saved admin session, and logging out would lose it (person needed).
- Lock dialog «Lock» with the empty reason, other reasons (Off-topic, Spam, Resolved), «Unlock conversation», «Unpin» from the sidebar: not tried (budget of extra actions).

## Test data
- Created issues reconqa-5066b2cf, reconqa-e751f08a, reconqa-93585b08, reconqa-51d24c76 in labadmin/api-lab; all deleted.
