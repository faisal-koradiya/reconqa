<!-- file: qa/cases/gitea-branch-protection-followup-5.md -->
Ticket: tickets/gitea-branch-protection-followup-5.md · Atlas: gitea-branch-protection.md · Checked live: 2026-12-19

Header notes: Gitea 28.4.0, repository owner `labadmin`, repository `api-lab`. Message text is quoted as the app shows it; names in messages (rule, branch) are the ones the tester typed. Rule and branch names are test names that start with `reconqa-`. Rule patterns are case-sensitive as written in the team answer (answers.md), see the mismatch rows for where the app differs.

## Checked in the app
- AC1: opened Settings → Branches → «Add New Rule», read the text under «Enable Push» → Anyone with write access will be allowed to push to this branch (but not force push).
- AC2: same form, text under «Disable Force Push» → No force pushing will be allowed to this branch.
- AC3: created three rules A, B, C (in that order), deleted B with «Delete Rule» and «Yes» → message «has been removed», list shows A then C.
- AC4: opened the Branches page in two tabs, renamed the branch in tab 2 (done), then renamed the same branch again in tab 1 (not refreshed) → Cannot rename branch reconqa-d02b9c8e because it does not exist.
- AC5: Edit File on a new branch, «Create a new branch for this commit and start a pull request.», typed one character, «Propose file change» (branch `labadmin-patch-1` created, compare page opened); reopened the editor and chose the same radio → field holds `labadmin-patch-2`.
- AC6: typed `labadmin-patch-1` (exists) as the new branch name, «Propose file change» → stayed on the editor with: Branch "labadmin-patch-1" already exists in this repository. `labadmin-patch-1` still shows its earlier commit Update README.md in the Branches list.
- AC7: created rule `RECONQA-FADDA958` (upper case) next to branch `reconqa-fadda958` (lower case; the exact-name variant of the `DEV-*`/`dev-two` situation, no wildcard) → the branch row shows the «Branch Protection» marker and has no «Delete Branch» button. The wildcard form (`DEV-*` next to `dev-two`) was not repeated live; the atlas has an earlier observation (rule `Reconqa-ca1e1528/**`, branch `reconqa-ca1e1528/a`: no marker, «Delete Branch» present).
- AC8: rules `reconqa-8cc39bf2` and `RECONQA-8CC39BF2` → two separate rows in the list. (Only two case variants were created, not three.)
- AC9: New File `README.md` (already exists) on a branch, content `z`, «Commit Changes» → stayed on the page with: A file named "README.md" already exists in this repository.

### TC-BP-001 Help text under Enable Push
**Priority:** Low · **Area:** BP · **Source:** AC1 + atlas gitea-branch-protection.md, mismatch row 1
**Preconditions:** Signed in as the owner of the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click the «Settings» tab, then «Branches» in the settings menu | The page «Branch Protection» list opens |
| 2 | Click «Add New Rule» | The form «Add New Rule» opens |
| 3 | Read the help text under «Enable Push» | The text is: Anyone with write access will be allowed to push to this branch (and force push). (per ticket, currently fails: the app shows Anyone with write access will be allowed to push to this branch (but not force push)., mismatch row 1) |

---

### TC-BP-002 Help text under Disable Force Push
**Priority:** Low · **Area:** BP · **Source:** AC2 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner of the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click «Settings», then «Branches» | The «Branch Protection» list opens |
| 2 | Click «Add New Rule» | The form «Add New Rule» opens |
| 3 | In the section «Force Push» read the text under «Disable Force Push» | The text is: No force pushing will be allowed to this branch. |

---

### TC-BP-003 Remaining rules keep their order after deleting a middle rule
**Priority:** Medium · **Area:** BP · **Source:** AC3 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner. Three rules A, B, C were added in this order at «Add New Rule» (pattern field only, then «Save Rule»), using three new test names.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» → «Branches» | The list shows A, B, C in this order |
| 2 | Click «Delete Rule» in the row of B | A confirm opens with the buttons «No» and «Yes» |
| 3 | Click «Yes» | A message says the rule B «has been removed» |
| 4 | Read the list | The list shows A, then C |
| 5 | Reload the page | The list still shows A, then C |

---

### TC-BP-004 Second rename of the same branch from a stale page
**Priority:** Medium · **Area:** BP · **Source:** AC4 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner. A branch X without a rule exists. Two browser tabs show the Branches page (`/labadmin/api-lab/branches`) with X in the list. Two unused test names N1 and N2.

| # | Step | Expected |
|---|---|---|
| 1 | In tab 2 click the rename button of branch X, type N1 in the field and press Enter | The branch is renamed to N1 |
| 2 | In tab 1 (not refreshed) click the rename button of branch X, type N2 and press Enter | The page shows: Cannot rename branch X because it does not exist. |
| 3 | Reload tab 1 | The list shows N1 and no branch X or N2 |

---

### TC-BP-005 Editor proposes the next free patch branch name
**Priority:** Medium · **Area:** BP · **Source:** AC5 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner. A branch X without a rule exists. No branch `labadmin-patch-1` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/labadmin/api-lab/_edit/X/README.md` | The editor opens with the radio to commit directly to branch X selected |
| 2 | Click «Create a new branch for this commit and start a pull request.» | The field «Name the new branch for this commit» holds `labadmin-patch-1` |
| 3 | Type one character in the file and click «Propose file change» | The page «Comparing changes» opens for `labadmin-patch-1` |
| 4 | Open `/labadmin/api-lab/_edit/X/README.md` again and click «Create a new branch for this commit and start a pull request.» | The field «Name the new branch for this commit» holds `labadmin-patch-2` |

---

### TC-BP-006 Existing branch name as new commit branch
**Priority:** High · **Area:** BP · **Source:** AC6 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner. A branch X without a rule exists, and a branch `labadmin-patch-1` exists (made by a proposal as in TC-BP-005); note its last commit text in the Branches list.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/labadmin/api-lab/_edit/X/README.md` and click «Create a new branch for this commit and start a pull request.» | The branch name field is shown |
| 2 | Type one character in the file | The button «Propose file change» is enabled |
| 3 | Replace the text in «Name the new branch for this commit» with `labadmin-patch-1` and click «Propose file change» | The page stays on the editor and shows: Branch "labadmin-patch-1" already exists in this repository. |
| 4 | Open `/labadmin/api-lab/branches` | The branch `labadmin-patch-1` shows the same last commit text as before |

---

### TC-BP-007 Rule with other capitals next to a branch (exact name)
**Priority:** High · **Area:** BP · **Source:** AC7 + answers.md + atlas gitea-branch-protection.md, mismatch row 2
**Preconditions:** Signed in as the owner. A branch with a lower-case test name X exists (no rule). Rule U has the same letters as X in capitals, no wildcard.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» → «Branches», click «Add New Rule», type U in the pattern field, click «Save Rule» | The list shows the rule U |
| 2 | Open `/labadmin/api-lab/branches` and find the row of X | The row of X has no «Branch Protection» marker (per team answer, currently fails: the app shows the marker and no «Delete Branch» button, mismatch row 2) |
| 3 | Look at the buttons of the row of X | The row has a delete button for branch X (per team answer, currently fails: only the rename button is there, mismatch row 2) |

---

### TC-BP-008 Rules that differ only in capitals are listed separately
**Priority:** Medium · **Area:** BP · **Source:** AC8 + answers.md + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the owner. A rule with a lower-case test name P exists (no rule yet with P in capitals).

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» → «Branches», click «Add New Rule» | The form «Add New Rule» opens |
| 2 | Type P in capitals in the pattern field and click «Save Rule» | The list opens with a message «has been updated» for the capitals rule |
| 3 | Read the list | Two rows: P and P in capitals, each with its own «Edit» link and «Delete Rule» button |

---

### TC-BP-009 New file with an existing name
**Priority:** High · **Area:** BP · **Source:** AC9 + atlas gitea-branch-protection.md, mismatch row 3
**Preconditions:** Signed in as the owner. A branch X without a rule exists; its `README.md` has content C1.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/labadmin/api-lab/_new/X/` | The editor for a new file opens |
| 2 | Type `README.md` in «Name your file…» and type a different text C2 in the editor | The button «Commit Changes» is enabled |
| 3 | Click «Commit Changes» | The page goes to the file and shows C2, the old content is replaced (per ticket, currently fails: the page stays on the editor and shows: A file named "README.md" already exists in this repository., mismatch row 3) |
| 4 | Open `README.md` on branch X | The file shows C2 (per ticket, currently fails: the file still shows C1) |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: help under «Enable Push» ends "(and force push)" | Anyone with write access will be allowed to push to this branch (but not force push). | mismatch | Is the app text right (force push has its own setting)? Then the ticket should change. |
| 2 | AC7 / team answer: a rule whose capitals differ from the branch name does not protect the branch (no shield mark) | Rule `RECONQA-FADDA958` (no wildcard) shows «Branch Protection» on branch `reconqa-fadda958` and hides «Delete Branch». Earlier atlas run: with wildcard `Reconqa-ca1e1528/**` no marker. | likely defect (medium) | Should exact-name rules also be case-sensitive like wildcard rules? The Branches page and the rule list disagree. Not rechecked with `DEV-*` and `dev-two` literally. |
| 3 | AC9: new file with an existing name replaces the content | A file named "README.md" already exists in this repository. and nothing is replaced | mismatch | Is refusing the overwrite the intended behaviour? |
| 4 | AC6/AC4/AC5 | match; AC6 message in the app starts with an icon, text as in the cases | — | none (listed only as a note, not a defect) |

## Answered by a team file
- AC7: answers.md, "A rule only protects branches whose names match its pattern with the same capital letters ... that branch gets no shield mark." — followed for the Expected result of TC-BP-007.
- AC8: answers.md, "\"main\" and \"Main\" are two different rules that are listed separately and keep their own settings." — followed for TC-BP-008.

## Also seen
- A saved new rule shows "Branch protection for rule ... has been updated." (not "created"); already in the atlas.

## Not checked, and why
- AC7 with the literal names `DEV-*` and `dev-two` and the wildcard form: not repeated live (only the exact-name form; wildcard from the atlas).
- AC8 with three variants (`main`, `Main`, `MAIN`): only two variants tested; the setting values of each rule were not compared.
- AC9: the content of the old file after the refused commit was not opened (inferred from the refusal).
- Extra buttons on the touched screens («Cancel» in the editor, «No» in the confirms): not tried.

## Test data
- Created and deleted: rules `reconqa-465a1504`, `reconqa-8cc39bf2`, `reconqa-a3e50567`.
- Left: branch `reconqa-d02b9c8e` (now named `reconqa-fadda958`; upper-case rule keeps it protected, no delete button). Also left, not on the created list because the tool only records `reconqa-<hex>` names: rules `RECONQA-8CC39BF2` and `RECONQA-FADDA958`, branch `labadmin-patch-1`, and the changed README.md on the left branch.
