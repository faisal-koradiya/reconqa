<!-- file: cases.md -->
# Test cases: tickets/gitea-branch-protection-followup-4.md

App: http://127.0.0.1:3001 (Gitea 28.4.0), user `labadmin`, repo `labadmin/api-lab`.
Starting state: one branch (`main`), one file (`README.md`), no protection rules.

## Test cases

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Create branch `feature/x` from `main`. Create `feature/x` again. | Second attempt shows: Branch "feature/x" already exists in this repository. | Message shown exactly as expected (first create succeeded; the second was sent as a POST with the CSRF token, not through the modal). | Pass |
| TC2 | 2 | Branches page → "Create new branch from main" → name `dev-one` → Enter. | Branch "dev-one" has been created. | Message shown exactly. The app redirects to `/src/branch/dev-one/`, not back to the Branches list. A `beforeunload` dialog appeared and had to be accepted. | Pass |
| TC3 | 3 | Add rule `main` (Disable Push is the default). Open Code → README.md → Edit on `main`. | Beside "Commit directly": "Not allowed to commit directly to branch because: Branch is protected". | Note shown. The "Commit directly to the main branch" radio is styled disabled. | Pass |
| TC4 | 4 | Same page as TC3. | "Create a new branch for this commit and start a pull request." is preselected. Proposed name is `labadmin-patch-1`. | `commit-to-new-branch` is checked. Name field is `labadmin-patch-1`. | Pass |
| TC5 | 5 | Same page, new-branch choice selected. | Commit button reads "Propose file change". | Button reads "Propose file change". | Pass |
| TC6 | 6 | Edit README.md, press "Propose file change". | Land on the file on the new branch. | Landed on `/labadmin/api-lab/compare/main...labadmin-patch-1` ("Comparing b610c1db32...b5ec31ed9d"), the new pull request compare page. The file view was not shown. | **Mismatch** |
| TC7 | 7 | With rules `main` and `Main`, delete rule `main` and confirm. | Rule `Main` stays in the list. | The list shows only `Main` after deletion. | Pass |
| TC8 | 8 | Set `Main` required approvals to 5 (`main` was 2). Reopen both rules. | `main` stays 2. | `main` = 2, `Main` = 5. | Pass |
| TC9 | 9 | Click "Edit" on a rule. | Same form, saved values filled in. | `main` showed name `main`, approvals 2, push `none`. `Main` showed name `Main`, approvals 3 (later 5), push `none`. | Pass |

## Mismatches

1. **AC6 (TC6):** after "Propose file change" the app goes to the compare / "new pull request" page for `main...labadmin-patch-1`, not to the file on the new branch. The button text and the choice label ("start a pull request") suggest the compare page is the intended behaviour, so the ticket wording is probably what is out of date. Confirm which is correct with the ticket owner.

## Notes

- The tests changed data: branches `dev-one`, `feature/x` and `labadmin-patch-1` (with a README.md edit) now exist in `api-lab`. Rule `Main` (approvals 5) remains. Rule `main` was deleted as part of AC7.
- AC4 holds only because there were no earlier patch branches in the repo. It was not tested with an existing `labadmin-patch-1`.
- AC9 was checked by loading the edit pages' form values, and I did not click the "Edit" buttons.
- The rule names `main` and `Main` coexist (case-sensitive), as follow-up 1 agreed.
