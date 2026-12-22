<!-- file: qa/cases/gitea-branch-protection-followup-3.md -->
Ticket: tickets/gitea-branch-protection-followup-3.md · Atlas: repo-branch-protection.md · Checked live: 2026-12-18

Header notes: rule and branch names below (`main`, `dev-*`, `dev-two`, `hotfix/a`) are the ticket's examples; the live check used other names with the same shape. Create each branch a case needs before the rule that matches it (a rule with «Disable Push» stops a matching branch from being created). Repository: a repository you own, Settings → Branches.

## Checked in the app
- AC1: created the rule `reconqa-aace*`, opened Settings → Branches → saw its pattern in the list with a link «Edit» and a button «Delete Rule» (also true for the other three rules seen in the list) → match.
- AC2: clicked «Edit» on the rule → heading «Branch Protection Rules for Branch '<pattern>'» with the rule's pattern → match.
- AC3: clicked «Save Rule» on the edit page → message «Branch protection for rule "<pattern>" has been updated.» with the rule's pattern, list still has one entry for it → match.
- AC4: «Delete Rule», confirm «Yes» → message «Branch protection for rule "<pattern>" has been removed.» with the rule's pattern, list shows «There are no protected branches.» → match.
- AC5: saved rules `reconqa-398539fe` and `Reconqa-398539fe` (the second with Required approvals 2) → two separate rows, each reopens with its own value (0 and 2). Follows the team file (see below) → match.
- AC6: branch `reconqa-229b3d38` with only a rule `Reconqa-229b3d38` (capital R) → the branch showed the «Branch Protection» icon; after the rule was removed the icon was gone → mismatch with the team file (likely defect, mismatch row 1).
- AC7: Branches page, branch matching a rule → shield icon (element screenshot read) with title «Branch Protection» → match.
- AC8: rule `reconqa-aace*` → branch `reconqa-aace0701` showed the icon; branch `reconqa-229b3d38` (no matching rule at that time) did not → match.
- AC9: chose another branch, clicked «Update Default Branch» → message «The repository settings have been updated.», dropdown shows the chosen branch → match. Set back to `main` afterwards.

### TC-BP-001 Rules list shows pattern, Edit and Delete Rule
**Priority:** Medium · **Area:** BP · **Source:** AC1 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the owner of a repository with a rule `dev-*` (create it at «Add New Rule» if missing).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches | The section «Branch Protection» is shown |
| 2 | Look at the row for `dev-*` | The row shows the pattern `dev-*`, a link «Edit» and a button «Delete Rule» |

---

### TC-BP-002 Edit page heading names the rule
**Priority:** Low · **Area:** BP · **Source:** AC2 + atlas repo-branch-protection.md
**Preconditions:** A rule `main` exists (create it at «Add New Rule»).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Edit» on the row `main` | The heading reads «Branch Protection Rules for Branch '<pattern>'» with `main` as the pattern |

---

### TC-BP-003 Saving an existing rule keeps one list entry
**Priority:** High · **Area:** BP · **Source:** AC3 + atlas repo-branch-protection.md
**Preconditions:** A rule `dev-*` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Edit» on the row `dev-*` | The edit form opens with the pattern `dev-*` |
| 2 | Change «Required approvals:» to 1 and click «Save Rule» | The message «Branch protection for rule "<pattern>" has been updated.» is shown with `dev-*` as the pattern |
| 3 | Look at the rules list | There is exactly one row for `dev-*` |

---

### TC-BP-004 Removing a rule
**Priority:** High · **Area:** BP · **Source:** AC4 + atlas repo-branch-protection.md
**Preconditions:** A rule `dev-*` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Delete Rule» on the row `dev-*` | The confirm «Delete Branch Protection» opens with buttons «No» and «Yes» |
| 2 | Click «Yes» | The message «Branch protection for rule "<pattern>" has been removed.» is shown with `dev-*` as the pattern |
| 3 | Look at the rules list | There is no row for `dev-*` |

---

### TC-BP-005 Rules that differ only in capitals are separate
**Priority:** High · **Area:** BP · **Source:** AC5 + team file answers.md + atlas repo-branch-protection.md
**Preconditions:** No rule `main` or `Main` exists.

| # | Step | Expected |
|---|---|---|
| 1 | At «Add New Rule» save a rule `main` with «Required approvals:» 0 | The message «Branch protection for rule "<pattern>" has been updated.» is shown |
| 2 | At «Add New Rule» save a rule `Main` with «Required approvals:» 2 | The same message is shown with `Main` as the pattern |
| 3 | Look at the rules list | `main` and `Main` are two separate rows, each with «Delete Rule» |
| 4 | Click «Edit» on each row in turn | `main` shows «Required approvals:» 0 and `Main` shows 2 |

---

### TC-BP-006 A rule with different capitals does not mark the branch
**Priority:** High · **Area:** BP · **Source:** AC6 + team file answers.md + atlas repo-branch-protection.md
**Preconditions:** Create the branch `hotfix/a` at «Create new branch from "main"» on the Branches page first. Then save a rule `Hotfix/**` at «Add New Rule». No other rule matches `hotfix/a`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches and find the row `hotfix/a` | The row has no «Branch Protection» icon (per team file, currently fails: the app shows the icon, mismatch row 1) |

---

### TC-BP-007 Shield icon on a protected branch
**Priority:** Medium · **Area:** BP · **Source:** AC7 + atlas repo-branch-protection.md
**Preconditions:** Branch `dev-two` created first; then a rule `dev-two` saved.

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches and find the row `dev-two` | A small shield icon is shown next to the name |
| 2 | Hover over the icon | The tooltip reads «Branch Protection» |

---

### TC-BP-008 Wildcard rule marks a matching branch
**Priority:** High · **Area:** BP · **Source:** AC8 + atlas repo-branch-protection.md
**Preconditions:** Branch `dev-two` created first; then a rule `dev-*` saved. Branch `main` has no matching rule.

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches | The row `dev-two` shows the «Branch Protection» icon |
| 2 | Look at the row `main` | The row has no icon |

---

### TC-BP-009 Update the default branch
**Priority:** Medium · **Area:** BP · **Source:** AC9 + atlas repo-branch-protection.md
**Preconditions:** A second branch `dev-two` exists besides `main`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches, open the dropdown under «Default Branch» and choose `dev-two` | The dropdown shows `dev-two` |
| 2 | Click «Update Default Branch» | The message «The repository settings have been updated.» is shown and the dropdown still shows `dev-two` |
| 3 | Choose `main` in the dropdown and click «Update Default Branch» | The same message is shown and the dropdown shows `main` |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC6: `hotfix/a` next to a rule `Hotfix/**` is shown as agreed in follow-up 1; the team file says patterns are case-sensitive and the branch gets no shield mark | Branch `reconqa-229b3d38` with only the rule `Reconqa-229b3d38` showed the «Branch Protection» icon; it vanished once the rule was removed. (Checked with an exact-name rule, not the `**` form.) | likely defect (high) | Is the case-insensitive marking on the Branches page intended? The rules list and saving treat the names as case-sensitive. |

## Answered by a team file
- AC5: answers.md, "rule patterns are case-sensitive, so "main" and "Main" are two different rules that are listed separately and keep their own settings" → followed; TC-BP-005.
- AC6: answers.md, "the rule "Hotfix/**" does not protect the branch "hotfix/a" and that branch gets no shield mark" → followed; TC-BP-006 (app does not follow it, mismatch row 1).

## Also seen
- Saving a brand-new rule shows «Branch protection for rule "<pattern>" has been updated.» (not "created").
- After deleting a branch, a restore row «Restore Branch "<name>"» stays at the bottom of the list.

## Not checked, and why
- Cancel («No») in the delete-rule confirm: not repeated this run (already in the atlas).
- Wildcard form `**` (`Hotfix/**`) for AC6: checked with an exact-name rule only.
- Other branches' marks with rules using `/` paths: not tried.
- Tooltip shown on hover: read from the icon's title text, not by hovering.

## Test data
- Created: branches `reconqa-aace0701`, `reconqa-229b3d38`; rules `reconqa-aace*`, `Reconqa-229b3d38`, `reconqa-398539fe`, `Reconqa-398539fe`.
- Deleted: all of the above (rules via «Delete Rule», branches via «Delete Branch»; the branches remain as restorable «Deleted by» rows, which the app keeps). Default branch set back to `main`.
- Left: none.
