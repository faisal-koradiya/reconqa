<!-- file: cases.md -->
# Test cases: Creating branches and proposing changes on protected branches

Ticket: tickets/gitea-branch-protection-followup-4.md
App: http://127.0.0.1:3001 (Gitea 28.4.0), repository `labadmin/api-lab` (owned by the logged-in user `labadmin`; only branch `main`, README.md contains `# api-lab`).
All texts below were copied from what the app displayed during exploration.

Notes on test data: the real branch `main` is never protected in these cases (it would change existing data). Rules and branches are named `qa-...`; `qa-dev-one` stands in for the ticket's `dev-one`, `qa-main`/`qa-Main` for `main`/`Main`.

## TC-01 Create a branch from the Branches page (AC 2)
Preconditions: no branch `qa-dev-one` exists in labadmin/api-lab.
Steps:
1. Open /labadmin/api-lab/branches.
2. On the `main` row press the button with tooltip `Create new branch from "main"`.
3. In the dialog "Create new branch" (text "Create branch from branch: main", field "Branch Name") type `qa-dev-one`; press Enter (or "Confirm").
Expected: Browser goes to /labadmin/api-lab/src/branch/qa-dev-one/ (the code page, not the Branches list). A message is shown: `Branch "qa-dev-one" has been created.`
Note: the browser raised a "beforeunload" dialog on submit; accept it.

## TC-02 Create a branch whose name already exists (AC 1)
Preconditions: create branch `qa-dev-one` (TC-01).
Steps:
1. Open /labadmin/api-lab/branches.
2. On the `main` row press `Create new branch from "main"`.
3. Type `qa-dev-one`, press Enter.
Expected: Browser lands on /labadmin/api-lab/src/branch/main with a red error message: `Branch "qa-dev-one" already exists in this repository.` No second branch is created.

## TC-03 Edit File on a branch protected with "Disable Push" (AC 3)
Preconditions: branch `qa-dev-one` exists; rule `qa-dev-one` exists (Settings → Branches → Add New Rule, Protected Branch Name Pattern `qa-dev-one`, leave defaults: "Disable Push" selected; save gives `Branch protection for rule "qa-dev-one" has been updated.`).
Steps: open /labadmin/api-lab/_edit/qa-dev-one/README.md; look at "Commit Changes".
Expected: Choice ` Commit directly to the qa-dev-one branch.` is present and is not selected. Below it: `Not allowed to commit directly to branch because:` followed by a bullet `Branch is protected`.

## TC-04 Default choice and proposed branch name (AC 4)
Preconditions: as TC-03 (and no branch named `labadmin-patch-*` exists).
Steps: open /labadmin/api-lab/_edit/qa-dev-one/README.md.
Expected: choice `Create a new branch for this commit and start a pull request.` is selected; the branch-name field contains `labadmin-patch-1`.

## TC-05 Commit button label (AC 5)
Preconditions: as TC-03.
Steps: open the edit page; leave the new-branch choice selected.
Expected: the primary button reads `Propose file change` (next to `Cancel`).

## TC-06 Result of pressing "Propose file change" (AC 6)
Preconditions: as TC-03.
Steps:
1. Open the edit page; change the file text (e.g. add a line `qa edit`).
2. Press `Propose file change`.
Expected (observed): URL /labadmin/api-lab/compare/qa-dev-one...labadmin-patch-1, page "Comparing changes" with "merge into: labadmin/api-lab:qa-dev-one", "pull from: labadmin/api-lab:labadmin-patch-1", a `New Pull Request` button and commit `Update README.md` with 1 addition. The user is NOT shown the file on the new branch.
Cleanup: delete branch `labadmin-patch-1` (see Cleanup).

## TC-07 Deleting rule `qa-main` keeps rule `qa-Main` (AC 7)
Preconditions: create rule `qa-main` and rule `qa-Main` (Settings → Branches → Add New Rule); both appear in the list (each save: `Branch protection for rule "<name>" has been updated.`).
Steps: on Settings → Branches press `Delete Rule` for `qa-main`; in the dialog "Delete Branch Protection" ("Disabling branch protection allows users with write permission to push to the branch. Continue?") press `Yes`.
Expected: message `Branch protection for rule "qa-main" has been removed.`; the list still contains `qa-Main`, not `qa-main`.

## TC-08 Changing approvals of `qa-Main` leaves `qa-main` unchanged (AC 8)
Preconditions: rule `qa-main` with "Required approvals:" 1 and rule `qa-Main` with 2.
Steps: open Edit for `qa-Main`, set "Required approvals:" to 3, press Enter / `Save Rule`; accept the beforeunload dialog. Open Edit for `qa-main`.
Expected: `qa-main` still shows 1; `qa-Main` shows 3.

## TC-09 Edit on a rule shows saved values (AC 9)
Preconditions: rule `qa-main` with "Required approvals:" 1.
Steps: Settings → Branches, press `Edit` next to `qa-main`.
Expected: URL ...settings/branches/edit?rule_name=qa-main, heading `Branch Protection Rules for Branch 'qa-main'`, Protected Branch Name Pattern = `qa-main`, Required approvals = 1, button `Save Rule`.

## Not checked
- AC 1 with the ticket's exact name `feature/x`, AC 2 with `dev-one`: not used, to keep to qa- names; only the format of the message was verified.
- AC 7/8 with the real rules `main`/`Main`: not used (protecting real `main` would alter existing data); verified with `qa-main`/`qa-Main`.
- AC 4 "when you have no earlier patch branches": the second case (earlier patch branches exist, expect a different suffix) was not tried.
- Pressing "New Pull Request" on the compare page and the resulting PR were not tried.
- Commit directly choice when the rule is not "Disable Push" was not tried.
- Validation of an empty branch name / invalid name was not tried.

## Disagreements between ticket and app
- AC 6: ticket says you land on the file on the new branch; the app opens the compare page (/compare/qa-dev-one...labadmin-patch-1, "Comparing changes") to start a pull request.
- AC 3 (wording/layout): ticket shows one line "Not allowed to commit directly to branch because: Branch is protected" "beside" the choice; the app shows it below the choice, with "Branch is protected" as a bullet on its own line. Text is otherwise the same. The choice label is `Commit directly to the qa-dev-one branch.` (names the branch).
- AC 2: ticket implies you stay on the Branches page; the app navigates to the code page of the new branch (/src/branch/<name>/) and shows the message there. The message text matches.
- AC 1: text matches (`Branch "<name>" already exists in this repository.`), but it is shown after redirecting to /src/branch/main, and was not verified with `feature/x` (that branch does not exist in the repo).
- AC 4, 5, 7, 8, 9: no disagreement found (AC 7/8 verified only with qa- rules; AC 9 also shows the heading and `Save Rule`).

## Cleanup
- Deleted: rules `qa-dev-one`, `qa-main` (via UI), `qa-Main` (via same delete request as the UI); branches `labadmin-patch-1` and `qa-dev-one`. Settings → Branches shows "There are no protected branches."
- Could not remove: Gitea keeps deleted branches in the Branches list as "Deleted by labadmin" (`labadmin-patch-1`, `qa-dev-one`) so they can be restored; there is no purge button.
- The commit "Update README.md" lived only on `labadmin-patch-1`; `main` is unchanged.
