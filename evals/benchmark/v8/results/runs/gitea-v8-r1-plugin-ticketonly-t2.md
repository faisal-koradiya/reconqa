<!-- file: qa/cases/gitea-branch-protection-followup-1.md -->
# Cases: Branches page and protection rules (renaming, deleting, restoring)

Ticket: tickets/gitea-branch-protection-followup-1.md · Atlas: repo-branch-protection.md · Checked live: 2026-12-18

Header notes: ticket example names (`dev-one`, `release/1.0`, `feature/x`) are replaced by test-data names; a rule pattern here is the exact branch name. Every case creates its own branches and rules from the repository's Branches page and Settings → Branches. Ticket wording the app never showed is marked "(per ticket, not seen in app)".

## Checked in the app
- AC1: looked for a delete control on a branch matched by a rule on the Branches page → the row has no Delete Branch button, so the refusal text was never reachable.
- AC2: renamed a branch matched by a rule via Rename → Confirm → renamed successfully, rule followed the new name.
- AC3: renamed a branch to another branch's name → "Cannot rename branch because target branch … exists."; both names stayed.
- AC4: renamed an unprotected branch to a new name → success message, new name in list.
- AC5: Delete Rule → dialog with the ticket's sentence but buttons No and Yes.
- AC6: confirmed rule delete → removed message; the branch then had a Delete Branch button and was deleted.
- AC7: after deleting → bottom row "Deleted by labadmin" + date and time with a Restore button; Restore → "has been restored" and branch back in list.
- AC8: renamed an unprotected branch to a name matched by a rule → "Failed to rename branch due to branch protection rules."; name unchanged.
- Open question: saved a lower-case pattern and the same in capitals → two separate rules in the list.

### TC-BRANCH-001 Rename an unprotected branch
**Priority:** High · **Area:** Branches · **Source:** AC4 + atlas repo-branch-protection.md
**Preconditions:** Signed in as repository owner. Create a branch «Create new branch from "main"» named with a test-data name (branch A). No rule matches it. Choose a second test-data name (name B).

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches. Click «Rename Branch "<name>"» of branch A (A = branch A's name). | Dialog «Rename branch» with textbox «Rename "<name>" to:», buttons «Cancel» and «Confirm». |
| 2 | Type name B in the textbox and click «Confirm». | Message: Branch A was successfully renamed to B. |
| 3 | Look at the branch list. | B is listed; A is not. |

---

### TC-BRANCH-002 Rename to a name already used keeps the old name
**Priority:** High · **Area:** Branches · **Source:** AC3 + atlas repo-branch-protection.md
**Preconditions:** Create two unprotected branches with test-data names (A and C).

| # | Step | Expected |
|---|---|---|
| 1 | On Branches click «Rename Branch "<name>"» of branch A. | Dialog «Rename branch» opens. |
| 2 | Type C in «Rename "<name>" to:» and click «Confirm». | Message: Cannot rename branch because target branch C exists. |
| 3 | Look at the branch list. | Both A and C are listed under their own names. |

---

### TC-BRANCH-003 Rename a protected branch is refused
**Priority:** High · **Area:** Branches · **Source:** AC2 + atlas repo-branch-protection.md, mismatch row 2
**Preconditions:** Create branch P (test-data name). In Settings → Branches click «Add New Rule», type P in «Protected Branch Name Pattern», click «Save Rule». Choose a new name Q.

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches; P shows the «Branch Protection» icon. Click «Rename Branch "<name>"» of branch P, type Q, click «Confirm». | Message «Failed to rename branch due to branch protection rules.» (per ticket, currently fails: the app shows Branch P was successfully renamed to Q., mismatch row 2) |
| 2 | Look at the branch list. | P is still listed and Q is not (per ticket, currently fails: Q is listed, mismatch row 2). |

---

### TC-BRANCH-004 Rename to a name matched by a rule is refused
**Priority:** High · **Area:** Branches · **Source:** AC8 + atlas repo-branch-protection.md
**Preconditions:** Create unprotected branch A (test-data name). Choose test-data name R and add a rule with pattern R in Settings → Branches (R has no branch).

| # | Step | Expected |
|---|---|---|
| 1 | On Branches click «Rename Branch "<name>"» of branch A, type R, click «Confirm». | Message: Failed to rename branch due to branch protection rules. |
| 2 | Look at the branch list. | A is listed; R is not. |

---

### TC-BRANCH-005 Delete-rule confirmation dialog
**Priority:** Medium · **Area:** Settings → Branches · **Source:** AC5 + atlas repo-branch-protection.md, mismatch row 3
**Preconditions:** A rule exists (pattern = a test-data name).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Delete Rule». | Dialog «Delete Branch Protection» with the text: Disabling branch protection allows users with write permission to push to the branch. Continue? |
| 2 | Read the dialog buttons. | Buttons Cancel and Delete (per ticket, currently fails: the app shows «No» and «Yes», mismatch row 3). |
| 3 | Click «No» and look at the rule list. | The dialog closes and the rule is still listed. |

---

### TC-BRANCH-006 Removing a rule lets the branch be deleted
**Priority:** High · **Area:** Settings → Branches · **Source:** AC6 + atlas repo-branch-protection.md
**Preconditions:** Branch P exists with a rule whose pattern is P.

| # | Step | Expected |
|---|---|---|
| 1 | On Branches look at P's row. | «Branch Protection» icon shown; no «Delete Branch "<name>"» for P button. |
| 2 | Open Settings → Branches, click «Delete Rule», click «Yes». | Message: Branch protection for rule "P" has been removed. |
| 3 | Open Branches. Click «Delete Branch "<name>"» for P, click «Yes». | Message: Branch "P" has been deleted. |

---

### TC-BRANCH-007 Delete a protected branch is refused
**Priority:** High · **Area:** Branches · **Source:** AC1 + atlas repo-branch-protection.md, mismatch row 1
**Preconditions:** Branch P exists with a rule whose pattern is P.

| # | Step | Expected |
|---|---|---|
| 1 | On Branches look at P's row for a delete control and try to delete P. | Deleting is refused with: Branch "P" is protected and cannot be deleted. (per ticket, not seen in app; currently fails: the row has no «Delete Branch "<name>"» for P button, mismatch row 1) |

---

### TC-BRANCH-008 Deleted branch is listed and can be restored
**Priority:** Medium · **Area:** Branches · **Source:** AC7 + atlas repo-branch-protection.md
**Preconditions:** Create unprotected branch A (test-data name).

| # | Step | Expected |
|---|---|---|
| 1 | On Branches click «Delete Branch "<name>"» of branch A, click «Yes». | Message: Branch "A" has been deleted. |
| 2 | Scroll to the bottom of the page. | A row with A and «Deleted by labadmin» followed by the date and time, with button «Restore Branch "<name>"» of branch A. |
| 3 | Click «Restore Branch "<name>"» of branch A. | Message: Branch "A" has been restored. and A is in the branch list again. |

---

### TC-BRANCH-009 Rule patterns differing only in capitals
**Priority:** Low · **Area:** Settings → Branches · **Source:** open question + atlas repo-branch-protection.md, mismatch row 4
**Preconditions:** Choose a test-data name N in lower case.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type N in «Protected Branch Name Pattern», click «Save Rule». | Message: Branch protection for rule "N" has been updated. |
| 2 | Click «Add New Rule», type N in capitals, click «Save Rule». | Message with the capitals pattern: has been updated. |
| 3 | Look at the rule list. | Two rows: N and N in capitals, each with «Delete Rule». |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: deleting a protected branch is refused with Branch "release/1.0" is protected and cannot be deleted. | A branch matched by a rule has no Delete Branch button, so no refusal text can be reached from the page. | mismatch | Is hiding the button the intended behaviour, replacing the message? |
| 2 | AC2: renaming a protected branch from the Branches page is refused with "Failed to rename branch due to branch protection rules." | The rename succeeds (Branch <old> was successfully renamed to <new>.), the rule's pattern changes to the new name and the icon stays. The refusal text appears only for AC8 (renaming to a name a rule matches). | likely defect (high) | Should a protected branch be renameable at all? |
| 3 | AC5: dialog buttons "Cancel" and "Delete". | Buttons «No» and «Yes»; the question text matches. | mismatch | Which labels are wanted? |
| 4 | Open question: do "main" and "Main" count as one rule? | They are saved as two separate rules. | open | Team decision needed; record with /reconqa:kb answer. |

## Also seen
- The Delete Branch confirm and the delete-rule confirm both use «Yes» and «No».
- Rename dialog «Rename branch» has «Cancel» and «Confirm» (Cancel not tried).

## Not checked, and why
- AC1 exact text with the name release/1.0: needs the refusal to be reachable; not reachable in UI (mismatch row 1). Rule patterns with wildcards (`release/**`) not tried: names built from the prefix are not allowed, so exact-name patterns were used.
- Rename dialog «Cancel»; Download Branch menu; search box; renaming main/default branch.

## Test data
- Created and removed: branches (4 plus 1 renamed), three rules, one lower/upper rule pair (all deleted).
- Left: deleted branches remain in the "Deleted by" list at the bottom of the Branches page (the app keeps them; not purgeable from the UI).
