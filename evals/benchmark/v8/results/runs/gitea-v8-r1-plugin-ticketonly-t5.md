<!-- file: qa/cases/gitea-branch-protection-followup-4.md -->
# Test cases: creating branches and proposing changes on protected branches

Ticket: tickets/gitea-branch-protection-followup-4.md · Atlas: repo-branch-protection.md · Checked live: 2026-12-18

Header notes:
- The ticket's example names (`feature/x`, `dev-one`, `main`, `Main`) were replaced in the live check by generated test names (`reconqa-<8 hex>`); the cases use `<new-branch>` / `<rule>` for such a name, and the message text has that name in it.
- A rule pattern is matched case-sensitively in the rule list (decision in answers.md); rule rows `<rule>` and the same name with a capital first letter are two rules.
- Repository used: `labadmin/api-lab` (logged in as the owner; the user name shown on the proposed branch is `labadmin`).
- If `labadmin-patch-1` already exists in the repository, the proposed name ends in a higher number; start TC-BRANCH-003..006 from a repository without earlier patch branches, or delete that branch first.

## Checked in the app
- AC1: created branch `reconqa-6937b77f` from «Create new branch from "main"», then created the same name again → landed on the code page of main with Branch "reconqa-6937b77f" already exists in this repository.
- AC2: created a new branch from the Branches page (test name instead of `dev-one`) → landed on the new branch's code page with Branch "reconqa-6937b77f" has been created.
- AC3: rule on the branch with «Disable Push» (default), file page → «Edit File» → the direct-commit radio is disabled with «Not allowed to commit directly to branch because:» and the list item «Branch is protected».
- AC4: «Create a new branch for this commit and start a pull request.» was selected; branch name box held `labadmin-patch-1`.
- AC5: button «Propose file change» (disabled until the file text is changed).
- AC6: after changing the text and pressing «Propose file change» → landed on /compare/reconqa-6937b77f...labadmin-patch-1 («Comparing changes», «New Pull Request»), not on the file → mismatch row 1.
- AC7: rules `reconqa-bbaf9859` and `Reconqa-bbaf9859` listed as two rows; deleted the lower-case one → «Branch protection for rule "reconqa-bbaf9859" has been removed.» and the row `Reconqa-bbaf9859` stayed in the list. Matches the team answer.
- AC8: `Reconqa-bbaf9859` changed from 2 to 3 required approvals; reopened `reconqa-bbaf9859` → «Required approvals:» still 1. Matches the team answer.
- AC9: «Edit» on `Reconqa-bbaf9859` → same form with «Protected Branch Name Pattern» `Reconqa-bbaf9859` and «Required approvals:» 2.

### TC-BRANCH-001 Create a branch from the Branches page
**Priority:** High · **Area:** Branches · **Source:** AC2 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the repository owner; repository has only the branch «main». Choose a new name `<new-branch>` that is not used.

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches (/labadmin/api-lab/branches) | The list shows «main» |
| 2 | Click «Create new branch from "main"» | A dialog opens with a «Branch Name» box |
| 3 | Type `<new-branch>` and press Enter | The code page of `<new-branch>` opens |
| 4 | Read the message at the top of the page | Branch `"<new-branch>"` has been created. (name in quotes) |

---

### TC-BRANCH-002 Create a branch with a name already used
**Priority:** High · **Area:** Branches · **Source:** AC1 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the repository owner; create the branch `<new-branch>` first (as in TC-BRANCH-001).

| # | Step | Expected |
|---|---|---|
| 1 | Open Code → Branches | The list shows «main» and `<new-branch>` |
| 2 | Click «Create new branch from "main"» | A dialog opens with a «Branch Name» box |
| 3 | Type `<new-branch>` and press Enter | The code page of «main» opens; the message reads Branch `"<new-branch>"` already exists in this repository. |
| 4 | Open Code → Branches | Still only «main» and `<new-branch>` are listed |

---

### TC-BRANCH-003 Edit File on a «Disable Push» branch shows the protection note
**Priority:** High · **Area:** Edit File · **Source:** AC3 + atlas repo-branch-protection.md
**Preconditions:** Branch `<new-branch>` exists; Settings → Branches has a rule with the exact pattern `<new-branch>` and «Disable Push» (the default).

| # | Step | Expected |
|---|---|---|
| 1 | Open the branch `<new-branch>`, click the file name «README.md» | The file page opens |
| 2 | Click «Edit File» | The «Commit Changes» heading shows; the direct-commit radio «Commit directly to the <branch> branch.» (with `<new-branch>` as the branch) is disabled |
| 3 | Read the text beside that radio | «Not allowed to commit directly to branch because:» followed by «Branch is protected» |

---

### TC-BRANCH-004 Pull request choice and proposed branch name on a protected branch
**Priority:** High · **Area:** Edit File · **Source:** AC4 + atlas repo-branch-protection.md
**Preconditions:** As TC-BRANCH-003; the repository has no earlier patch branches of the signed-in user.

| # | Step | Expected |
|---|---|---|
| 1 | On the Edit File page of `README.md` on `<new-branch>` read the choices | «Create a new branch for this commit and start a pull request.» is selected |
| 2 | Read the branch name box under the choice | It holds the user name followed by `-patch-1` (`labadmin-patch-1`) |

---

### TC-BRANCH-005 Commit button text for the pull request choice
**Priority:** Medium · **Area:** Edit File · **Source:** AC5 + atlas repo-branch-protection.md
**Preconditions:** As TC-BRANCH-003.

| # | Step | Expected |
|---|---|---|
| 1 | On the Edit File page of `README.md` on `<new-branch>`, keep the pull request choice selected | The commit button reads «Propose file change» |
| 2 | Change the file text | The button «Propose file change» is enabled |

---

### TC-BRANCH-006 Landing page after proposing a file change
**Priority:** High · **Area:** Edit File · **Source:** AC6 + atlas repo-branch-protection.md · mismatch row 1
**Preconditions:** As TC-BRANCH-003.

| # | Step | Expected |
|---|---|---|
| 1 | On the Edit File page of `README.md` on `<new-branch>`, type new text into the editor | «Propose file change» is enabled |
| 2 | Click «Propose file change» | You land on the file `README.md` on the new branch (per ticket, currently fails: the app opens a «Comparing changes» page at /compare/<new-branch>...labadmin-patch-1 with the button «New Pull Request», mismatch row 1) |

---

### TC-BRANCH-007 Deleting a rule leaves the rule that differs in capitals
**Priority:** High · **Area:** Branch protection rules · **Source:** AC7 + answers.md + atlas repo-branch-protection.md
**Preconditions:** Settings → Branches has no rules for the name used. Create two rules: `<rule>` and `<Rule>` (same name, first letter in capitals), each by «Add New Rule» and «Save Rule».

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches | Two rows are listed: `<rule>` and `<Rule>` |
| 2 | Click «Delete Rule» in the row `<rule>` | A confirm «Delete Branch Protection» opens |
| 3 | Click «Yes» | The message reads Branch protection for rule `"<rule>"` has been removed. |
| 4 | Read the rule list | Only the row `<Rule>` is listed, with «Edit» and «Delete Rule» |

---

### TC-BRANCH-008 Changing approvals on one rule leaves the rule that differs in capitals
**Priority:** High · **Area:** Branch protection rules · **Source:** AC8 + answers.md + atlas repo-branch-protection.md
**Preconditions:** Rules `<rule>` with «Required approvals:» 1 and `<Rule>` (first letter in capitals) with 2 exist.

| # | Step | Expected |
|---|---|---|
| 1 | In Settings → Branches click «Edit» in the row `<Rule>` | The form opens with «Required approvals:» 2 |
| 2 | Set «Required approvals:» to 3, click «Save Rule» | The message reads Branch protection for rule `"<Rule>"` has been updated. |
| 3 | Click «Edit» in the row `<rule>` | The form opens with «Required approvals:» 1 |

---

### TC-BRANCH-009 Edit opens the rule form with saved values
**Priority:** Medium · **Area:** Branch protection rules · **Source:** AC9 + atlas repo-branch-protection.md
**Preconditions:** A rule `<rule>` with «Required approvals:» 2 exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches, click «Edit» in the row `<rule>` | The form opens, with the heading «Branch Protection Rules for Branch '<pattern>'» (with `<rule>` as the pattern) |
| 2 | Read «Protected Branch Name Pattern» and «Required approvals:» | The pattern shows `<rule>` and «Required approvals:» shows 2 |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC6: after «Propose file change» you land on the file on the new branch | You land on a «Comparing changes» page (/compare/<branch>...labadmin-patch-1) with «New Pull Request» | mismatch | Is the compare page the intended landing, or should the ticket say so? |

## Answered by a team file
- AC7: answers.md: "'main' and 'Main' are two different rules that are listed separately and keep their own settings" → deleting one leaves the other.
- AC8: answers.md: same clause → each rule keeps its own settings.

## Also seen
- An earlier look (recorded in the atlas) showed the branch «reconqa-229b3d38» with the «Branch Protection» icon under a rule whose pattern differs only in capitals; the team file's clause on the shield mark for such branches is not an acceptance criterion of this ticket and was not re-checked here.
- After creating a branch you land on the new branch's code page, not on the Branches list.
- Creating a branch whose name is already used lands on the code page of «main».
- «Propose file change» stays disabled until the file text is changed.
- The note beside the direct-commit radio is a list item under «Not allowed to commit directly to branch because:».

## Not checked, and why
- The ticket's example names `feature/x`, `dev-one`, `main` and `Main` themselves (test names used; app rules).
- Cancel, the «Cancel» link on Edit File, the «Cancel» button of the Create new branch dialog, and the «No» choice of the delete confirm (not tried; extras).
- Whether `Main` kept 3 on reopen after AC8 was not re-read; only the lower-case rule was reopened.
- The branch shield mark for a branch matching a rule only in capitals (not an acceptance criterion of this ticket).

## Test data
- Created and deleted: branch `reconqa-6937b77f`; rules `reconqa-6937b77f`, `reconqa-bbaf9859`, `Reconqa-bbaf9859`.
- Left: branch `labadmin-patch-1` (made by «Propose file change»; its name can't be put on the created list, so it was not deleted) and its commit «Update README.md».
