<!-- file: cases.md -->
# Manual test cases – Creating branches and proposing changes on protected branches

Ticket: tickets/gitea-branch-protection-followup-4.md
App: Gitea 28.4.0 at http://127.0.0.1:3001, logged in as `labadmin`.
Expected results below are copied from what the app showed during exploration (2026-12-19).

Common setup ("repo setup"): New Repository (`/repo/create`) → Repository Name `qa-bp` → tick "Initialize Repository" (adds README.md, default branch `main`) → create. Repository lands at `/labadmin/qa-bp`.

Note on the protection rule form: a new rule is created from Settings → Branches → "Add New Rule" (`/labadmin/qa-bp/settings/branches/edit`). Its default push choice is "Disable Push" (radio preselected), so a rule that only has a name pattern already disables push.

---

## TC-01 Duplicate branch name is rejected (AC 1)
Preconditions: repo setup; then create branch `feature/x` from `main` (Code → Branches, or POST to `/labadmin/qa-bp/branches/_new/branch/main` with `new_branch_name=feature/x`).
Steps:
1. Create a branch named `feature/x` again from `main`.
Expected: redirected to `/labadmin/qa-bp/src/branch/main`; message: Branch "feature/x" already exists in this repository.
(Observed: yes, identical text.)

## TC-02 Create branch `dev-one` (AC 2)
Preconditions: repo setup (no `dev-one` branch).
Steps:
1. Create branch `dev-one` from `main`.
Expected: message: Branch "dev-one" has been created. The app opens `/labadmin/qa-bp/src/branch/dev-one/` (the code view of the new branch), not the Branches list.
Variant: create `dev-one` again → Branch "dev-one" already exists in this repository.

## TC-03 Edit File on a "Disable Push" branch shows the note (AC 3)
Preconditions: repo setup; Settings → Branches → Add New Rule, "Protected Branch Name Pattern" `main`, leave "Disable Push" selected, press "Save Rule".
Steps:
1. Open `/labadmin/qa-bp/_edit/main/README.md`.
Expected: radio choice "Commit directly to the main branch." is shown with the text Not allowed to commit directly to branch because: Branch is protected.

## TC-04 New-branch choice preselected and branch name proposed (AC 4)
Preconditions: as TC-03; the repo has no branch ending `-patch-N`.
Steps:
1. Open `/labadmin/qa-bp/_edit/main/README.md`.
Expected: "Create a new branch for this commit and start a pull request." is selected; the "Commit directly" choice is not selected. New branch name field contains `labadmin-patch-1`.
Variant (after a patch-1 branch exists): the field proposes `labadmin-patch-2`.

## TC-05 Commit button label (AC 5)
Preconditions: as TC-03.
Steps:
1. Open `/labadmin/qa-bp/_edit/main/README.md`.
Expected: with the new-branch choice selected, the button reads "Propose file change".
Contrast: on an unprotected branch (e.g. `dev-one`, no rule) the page shows "Commit directly to the dev-one branch." preselected and the button reads "Commit Changes".

## TC-06 After proposing, where you land (AC 6)
Preconditions: as TC-03.
Steps:
1. Open `/labadmin/qa-bp/_edit/main/README.md`.
2. Click in the editor, type a character (the button stays disabled until the content changes).
3. Press "Propose file change".
Expected (observed): page `/labadmin/qa-bp/compare/main...labadmin-patch-1`, titled "Comparing changes", with "New Pull Request" and "Create Pull Request" buttons. You do NOT land on the file (see discrepancy D1).

## TC-07 Deleting rule `main` keeps rule `Main` (AC 7)
Preconditions: repo setup; create rule `main` and rule `Main` (Settings → Branches → Add New Rule → Save Rule each).
Steps:
1. On Settings → Branches press "Delete Rule" next to `main`; the dialog "Delete Branch Protection" says "Disabling branch protection allows users with write permission to push to the branch. Continue?" – press "Yes".
Expected: message: Branch protection for rule "main" has been removed. The list still contains `Main` with "Edit" and "Delete Rule".

## TC-08 Changing approvals of `Main` does not touch `main` (AC 8)
Preconditions: repo setup; create rule `main` with "Required approvals" 2; rule `Main` with 1.
Steps:
1. Edit `Main`, set "Required approvals" to 3, "Save Rule".
2. Open Edit for `main`.
Expected: message: Branch protection for rule "Main" has been updated. `Main` shows 3; `main` still shows 2.

## TC-09 Edit opens the form with saved values (AC 9)
Preconditions: repo setup; create rule `main` with "Required approvals" 2 and the default "Disable Push".
Steps:
1. Settings → Branches → press "Edit" on `main`.
Expected: form at `/settings/branches/edit?rule_name=main`; pattern field `main`, "Required approvals" 2, "Disable Push" selected, button "Save Rule". The page heading is Branch Protection Rules for Branch 'main' (the "Add New Rule" form's heading is "Add New Rule"; fields are the same).

---

## Discrepancies between ticket and app

| # | AC | Ticket says | App does |
|---|----|-------------|----------|
| D1 | 6 | After "Propose file change" you land on the file on the new branch. | You land on the compare page `/compare/main...labadmin-patch-1` ("Comparing changes", "New Pull Request"), not the file. |
| D2 | 2 | (implied) create from the Branches page | Message text matches, but the app then shows the code view of the new branch (`/src/branch/dev-one/`), not the Branches page. (Minor; I posted the create request directly, see Not checked.) |
| D3 | 9 | "the same form" | Fields and buttons are the same, but the heading differs: "Add New Rule" vs Branch Protection Rules for Branch 'main'. Minor. |
| D4 | 7, 8 | – | Matches the agreed answers (case-sensitive, separate rules): no disagreement. |
| D5 | 4 | Proposed name has `-patch-1` | Matches for first proposal; second proposal gets `labadmin-patch-2`. |
| D6 | (extra) | – | Saving a brand-new rule shows Branch protection for rule "main" has been updated. (wording says "updated" on creation). |

ACs 1, 3, 4, 5, 7, 8 agree with the app; the only real disagreement is AC 6 (D1).

## Not checked
- AC 1/2: I created branches by sending the create request directly (same endpoint as the Branches page's create-branch dialog) rather than clicking the dialog, so the dialog's own labels/validation (empty or invalid names) were not checked.
- Shield mark on protected branches and the "Hotfix/**" pattern from answers.md: not part of the ACs, not checked.
- Not checked: the "Commit directly" choice being selectable and submitting it (blocked server-side behaviour), and limits such as very long branch names or invalid characters.
- Pull request creation after the compare page was not done.

## Test data cleanup
Created: repository `labadmin/qa-bp` (with branches `feature/x`, `dev-one`, `labadmin-patch-1`, rules `main`, `Main`). Deleted the whole repository through Settings → Delete This Repository; `/labadmin/qa-bp` now returns 404. Nothing left over. `labadmin/api-lab` was not touched.
