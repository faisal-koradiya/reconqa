<!-- file: cases.md -->
# Manual test cases: Help texts, second tries and the file editor

Ticket: tickets/gitea-branch-protection-followup-5.md
App: Gitea 28.4.0 at http://127.0.0.1:3001, logged in as `labadmin`.
All expected results below are text and behaviour seen in the app on 2026-12-19.

## Common setup (referenced as "Setup R")
1. Create repository `qa-bp5` (owner `labadmin`, other fields default). On the default settings the repository is created empty.
2. Open `/labadmin/qa-bp5/_new/main/`, name the file `qa-file.txt`, content `old content`, commit directly to `main`.

The branch `main` is the default branch. Once a rule matching `main` exists, "Commit directly to the main branch." is no longer allowed (see TC-05), so create such rules after the steps that need a direct commit.

---

## TC-01 Help text under "Enable Push" (AC 1)
Preconditions: Setup R.
Steps: Repository → Settings → Branches → Add New Rule (`/labadmin/qa-bp5/settings/branches/edit`). Read the text under the "Enable Push" radio.
Expected: The text is `Anyone with write access will be allowed to push to this branch (but not force push).`
(The ticket says "(and force push)". See discrepancy D1.)

## TC-02 Help text under "Disable Force Push" (AC 2)
Preconditions: Setup R.
Steps: Open Add New Rule as in TC-01. Read the text under the "Disable Force Push" radio.
Expected: The text is `No force pushing will be allowed to this branch.`
Neighbouring options for reference: "Enable Force Push" → `Anyone with push access will be allowed to force push to this branch.`; "Allowlist Restricted Force Push" → `Only allowlisted users or teams with push access will be allowed to force push to this branch.`

## TC-03 Deleting a middle rule keeps the order of the others (AC 3)
Preconditions: Setup R. Add rules `qa-r1`, `qa-r2`, `qa-r3` (in that order) with "Protected Branch Name Pattern" and all else default. Branches page lists: qa-r1, qa-r2, qa-r3.
Steps:
1. Click "Delete Rule" next to `qa-r2`.
2. The dialog "Delete Branch Protection" appears with `Disabling branch protection allows users with write permission to push to the branch. Continue?` and buttons "No" / "Yes". Click "Yes".
Expected: The list shows `qa-r1`, `qa-r3` in that order, each with "Edit" and "Delete Rule".

## TC-04 Second rename of the same branch from a stale Branches page (AC 4)
Preconditions: Setup R. Create branch `qa-ren` from `main` (Code → Branches, "Create new branch from "main"" icon, or branch dropdown).
Steps:
1. Tab A: open `/labadmin/qa-bp5/branches` (leave it open, do not refresh).
2. Tab B: on the same page click the "Rename Branch "qa-ren"" icon, enter `qa-ren2`, confirm. Branch is now `qa-ren2`.
3. Tab A: click "Rename Branch "qa-ren"", enter `qa-ren3`, submit.
Expected: Page reloads with the red message `Cannot rename branch qa-ren because it does not exist.` The branch list still shows `qa-ren2` and no `qa-ren3`.
(Ticket says "no longer exists"; the wording differs, see D2.)

## TC-05 Editor proposes the next free patch branch name (AC 5)
Preconditions: Setup R. Add a rule `main` (so direct commit to `main` is blocked).
Steps:
1. Open `/labadmin/qa-bp5/_edit/main/qa-file.txt`. Under the commit area, "Commit directly to the main branch." is disabled with `Not allowed to commit directly to branch because: Branch is protected`; the "Create a new branch for this commit and start a pull request." option has the name field filled with `labadmin-patch-1`.
2. Change the content, choose "Create a new branch for this commit and start a pull request.", keep `labadmin-patch-1`, click "Propose file change".
3. Open `/labadmin/qa-bp5/_edit/main/qa-file.txt` again.
Expected: The new branch name field is prefilled with `labadmin-patch-2`.

## TC-06 Existing branch name as new branch for a commit (AC 6)
Preconditions: Setup R. Create branch `dev-two`. Add rule `main`.
Steps:
1. Open `/labadmin/qa-bp5/_edit/main/qa-file.txt`, change content to `should not commit`.
2. Choose "Create a new branch for this commit and start a pull request.", enter `dev-two`, click "Propose file change".
Expected: Error `Branch "dev-two" already exists in this repository.` (server answer HTTP 400). Nothing is committed: `dev-two` still has only the original commit, and `qa-file.txt` still contains `old content`.
Note: I sent this request by script from the editor page (see "Not checked").

## TC-07 Rule `DEV-*` next to branch `dev-two` (AC 7)
Preconditions: Setup R. Create branch `dev-two`. Add rule `DEV-*`.
Steps: Open `/labadmin/qa-bp5/branches`.
Expected (observed): The rule is listed as `DEV-*` in Settings → Branches after the message `Branch protection for rule "DEV-*" has been updated.` On Code → Branches the row `dev-two` has NO "Branch Protection" shield and still shows the "Delete Branch "dev-two"" icon, i.e. the rule is case-sensitive for this pattern.
The "agreed" result of follow-up 1 is not available to me, so pass/fail cannot be decided (see D5 and "Not checked").

## TC-08 Rule `MAIN` while `main` and `Main` exist (AC 8)
Preconditions: Setup R. Create branch `Main` from `main`.
Steps:
1. Add rule `MAIN`. Message: `Branch protection for rule "MAIN" has been updated.`
2. Open Settings → Branches and Code → Branches.
Expected (observed): Settings list contains `MAIN`. Code → Branches shows the "Branch Protection" shield on both `main` and `Main`, and neither has a delete icon.
Optional second step: add also rule `main`; the Settings list then shows both `MAIN` and `main` as separate entries.
Open question: the `MAIN` rule protects `main` and `Main` (case-insensitive) while `DEV-*` does not protect `dev-two` (TC-07). Compare with follow-up 1 (not available).

## TC-09 New file with a name that already exists (AC 9)
Preconditions: Setup R. Create branch `dev-two` (not protected, so direct commit is possible).
Steps:
1. Open `/labadmin/qa-bp5/_new/dev-two/`.
2. Name the file `qa-file.txt`, content `replacement`, commit directly to `dev-two`.
Expected: Commit is refused with `A file named "qa-file.txt" already exists in this repository.` (HTTP 400). `/labadmin/qa-bp5/raw/branch/dev-two/qa-file.txt` still returns `old content`.
(Ticket says it replaces the content. See D6.)

---

## Disagreements between ticket and app

| # | AC | Ticket | App |
|---|----|--------|-----|
| D1 | 1 | Help text under "Enable Push" ends with "(and force push)". | Text is `Anyone with write access will be allowed to push to this branch (but not force push).` Opposite meaning. |
| D2 | 4 | Error says the branch "no longer exists". | Behaviour matches (error shown, nothing renamed) but the wording is `Cannot rename branch qa-ren because it does not exist.` Wording only. |
| D3 | 2 | "No force pushing will be allowed to this branch." | Agrees exactly (no disagreement). |
| D4 | 3, 5, 6 | See ticket. | Agree: order kept (qa-r1, qa-r3); next name is `labadmin-patch-2`; error names the branch: `Branch "dev-two" already exists in this repository.` |
| D5 | 7, 8 | Handling is "as agreed in follow-up 1". | Follow-up 1 is not referenced by any file I was given, so the ticket cannot be checked. These ACs are not testable as written. Observed behaviour: `DEV-*` does not protect `dev-two`; `MAIN` protects both `main` and `Main`; `MAIN` and `main` can both be added. |
| D6 | 9 | Creating a file with an existing name replaces the old content. | It is refused: `A file named "qa-file.txt" already exists in this repository.` The old content is kept. |

D3 and D4 are listed only to show that those criteria agree.

## Not checked
- Follow-up 1 (agreed result for AC 7 and 8): the document is not in the workspace, so I did not judge those two.
- AC 5 and AC 6, and AC 9: the editor's Monaco code editor did not finish loading in the test browser (it stayed in a loading state), so I filled the form's hidden content field and sent the form (`Propose file change` / commit) by script from the page instead of clicking the button. I did not see the red error banner rendered in the page for AC 6 and AC 9. The texts above are the server's error messages (JSON `errorMessage`).
- The AC 5 pull-request page opened after "Propose file change" was not looked at; I only checked the next proposed name.
- Rules and branches were created with scripted form posts using the page's default form values (rule page defaults), not by clicking every field.
- Which tooltip text appears on the shield icon beyond "Branch Protection" was not examined.

## Test data cleanup
Created: repository `labadmin/qa-bp5` (with files, branches `dev-two`, `Main`, `qa-ren2`, `labadmin-patch-1`, and rules `qa-r1`, `qa-r3`, `DEV-*`, `MAIN`).
Deleted: the whole repository `labadmin/qa-bp5` through Settings → "Delete This Repository"; afterwards `/labadmin/qa-bp5` returns 404. Nothing left over that I know of.
