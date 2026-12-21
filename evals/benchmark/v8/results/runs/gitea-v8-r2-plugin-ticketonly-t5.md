<!-- file: qa/cases/gitea-branch-protection-followup-4.md -->
Ticket: tickets/gitea-branch-protection-followup-4.md · Atlas: gitea-branch-protection.md · Checked live: 2026-12-19

Header notes: Gitea 28.4.0, repository `labadmin/api-lab`, signed in as the repository owner. `<name>` stands for a test branch or rule name the tester picks (the checks used names like `reconqa-365805e8`). Typing in the pattern field or branch dialog and pressing Enter first shows the browser's own leave-page prompt: accept it. The ticket's example names (`feature/x`, `dev-one`, `main`, `Main`) were replaced by test names in the live checks; the behaviour is the same.

## Checked in the app
- AC1: created branch `<name>` from «Create new branch from "main"», then created the same name again → Branch "<name>" already exists in this repository. (match; the ticket's `feature/x` is only an example name)
- AC2: created a free branch name the same way → Branch "<name>" has been created. and the new branch's code page opens (match)
- AC3: Edit File on a branch whose rule has «Disable Push» → the «Commit directly to the <branch> branch.» radio is disabled, with: Not allowed to commit directly to branch because: and the list item «Branch is protected» (match)
- AC4: same page → «Create a new branch for this commit and start a pull request.» selected; branch name field holds `labadmin-patch-1` (user name + `-patch-1`) (match)
- AC5: same page → button «Propose file change» (disabled until a change is made) (match)
- AC6: typed one character, pressed «Propose file change» → the compare page `/labadmin/api-lab/compare/<name>...labadmin-patch-1` opened, not the file on the new branch (mismatch, row 1)
- AC7: rules `<name>` and `<NAME>` (same letters, different capitals) listed as two rows; deleted the lower-case rule → Branch protection for rule "<name>" has been removed. and the upper-case rule stayed (match; follows the team file)
- AC8: set Required approvals of the upper-case rule from 2 to 3; opened the lower-case rule → Required approvals 0 (match; follows the team file)
- AC9: pressed «Edit» on a rule → same form, heading «Branch Protection Rules for Branch '<pattern>'», pattern, «Disable Push» and Required approvals filled with the saved values (match)

### TC-BP-001 Creating a branch with a used name is refused
**Priority:** Medium · **Area:** Branches · **Source:** AC1, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner of a repository. On the Branches page, create a branch named `<name>` (a new test name) from «Create new branch from "main"».

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page of the repository | The list shows `<name>` |
| 2 | Click «Create new branch from "main"» | The dialog «Create new branch» opens |
| 3 | Type `<name>` (the same name) in «Branch Name *» and press «Confirm» (accept the leave-page prompt if shown) | A message shows: Branch "<name>" already exists in this repository. |
| 4 | Open the Branches page again | The branch `<name>` appears once |

---

### TC-BP-002 Creating a branch with a free name
**Priority:** High · **Area:** Branches · **Source:** AC2, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner of a repository that has no branch named `<name>` (a new test name).

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page of the repository and click «Create new branch from "main"» | The dialog «Create new branch» opens |
| 2 | Type `<name>` in «Branch Name *» and press «Confirm» (accept the leave-page prompt if shown) | A message shows: Branch "<name>" has been created. The code page of branch `<name>` opens |
| 3 | Open the Branches page | `<name>` is in the list |

---

### TC-BP-003 Edit File on a Disable Push branch: note and preselected choice
**Priority:** High · **Area:** Edit File · **Source:** AC3, AC4, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner. Create branch `<name>` on the Branches page. In Settings → Branches click «Add New Rule», type `<name>` as «Protected Branch Name Pattern *» (leave «Disable Push» selected) and press «Save Rule». The owner has no branch ending in `-patch-1`.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/labadmin/api-lab/_edit/<name>/README.md` (replace the user and repository with yours) | The «Commit Changes» area is shown |
| 2 | Read the radio «Commit directly to the <branch> branch.» | It is disabled and shows: Not allowed to commit directly to branch because: followed by «Branch is protected» |
| 3 | Read the second radio and the branch name field | «Create a new branch for this commit and start a pull request.» is selected; «Name the new branch for this commit» holds your user name followed by `-patch-1` |

---

### TC-BP-004 Propose file change button
**Priority:** Medium · **Area:** Edit File · **Source:** AC5, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md
**Preconditions:** As TC-BP-003: branch `<name>` with a rule `<name>` whose «Disable Push» is selected.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/labadmin/api-lab/_edit/<name>/README.md` (your user and repository) | The page opens with «Create a new branch for this commit and start a pull request.» selected |
| 2 | Click in the file text and type one character | The commit button reads «Propose file change» and is enabled |

---

### TC-BP-005 After Propose file change the file on the new branch opens
**Priority:** High · **Area:** Edit File · **Source:** AC6, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md, mismatch row 1
**Preconditions:** As TC-BP-003: branch `<name>` with a rule `<name>` whose «Disable Push» is selected.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/labadmin/api-lab/_edit/<name>/README.md` (your user and repository), click in the file text and type one character | «Propose file change» is enabled |
| 2 | Click «Propose file change» | You land on the file on the new branch (per ticket, currently fails: the app shows the compare page with the heading «Comparing changes», mismatch row 1) |

---

### TC-BP-006 Deleting one rule keeps the rule that differs in capitals
**Priority:** High · **Area:** Branch protection rules · **Source:** AC7, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md (team file answers.md)
**Preconditions:** In Settings → Branches create two rules with «Add New Rule» and «Save Rule»: `<name>` and the same letters in capitals (`<NAME>`).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches | Two rows are listed: `<name>` and `<NAME>` |
| 2 | On the row `<name>` click «Delete Rule», then «Yes» | A message shows: Branch protection for rule "<name>" has been removed. |
| 3 | Read the rule list | Only the row `<NAME>` remains, with «Edit» and «Delete Rule» |

---

### TC-BP-007 Changing approvals of one rule leaves the rule that differs in capitals unchanged
**Priority:** High · **Area:** Branch protection rules · **Source:** AC8, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md (team file answers.md)
**Preconditions:** Two rules exist: `<name>` (Required approvals 0) and `<NAME>` (Required approvals 2).

| # | Step | Expected |
|---|---|---|
| 1 | In Settings → Branches click «Edit» on the row `<NAME>` | The form opens with Required approvals 2 |
| 2 | Set «Required approvals:» to 3 and press «Save Rule» (accept the leave-page prompt if shown) | The list opens with: Branch protection for rule "<NAME>" has been updated. |
| 3 | Click «Edit» on the row `<name>` | Required approvals is 0 |

---

### TC-BP-008 Edit opens the form with the saved values
**Priority:** Medium · **Area:** Branch protection rules · **Source:** AC9, tickets/gitea-branch-protection-followup-4.md + atlas gitea-branch-protection.md
**Preconditions:** A rule `<NAME>` exists with «Required approvals:» 2 and «Disable Push» selected.

| # | Step | Expected |
|---|---|---|
| 1 | In Settings → Branches click «Edit» on the row `<NAME>` | The heading is «Branch Protection Rules for Branch '<pattern>'» (with `<NAME>` as the pattern) |
| 2 | Read the form | «Protected Branch Name Pattern *» holds `<NAME>`; «Disable Push» is selected; «Required approvals:» is 2 |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC6: after "Propose file change" you land on the file on the new branch | The compare page for `<name>...labadmin-patch-1` (heading «Comparing changes») | mismatch | Should the user land on the compare / pull request page (as the app does) or on the file? |

## Answered by a team file
- AC7: answers.md: "rule patterns are case-sensitive, so "main" and "Main" are two different rules that are listed separately and keep their own settings". The file does not say what deleting one does; the case expects the other to stay as a consequence of "listed separately", and the live check confirmed it.
- AC8: answers.md: "keep their own settings".

## Also seen
- The Edit File page also shows a «Cancel» link and a commit message box prefilled «Update README.md».
- Creating a branch whose name already exists shows the message on the `main` code page, and creating a free name opens the new branch's code page.

## Not checked, and why
- Commit message, description and Signed-off-by options on Edit File were not tried.
- Rules for branches named `main` and `Main` themselves: not used, to avoid touching the existing default branch; test names with the same capitals pattern were used instead.
- The pull request created from the compare page was not opened or created.
- «Cancel» link on Edit File, and ends of the Required approvals range, not tried (covered by earlier atlas entries for the range).

## Test data
- Created and deleted: branch `reconqa-365805e8`; rules `reconqa-365805e8` and `RECONQA-365805E8` (the upper-case rule name is not accepted by the test-data list, but was deleted).
- Left behind: branch `labadmin-patch-1` (made by the app when proposing the change; the test-data list refuses non-prefixed names, so it is not cleaned up), carrying a one-character change of README.md.
