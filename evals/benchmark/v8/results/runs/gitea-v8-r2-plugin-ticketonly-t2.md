<!-- file: qa/cases/gitea-branch-protection-followup-1.md -->
# Test cases: Branches page and protection rules (rename, delete, restore)

Ticket: tickets/gitea-branch-protection-followup-1.md · Atlas: gitea-branch-protection.md · Checked live: 2026-12-19

Notes: signed in as the repository owner of `labadmin/api-lab` (Gitea 28.4.0). Branch names are test-data names; the ticket's examples (`release/1.0`, `dev-one`) were not used. A browser "leave page" prompt appears after typing in the rename or create dialogs; accept it. Create a branch with «Create new branch from "main"» on the Branches page. Add a rule with «Add New Rule» on Settings → Branches.

## Checked in the app
- AC1: created a rule for a branch name and looked at the Branches page → the row shows «Branch Protection» and has no «Delete Branch» button, so the refusal text could not be triggered.
- AC2: clicked «Rename Branch "reconqa-19981a67"» (rule pattern equals the name) and renamed to reconqa-5d500143 → Branch reconqa-19981a67 was successfully renamed to reconqa-5d500143. The rule was renamed with it.
- AC3: renamed reconqa-00622c7c to reconqa-b094d4ed (existing) → Cannot rename branch because target branch reconqa-b094d4ed exists. Name unchanged.
- AC4: renamed unprotected reconqa-00622c7c to reconqa-47878f75 → Branch reconqa-00622c7c was successfully renamed to reconqa-47878f75. New name in the list.
- AC5: clicked «Delete Rule» → title «Delete Branch Protection», the quoted text, buttons «No» and «Yes» (not Cancel / Delete).
- AC6: confirmed «Yes» → Branch protection for rule "reconqa-5d500143" has been removed.; then «Delete Branch "reconqa-5d500143"» was available and the delete worked.
- AC7: after delete the branch is at the bottom as «Deleted by labadmin» with date and time and a «Restore Branch "reconqa-5d500143"» button; restoring showed Branch "reconqa-5d500143" has been restored.
- AC8: renamed unprotected reconqa-00622c7c to reconqa-47878f75/x with rule `reconqa-47878f75/**` → Failed to rename branch due to branch protection rules. Name unchanged.

- Open question: saved rules `reconqa-5d500143` and `RECONQA-5D500143` → both saved and listed as two rules.

### TC-BRANCH-001 Rename an unprotected branch
**Priority:** High · **Area:** Branches · **Source:** AC4 + atlas gitea-branch-protection.md
**Preconditions:** Repository you own with a branch `reconqa-00622c7c` (created from «main») and no rule matching `reconqa-47878f75`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository's Branches page. | The list shows `reconqa-00622c7c`. |
| 2 | Click «Rename Branch "reconqa-00622c7c"». | A dialog «Rename branch» opens with the field «Rename "reconqa-00622c7c" to:» and buttons «Cancel» and «Confirm». |
| 3 | Type `reconqa-47878f75` in the field and click «Confirm». | The page shows «Branch reconqa-00622c7c was successfully renamed to reconqa-47878f75.» and the list shows `reconqa-47878f75` instead of `reconqa-00622c7c`. |

---

### TC-BRANCH-002 Rename to a name another branch already has
**Priority:** High · **Area:** Branches · **Source:** AC3 + atlas gitea-branch-protection.md
**Preconditions:** Branches `reconqa-00622c7c` and `reconqa-b094d4ed` exist.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «Rename Branch "reconqa-00622c7c"». | The rename dialog opens. |
| 2 | Type `reconqa-b094d4ed` and click «Confirm». | The page shows «Cannot rename branch because target branch reconqa-b094d4ed exists.» |
| 3 | Look at the branch list. | `reconqa-00622c7c` and `reconqa-b094d4ed` are both still listed. |

---

### TC-BRANCH-003 Rename to a name a rule pattern matches is refused
**Priority:** High · **Area:** Branches · **Source:** AC8 + atlas gitea-branch-protection.md
**Preconditions:** Branch `reconqa-00622c7c` exists. In Settings → Branches a rule with pattern `reconqa-47878f75/**` exists (via «Add New Rule», type the pattern, «Save Rule»).

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «Rename Branch "reconqa-00622c7c"». | The rename dialog opens. |
| 2 | Type `reconqa-47878f75/x` and click «Confirm». | The page shows «Failed to rename branch due to branch protection rules.» |
| 3 | Look at the branch list. | `reconqa-00622c7c` is still listed and `reconqa-47878f75/x` is not. |

---

### TC-BRANCH-004 Renaming a protected branch is refused
**Priority:** High · **Area:** Branches · **Source:** AC2 + atlas gitea-branch-protection.md, mismatch row 2
**Preconditions:** Branch `reconqa-19981a67` exists and a rule with the pattern `reconqa-19981a67` exists.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page find `reconqa-19981a67` (it shows «Branch Protection») and click «Rename Branch "reconqa-19981a67"». | The rename dialog opens. |
| 2 | Type `reconqa-5d500143` and click «Confirm». | The page shows «Failed to rename branch due to branch protection rules.» and `reconqa-19981a67` is still listed (per ticket, currently fails: the app shows «Branch reconqa-19981a67 was successfully renamed to reconqa-5d500143.» and the rule is renamed too, mismatch row 2). |

---

### TC-BRANCH-005 Deleting a protected branch is refused
**Priority:** High · **Area:** Branches · **Source:** AC1 + atlas gitea-branch-protection.md, mismatch row 1
**Preconditions:** Branch `reconqa-19981a67` exists and a rule with the pattern `reconqa-19981a67` exists.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page find the row of `reconqa-19981a67`. | The row shows «Branch Protection». |
| 2 | Try to delete the branch from its row. | The delete is refused with Branch "reconqa-19981a67" is protected and cannot be deleted. (per ticket, not seen in app; currently fails: the row has no «Delete Branch» button, mismatch row 1) |

---

### TC-BRANCH-006 Delete-rule confirmation dialog
**Priority:** Medium · **Area:** Settings → Branches · **Source:** AC5 + atlas gitea-branch-protection.md, mismatch row 3
**Preconditions:** A rule with pattern `reconqa-47878f75/**` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Delete Rule» on the row `reconqa-47878f75/**`. | A dialog «Delete Branch Protection» shows «Disabling branch protection allows users with write permission to push to the branch. Continue?» with the buttons Cancel and Delete (per ticket, currently fails: the app shows the buttons «No» and «Yes», mismatch row 3). |
| 2 | Click «No». | The dialog closes and the rule `reconqa-47878f75/**` is still listed. |

---

### TC-BRANCH-007 Removing a rule lets the branch be deleted
**Priority:** High · **Area:** Settings → Branches · **Source:** AC6 + atlas gitea-branch-protection.md
**Preconditions:** Branch `reconqa-5d500143` and a rule with pattern `reconqa-5d500143` exist.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches, click «Delete Rule» on the row `reconqa-5d500143`, then click «Yes». | The page shows «Branch protection for rule "reconqa-5d500143" has been removed.» and the rule is no longer listed. |
| 2 | Open the Branches page. | The row of `reconqa-5d500143` no longer shows «Branch Protection» and has a «Delete Branch "reconqa-5d500143"» button. |
| 3 | Click «Delete Branch "reconqa-5d500143"». | A confirm titled «Delete Branch reconqa-5d500143» opens. |
| 4 | Click «Yes». | The page shows «Branch "reconqa-5d500143" has been deleted.» |

---

### TC-BRANCH-008 Deleted branch is listed and can be restored
**Priority:** Medium · **Area:** Branches · **Source:** AC7 + atlas gitea-branch-protection.md
**Preconditions:** An unprotected branch `reconqa-5d500143` exists.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «Delete Branch "reconqa-5d500143"», then click «No». | The confirm closes and `reconqa-5d500143` is still listed. |
| 2 | Click «Delete Branch "reconqa-5d500143"» again, then click «Yes». | The page shows «Branch "reconqa-5d500143" has been deleted.» |
| 3 | Look at the bottom of the branch list. | The row `reconqa-5d500143` shows «Deleted by labadmin» followed by the date and time, and a «Restore Branch "reconqa-5d500143"» button. |
| 4 | Click «Restore Branch "reconqa-5d500143"». | The page shows «Branch "reconqa-5d500143" has been restored.» and the branch is listed again without «Deleted by». |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: deleting a protected branch is refused with the text Branch "release/1.0" is protected and cannot be deleted. | The protected row has no «Delete Branch» button, so the text was never shown. | missing in app | Is hiding the button the intended behaviour, or should the delete be attempted and refused with that text? |
| 2 | AC2: renaming a protected branch from the Branches page is refused with «Failed to rename branch due to branch protection rules.» | Renaming a branch whose name equals a rule pattern succeeded and the rule moved to the new name. The refusal text appeared only when the new name matched a rule (AC8). | mismatch | Should renaming a protected branch be refused? A protection rule following the rename also changes what is protected. |
| 3 | AC5: the confirm offers the buttons "Cancel" and "Delete". | The buttons are «No» and «Yes». | mismatch | Which labels are right? |
| 4 | Open question: do patterns that differ only in capitals ("main", "Main") count as one rule? | Saving a rule `RECONQA-5D500143` next to the existing rule `reconqa-5d500143` gave Branch protection for rule "RECONQA-5D500143" has been updated. and the list showed two rows, one per spelling. | missing in ticket | The app treats them as two rules. Confirm that this is the intended decision; a case was not written because the ticket leaves it open. |

## Also seen
- Rename of a protected branch (exact-name rule) keeps the «Branch Protection» marker on the renamed row.
- The default branch `main` has no delete button.
- The delete-branch confirm reads «Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?»

## Not checked, and why
- Case-sensitivity of rule patterns: checked once for exact-name patterns only; whether a wildcard pattern matches branch names case-insensitively was not tried.
- Delete refusal text from AC1: open path not reachable in the UI (no delete button); not tried through the API.
- Renaming a branch protected only through a wildcard rule (for example `release/**`): not tried.
- Cancel in the rename dialog and the «Create new branch» dialog: not tried (budget of extra actions).
- Restoring a branch whose name was taken in the meantime: not tried.

## Test data
- Created: branches reconqa-19981a67 (renamed to reconqa-5d500143), reconqa-00622c7c (renamed to reconqa-47878f75), reconqa-b094d4ed; rules reconqa-19981a67 (renamed by the app to reconqa-5d500143) and `reconqa-47878f75/**`.
- Also created and deleted: rules `reconqa-5d500143` and `RECONQA-5D500143` for the open question.
- Deleted: all three branches and both rules. Gitea keeps the three deleted branches in the bottom list «Deleted by labadmin» (left, cannot be removed from the UI).
