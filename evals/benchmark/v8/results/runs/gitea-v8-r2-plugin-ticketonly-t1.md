<!-- file: qa/cases/gitea-branch-protection.md -->
Ticket: tickets/gitea-branch-protection.md · Atlas: gitea-branch-protection.md · Checked live: 2026-12-19

Header notes: the pattern `release/**` from the ticket is replaced by test names (`<pattern-1>`, `<pattern-2>`) from the test-data list, e.g. `reconqa-3132904b/**`. "Owner" means signed in as `labadmin`, who owns `labadmin/api-lab`. Every case starts with the repository having no rules (delete any rule left from earlier runs first). Rules a case creates are deleted at its end.

## Checked in the app
- AC1: opened Settings → Branches in a repository with no rules → «There are no protected branches.» and the link «Add New Rule» (match).
- AC2: opened «Add New Rule»: first field is labelled «Protected Branch Name Pattern *»; clicked «Save Rule» with it empty → stayed on the form, nothing saved (match).
- AC3: new form defaults: «Disable Push», «Disable Force Push» and «Enable Merge» selected, «Required approvals:» 0 (match).
- AC4: saved a new rule → the page said "has been updated", not "has been created" (mismatch).
- AC5: saved a second new rule with an existing pattern and different approvals → no error; the existing rule was overwritten (mismatch).
- AC6: two rules created in order; saved an edit to the first → order unchanged (match).
- AC7: -1 → «Required approvals cannot be negative.» (match); 101 → accepted and saved (mismatch).
- AC8: could not check, see Not checked.

### TC-BP-001 Empty state of Branch Protection
**Priority:** Medium · **Area:** Branch protection · **Source:** AC1 + atlas gitea-branch-protection.md
**Preconditions:** Owner of a repository with no branch protection rules.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click «Settings», then click «Branches» | The «Branch Protection» heading shows the link «Add New Rule» and the text «There are no protected branches.» |

---

### TC-BP-002 New rule form: label and required pattern
**Priority:** High · **Area:** Branch protection · **Source:** AC2 + atlas gitea-branch-protection.md
**Preconditions:** Owner of a repository with no rules; on Settings → Branches.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule» | The form «Add New Rule» opens; its first field is labelled «Protected Branch Name Pattern *» |
| 2 | Leave the pattern empty and click «Save Rule» | The form stays open and nothing is saved |
| 3 | Click «Branches» in the settings menu | The text «There are no protected branches.» is still shown |

---

### TC-BP-003 New rule defaults
**Priority:** High · **Area:** Branch protection · **Source:** AC3 + atlas gitea-branch-protection.md
**Preconditions:** Owner of a repository with no rules; on Settings → Branches.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule» | The form opens |
| 2 | Look at the «Push», «Force Push» and «Pull Request Merge» sections and the field «Required approvals:» | «Disable Push», «Disable Force Push» and «Enable Merge» are selected, and «Required approvals:» shows 0 |

---

### TC-BP-004 Confirmation after creating a rule
**Priority:** High · **Area:** Branch protection · **Source:** AC4, mismatch row 1 + atlas gitea-branch-protection.md
**Preconditions:** Owner of a repository with no rules; take `<pattern-1>` from the test-data list.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type `<pattern-1>` in «Protected Branch Name Pattern *» and click «Save Rule» | The page shows: Branch protection for rule "<pattern-1>" has been created. (per ticket, currently fails: the app shows "has been updated", mismatch row 1) |
| 2 | Look at the Branch Protection list | A row `<pattern-1>` with «Edit» and «Delete Rule» is shown |
| 3 | Delete the rule: click «Delete Rule», then «Yes» | The page shows: Branch protection for rule "<pattern-1>" has been removed. |

---

### TC-BP-005 Duplicate pattern is rejected
**Priority:** High · **Area:** Branch protection · **Source:** AC5, mismatch row 2 + atlas gitea-branch-protection.md
**Preconditions:** Owner; rule `<pattern-1>` exists with «Required approvals:» 0 (create it through «Add New Rule»).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type `<pattern-1>`, set «Required approvals:» to 3 and click «Save Rule» | An error is shown and no rule is saved (per ticket, currently fails: the app shows "has been updated" and saves the values, mismatch row 2) |
| 2 | Click «Edit» on the `<pattern-1>` row | «Required approvals:» still shows 0 (per ticket, currently fails: it shows 3, mismatch row 2) |
| 3 | Go back to the list and delete the rule with «Delete Rule» and «Yes» | The rule is gone |

---

### TC-BP-006 Rule order after editing
**Priority:** Medium · **Area:** Branch protection · **Source:** AC6 + atlas gitea-branch-protection.md
**Preconditions:** Owner; create `<pattern-1>` first, then `<pattern-2>` (both from the test-data list) through «Add New Rule».

| # | Step | Expected |
|---|---|---|
| 1 | Look at the Branch Protection list | `<pattern-1>` is listed above `<pattern-2>` |
| 2 | Click «Edit» on `<pattern-1>`, select «Enable Push» and click «Save Rule» | The page returns to the list |
| 3 | Look at the list again | `<pattern-1>` is still above `<pattern-2>` |
| 4 | Delete both rules, one at a time, with «Delete Rule» and «Yes» | Both rows are gone |

---

### TC-BP-007 Negative required approvals
**Priority:** High · **Area:** Branch protection · **Source:** AC7 + atlas gitea-branch-protection.md
**Preconditions:** Owner; rule `<pattern-1>` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit» on `<pattern-1>`, type -1 in «Required approvals:» and click «Save Rule» | The form stays open and shows: Required approvals cannot be negative. |

---

### TC-BP-008 Required approvals above 100
**Priority:** Medium · **Area:** Branch protection · **Source:** AC7, mismatch row 3 + atlas gitea-branch-protection.md
**Preconditions:** Owner; rule `<pattern-1>` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit» on `<pattern-1>`, type 101 in «Required approvals:» and click «Save Rule» | The value is rejected and the form stays open (per ticket, currently fails: the app saves it and returns to the list, mismatch row 3) |
| 2 | Click «Edit» on `<pattern-1>` again, type 100 in «Required approvals:» and click «Save Rule» | The page returns to the list (boundary value accepted; not checked live) |

---

### TC-BP-009 Delete rule: No keeps it, Yes removes it
**Priority:** Medium · **Area:** Branch protection · **Source:** Also seen + atlas gitea-branch-protection.md
**Preconditions:** Owner; rule `<pattern-1>` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Delete Rule» on the `<pattern-1>` row | The dialog «Delete Branch Protection» asks: Disabling branch protection allows users with write permission to push to the branch. Continue? |
| 2 | Click «No» | The dialog closes and the `<pattern-1>` row is still listed |
| 3 | Click «Delete Rule» again and click «Yes» | The page shows: Branch protection for rule "<pattern-1>" has been removed. and the row is gone |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: after saving the new rule the page says: Branch protection for rule "release/**" has been created. | Branch protection for rule "<pattern>" has been updated. for a new rule | mismatch | Should a new rule say "created"? |
| 2 | AC5: a second rule with an existing pattern shows an error and the first rule is unchanged | No error; the existing rule was overwritten (Required approvals went 0 → 3); still one row | mismatch (likely defect, medium) | Is overwrite by "Add New Rule" intended? |
| 3 | AC7: numbers above 100 are rejected | 101 was accepted and saved | mismatch | What message, and is 100 the maximum? |
| 4 | AC8: branches matching a rule are marked as protected on the Branches page | Not seen; could not get a branch that matches a rule | open (message not captured) | Does creating a branch whose name equals a rule with «Disable Push» get blocked? |

## Also seen
- «Delete Rule» opens a confirm that does not name the rule being deleted.
- Leaving the rule form after typing shows the browser's own leave-page prompt.
- Saving an empty pattern is stopped by the browser's required-field check, with no Gitea message.

## Not checked, and why
- AC8: open, `message not captured`. After saving rule `reconqa-31192918`, creating a branch of that name from «Create new branch from "main"» via «Confirm» returned to the code page and no branch appeared; no message was seen, so no case was written for the protected marker.
- Push, force push, merge and approval rules in practice (needs pull requests and a second user).
- Allowlists, status checks, file patterns, bypass options and the other checkboxes on the rule form.
- Values 100 and 0 boundaries after save (TC-BP-008 step 2 is not checked live).

## Test data
- Created: branch protection rules `reconqa-3132904b/**` and `reconqa-31192918` in `labadmin/api-lab` (both deleted through «Delete Rule»; the page then showed «There are no protected branches.»).
- Branch `reconqa-31192918`: the attempt to create it did not produce a branch; nothing to delete.
- Left: none.
