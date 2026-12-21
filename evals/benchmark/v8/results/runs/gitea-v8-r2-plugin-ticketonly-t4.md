<!-- file: qa/cases/gitea-branch-protection-followup-3.md -->
Ticket: tickets/gitea-branch-protection-followup-3.md · Atlas: gitea-branch-protection.md · Checked live: 2026-12-19

Notes: Gitea 28.4.0, repository `labadmin/api-lab`, signed in as its owner. Pattern examples in the ticket (`main`, `dev-*`, `dev-two`, `Hotfix/**`, `hotfix/a`) were replaced by test-data names, because rules and branches may only use test-data names; use the same shape with your own names (`<name>` below stands for a test name such as one printed by `test-data.mjs`). AC5 and AC6 follow the team answer in `answers.md` (see "Answered by a team file"). A branch that a rule already matches cannot be created in the UI (see mismatch row 1), so every case that needs a protected branch creates the branch first and adds the rule afterwards.

## Checked in the app
- AC1: added the rule `reconqa-7d66acef-*` and read the list → one row with the pattern, a link «Edit» and a button «Delete Rule». Checked live.
- AC2: opened «Edit» of that rule → heading «Branch Protection Rules for Branch 'reconqa-7d66acef-*'». Checked with a test rule, not with a rule named `main` (only test-data names are allowed as rule patterns); the heading format is the same for any pattern.
- AC3: «Save Rule» on that rule → Branch protection for rule "reconqa-7d66acef-*" has been updated. and the list kept one row for it.
- AC4: «Delete Rule» → «Yes» → Branch protection for rule "reconqa-7d66acef-*" has been removed. and the list showed «There are no protected branches.».
- AC5: saved `reconqa-4ec9e1d1` (Required approvals 0) and `RECONQA-4EC9E1D1` (Required approvals 2) → four rows in all, both listed; the lower-case rule still had Required approvals 0. Matches the team answer.
- AC6: branch `reconqa-ca1e1528/a` with rule `Reconqa-ca1e1528/**` → the branch row has no marker and still has «Delete Branch "reconqa-ca1e1528/a"». Matches the team answer.
- AC7: branch `reconqa-7d66acef-two` with rule `reconqa-7d66acef-*` → row shows the marker «Branch Protection» as a shield icon (element screenshot read). The hover tooltip was not captured separately.
- AC8: same rows as AC7 → the wildcard rule marks `reconqa-7d66acef-two` as protected.
- AC9: chose `reconqa-ca1e1528/a` in the dropdown, «Update Default Branch» → The repository settings have been updated. The dropdown showed the chosen branch. Set back to `main` afterwards.

### TC-BP-001 Rules are listed by pattern with Edit and Delete Rule
**Priority:** High · **Area:** BP · **Source:** AC1 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner of a repository. Rule `<name>-*` created at «Add New Rule» (type the pattern, click «Save Rule»).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches | The «Branch Protection» section is shown |
| 2 | Look at the list of rules | One row shows the pattern `<name>-*`, with a link «Edit» and a button «Delete Rule» |

---

### TC-BP-002 Edit page heading shows the rule pattern
**Priority:** Low · **Area:** BP · **Source:** AC2 + atlas gitea-branch-protection.md
**Preconditions:** Rule `<name>-*` exists (created at «Add New Rule»).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Edit» in the row of the rule | The page heading is «Branch Protection Rules for Branch '<pattern>'» with the rule's pattern in place of <pattern> |

---

### TC-BP-003 Saving an existing rule keeps one list entry
**Priority:** High · **Area:** BP · **Source:** AC3 + atlas gitea-branch-protection.md
**Preconditions:** Rule `<name>-*` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Edit» in the row of the rule | The edit page of the rule opens |
| 2 | Click «Save Rule» without changing anything | The list opens with the message «Branch protection for rule "<pattern>" has been updated.» naming the rule |
| 3 | Count the rows for that pattern | There is exactly one row for it |

---

### TC-BP-004 Deleting a rule removes it from the list
**Priority:** High · **Area:** BP · **Source:** AC4 + atlas gitea-branch-protection.md
**Preconditions:** Rule `<name>-*` exists and is the only rule.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Delete Rule» | A confirm titled «Delete Branch Protection» opens with the buttons «No» and «Yes» |
| 2 | Click «Yes» | The message «Branch protection for rule "<pattern>" has been removed.» names the rule |
| 3 | Look at the Branch Protection section | The rule is gone and «There are no protected branches.» is shown |

---

### TC-BP-005 Rules that differ only in capitals are separate rules
**Priority:** Medium · **Area:** BP · **Source:** AC5 + atlas gitea-branch-protection.md + team file answers.md
**Preconditions:** No rule `<name>` or `<NAME>`. Rule `<name>` saved with Required approvals 0.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type the same pattern in capital letters, set «Required approvals:» to 2, click «Save Rule» | The list opens with the message «Branch protection for rule "<pattern>" has been updated.» naming the capital-letter pattern |
| 2 | Look at the list | Two rows: the lower-case pattern and the capital-letter pattern |
| 3 | Click «Edit» in the lower-case row | «Required approvals:» still shows 0 |

---

### TC-BP-006 A rule with different capitals does not protect the branch
**Priority:** Medium · **Area:** BP · **Source:** AC6 + atlas gitea-branch-protection.md + team file answers.md
**Preconditions:** Branch `<name>/a` created from «Create new branch from "main"» on the Branches page. Then a rule `<Name>/**` (first letter capital, rest the same) saved at «Add New Rule».

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches | The row of `<name>/a` is shown |
| 2 | Look at the row | There is no «Branch Protection» marker and the Delete Branch button of that row is present |

---

### TC-BP-007 A matching branch shows the Branch Protection shield
**Priority:** High · **Area:** BP · **Source:** AC7 + atlas gitea-branch-protection.md
**Preconditions:** Branch `<name>-two` created from «Create new branch from "main"». Then rule `<name>-two` (exact name) saved at «Add New Rule».

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches | The row of `<name>-two` is shown |
| 2 | Look at the icon next to the branch name and hover it | A shield icon whose tooltip reads «Branch Protection» |
| 3 | Look at the buttons of the row | the Rename Branch button is present and the Delete Branch button is not |

---

### TC-BP-008 A wildcard rule protects a matching branch
**Priority:** High · **Area:** BP · **Source:** AC8 + atlas gitea-branch-protection.md
**Preconditions:** Branch `<name>-two` created from «Create new branch from "main"». Then rule `<name>-*` saved at «Add New Rule».

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches | The row of `<name>-two` is shown |
| 2 | Look at the row | The marker «Branch Protection» is shown next to the branch name |

---

### TC-BP-009 Updating the default branch
**Priority:** High · **Area:** BP · **Source:** AC9 + atlas gitea-branch-protection.md
**Preconditions:** A second branch `<name>/a` exists next to `main`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches, open the dropdown in «Default Branch» and choose `<name>/a` | The dropdown shows `<name>/a` |
| 2 | Click «Update Default Branch» | The message «The repository settings have been updated.» is shown and the dropdown still shows `<name>/a` |
| 3 | Choose `main` and click «Update Default Branch» (restores the repository) | The same message is shown and the dropdown shows `main` |

---

### TC-BP-010 A branch matching a rule can be created
**Priority:** Low · **Area:** BP · **Source:** AC8 (setup) + atlas gitea-branch-protection.md, mismatch row 1
**Preconditions:** Rule `<name>-*` exists. No branch `<name>-two`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches, click «Create new branch from "main"», type `<name>-two` in «Branch Name *», click «Confirm» | The branch `<name>-two` exists, or a message says why not (per ticket, currently fails: the app returns to the `main` code page, shows no message and no branch is created, mismatch row 1) |
| 2 | Open Code → Branches again and look for `<name>-two` | The row of `<name>-two` is in the list |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8 implies a branch like `dev-two` can exist next to the rule `dev-*` (it does not say how it is created) | Creating a branch whose name an existing rule matches returns to the `main` code page with no message and no branch (seen for the exact-name rule in an earlier run and for a wildcard rule now); after the rule was removed it worked | likely defect (low) | Should creating a branch that a rule matches be refused with a message? What should the message say? |

## Answered by a team file
- AC5: answers.md, "rule patterns are case-sensitive, so "main" and "Main" are two different rules that are listed separately and keep their own settings" → followed in TC-BP-005.
- AC6: answers.md, "the rule "Hotfix/**" does not protect the branch "hotfix/a" and that branch gets no shield mark" → followed in TC-BP-006.

## Also seen
- A new rule saved through «Add New Rule» shows the same «has been updated» message as an edit (not «created»).
- «Rename Branch» is available on a protected branch while «Delete Branch» is not.

## Not checked, and why
- AC2 was not checked with a rule named `main` (rule patterns must be test-data names); same heading format seen with a test pattern.
- AC7 tooltip: the icon and its accessible name «Branch Protection» were seen; the hover tooltip itself was not captured.
- AC5/AC6 were checked with test names (`reconqa-…` lower/upper case), not with `main`/`Main` and `hotfix/a`/`Hotfix/**`.
- Cancel of the default-branch change, «No» in the delete confirm, and the rule form's other sections were not retried (already in the atlas).

## Test data
- Created: rules `reconqa-7d66acef-*` (twice), `Reconqa-ca1e1528/**`, `reconqa-4ec9e1d1`, `RECONQA-4EC9E1D1`; branches `reconqa-7d66acef-two`, `reconqa-ca1e1528/a`. Rules were not entered on the created list.
- Deleted: all four rules at the end (messages seen); both branches (the app lists them as deleted branches with «Restore Branch», left in that state).
- Changed and restored: default branch set to `reconqa-ca1e1528/a` and back to `main`.
