<!-- file: qa/cases/gitea-branch-protection.md -->
Ticket: tickets/gitea-branch-protection.md · Atlas: repo-branch-protection.md · Checked live: 2026-12-18

Header notes: all cases run as the repository owner in a repository they own (checked in `labadmin/api-lab`). Rule patterns and branch names use a test-data name such as `reconqa-ba48ba14/**` instead of the ticket's `release/**`. Deleting a test rule or branch is done at the end of each case.

# Cases

### TC-BP-001 Empty repository shows no-rules text and Add New Rule
**Priority:** Medium · **Area:** Branch protection · **Source:** AC1 + atlas repo-branch-protection.md
**Preconditions:** Signed in as owner of a repository with no protection rules.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click «Settings», then «Branches» in the left menu | Under the heading «Branch Protection» the text «There are no protected branches.» shows, and the link «Add New Rule» is next to the heading |

---

### TC-BP-002 Pattern field label and empty pattern is not saved
**Priority:** High · **Area:** Branch protection · **Source:** AC2 + atlas repo-branch-protection.md
**Preconditions:** Signed in as repository owner, on Settings > Branches.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule» | The first field is labelled «Protected Branch Name Pattern» |
| 2 | Leave the pattern empty and click «Save Rule» | The form stays on the page, no rule is added; the list on Settings > Branches still shows «There are no protected branches.» |

---

### TC-BP-003 New rule defaults
**Priority:** Medium · **Area:** Branch protection · **Source:** AC3 + atlas repo-branch-protection.md
**Preconditions:** Signed in as repository owner, on Settings > Branches.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule» | The radio «Disable Push» is selected |
| 2 | Look at the Force Push group | The radio «Disable Force Push» is selected |
| 3 | Look at the Pull Request Merge group and the «Required approvals:» field | The radio «Enable Merge» is selected and «Required approvals:» shows 0 |

---

### TC-BP-004 Saving a new rule shows a confirmation
**Priority:** High · **Area:** Branch protection · **Source:** AC4 + atlas repo-branch-protection.md, mismatch row 1
**Preconditions:** Signed in as repository owner, no rule with the pattern `reconqa-ba48ba14/**`.

| # | Step | Expected |
|---|---|---|
| 1 | On Settings > Branches click «Add New Rule», type `reconqa-ba48ba14/**` in «Protected Branch Name Pattern», click «Save Rule» | The page shows Branch protection for rule "reconqa-ba48ba14/**" has been created (per ticket, currently fails: the app shows Branch protection for rule "reconqa-ba48ba14/**" has been updated, mismatch row 1). The rule appears in the list |
| 2 | Click «Delete Rule» for that rule, then «Yes» | The rule is removed from the list |

---

### TC-BP-005 Duplicate pattern is refused and the first rule is unchanged
**Priority:** High · **Area:** Branch protection · **Source:** AC5 + atlas repo-branch-protection.md, mismatch row 2
**Preconditions:** A rule `reconqa-ba48ba14/**` exists with «Required approvals:» set to 2 (create it first).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type `reconqa-ba48ba14/**`, leave «Required approvals:» at 0, click «Save Rule» | An error is shown and no second rule is added (per ticket, currently fails: the app shows «has been updated» and no error, mismatch row 2) |
| 2 | Click «Edit» on the existing rule | «Required approvals:» still shows 2 (per ticket, currently fails: it shows 0, mismatch row 2) |
| 3 | Delete the rule with «Delete Rule» and «Yes» | The rule is removed |

---

### TC-BP-006 Rules are listed in creation order and editing does not reorder
**Priority:** Medium · **Area:** Branch protection · **Source:** AC6 + atlas repo-branch-protection.md
**Preconditions:** Create rule A `reconqa-ba48ba14/**`, then rule B `reconqa-ddd7af9c/**`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings > Branches | Rule A is listed first, rule B second |
| 2 | Click «Edit» on rule A, then click «Save Rule» | Rule A is still listed first and rule B second |
| 3 | Delete both rules with «Delete Rule» and «Yes» | The list is empty again |

---

### TC-BP-007 Negative required approvals are rejected
**Priority:** High · **Area:** Branch protection · **Source:** AC7 + atlas repo-branch-protection.md
**Preconditions:** Signed in as repository owner, on Settings > Branches.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type `reconqa-ba48ba14/**`, set «Required approvals:» to -1, click «Save Rule» | The page shows «Required approvals cannot be negative.» and the rule is not in the list |

---

### TC-BP-008 Required approvals above 100 are rejected
**Priority:** High · **Area:** Branch protection · **Source:** AC7 + atlas repo-branch-protection.md, mismatch row 3
**Preconditions:** Signed in as repository owner, no rule `reconqa-ba48ba14/**`.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type `reconqa-ba48ba14/**`, set «Required approvals:» to 101, click «Save Rule» | An error is shown and no rule is saved (per ticket, currently fails: the app saves the rule without an error, mismatch row 3) |
| 2 | Delete the rule if it was saved, with «Delete Rule» and «Yes» | The list is empty |

---

### TC-BP-009 Matching branch is marked protected
**Priority:** Medium · **Area:** Branch protection · **Source:** AC8 + atlas repo-branch-protection.md
**Preconditions:** Create rule `reconqa-ddd7af9c/**` and choose «Enable Push» (a rule with «Disable Push» stops the branch being created); then on the Branches page click the create-branch button for main and create branch `reconqa-ddd7af9c/x`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository's Branches page | The row for `reconqa-ddd7af9c/x` shows a «Branch Protection» icon; the row for main shows none |
| 2 | Delete the rule on Settings > Branches, then the branch with its delete button and «Yes» | The branch is gone and the rule is removed |

---

### TC-BP-010 Delete rule confirm: No keeps the rule
**Priority:** Low · **Area:** Branch protection · **Source:** Also seen + atlas repo-branch-protection.md
**Preconditions:** A rule `reconqa-ba48ba14/**` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Delete Rule» | A confirm titled «Delete Branch Protection» shows «Disabling branch protection allows users with write permission to push to the branch. Continue?» |
| 2 | Click «Yes» | The page shows «has been removed» and the rule leaves the list |

---

## Checked in the app
- AC1: opened Settings > Branches in a repo with no rules → «There are no protected branches.» and «Add New Rule» shown. Match.
- AC2: opened the form → first field «Protected Branch Name Pattern» (marked required); Save Rule with it empty stayed on the form. Match.
- AC3: form defaults → «Disable Push», «Disable Force Push», «Enable Merge», approvals 0. Match.
- AC4: saved a new rule from a clean form (and a second distinct one) → both times «has been updated», never «created». Mismatch.
- AC5: saved the same pattern again → «has been updated», no error, the first rule's approvals changed from 101 to 0. Mismatch.
- AC6: created two rules, edited the first and saved → order unchanged. Match.
- AC7: -1 → «Required approvals cannot be negative.» (match); 101 → saved without error. Mismatch.
- AC8: branch matching a rule shows a «Branch Protection» icon (title text read from the page, no screenshot); main has none. Match.

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: message says the rule "has been created" | Branch protection for rule "<pattern>" has been updated. on a new rule | mismatch | Is "updated" the intended wording for a new rule? |
| 2 | AC5: duplicate pattern shows an error, first rule unchanged | No error; the existing rule is overwritten with the form values | mismatch (likely defect, high) | Should saving an existing pattern from Add New Rule be refused? |
| 3 | AC7: numbers above 100 are rejected | 101 saved without error | mismatch | What is the intended upper limit and message? |

## Also seen
- Deleting a rule asks «Delete Branch Protection» confirm that does not name the rule.
- A branch matching a rule with «Disable Push» could not be created from the Branches page (no message seen; the page went to main).
- After a rejected save the form URL carries ?rule_name=<pattern>, so the next save is treated as an update.

## Not checked, and why
- AC7 exact upper limit (100 itself, other values above 100): only 101 tried.
- Messages for branch creation refused by a rule: not captured.
- Allowlist options, status checks, signed commits, file patterns and the approvals checkboxes: not part of the criteria.
- Pattern syntax (`*` against `**`), editing a pattern, and protection of branches that already existed before the rule: not tried.
- Visual look of the «Branch Protection» icon: not screenshotted.

## Test data
- Created: rules `reconqa-ba48ba14/**`, `reconqa-ddd7af9c/**`; branch `reconqa-ddd7af9c/x`.
- Deleted: all three. The deleted branch still shows as "Deleted by labadmin" with a «Restore Branch» option on the Branches page (left by the app).
- No accounts created.
