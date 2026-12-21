<!-- file: cases.md -->
# Manual test cases: branch protection – renaming, deleting, restoring

Ticket: tickets/gitea-branch-protection-followup-1.md
App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, logged in as `labadmin`.
Branches page: `/labadmin/api-lab/branches`. Rules page: Settings → Branches (`/labadmin/api-lab/settings/branches`).
All texts below were copied from what the app showed. Results are from the run on 2026-12-19.

Common setup used in the cases: the repo has the branch `main`. A test branch is made with the "Create new branch from "main"" button on the Branches page. A rule is made with Settings → Branches → "Add New Rule", typing the pattern in "Rule Name" and saving. After saving, the app showed: Branch protection for rule "<pattern>" has been updated.

## TC-01 Delete a protected branch (AC1)
Preconditions: create branch `qa-release/1.0`; create rule `qa-release/**`.
Steps:
1. Open the Branches page and look at the row of `qa-release/1.0`.
2. Try to delete the branch. (The UI has no delete button, so send the delete request directly: POST `/labadmin/api-lab/branches/delete?name=qa-release/1.0` with the page's CSRF token.)
Expected:
- The row only has "Copy branch name", "Create new branch from "qa-release/1.0"" and "Rename Branch "qa-release/1.0"". There is no "Delete Branch ..." button.
- The direct request is refused with HTTP 400 and message: Branch "qa-release/1.0" is protected. It cannot be deleted.
- The branch is still listed.
Observed: as expected. Does not match the ticket (see Disagreements, AC1).

## TC-02 Rename a protected branch (AC2)
Preconditions: create branch `qa-release/1.0`; create rule `qa-release/**`.
Steps:
1. On the Branches page click "Rename Branch "qa-release/1.0"".
2. The dialog "Rename branch" shows: Rename "qa-release/1.0" to:. Type `qa-moved`, click "Confirm".
Expected: flash message: Failed to rename branch due to branch protection rules. The branch keeps the name `qa-release/1.0`.
Observed: as expected.

## TC-03 Rename to a name already used (AC3)
Preconditions: create branches `qa-dev-one` and `qa-dev-two-taken`. No rules needed.
Steps:
1. Click "Rename Branch "qa-dev-one"", type `qa-dev-two-taken`, click "Confirm".
Expected: flash message: Cannot rename branch because target branch qa-dev-two-taken exists. The list still shows `qa-dev-one` and `qa-dev-two-taken`.
Observed: as expected.

## TC-04 Rename an unprotected branch (AC4)
Preconditions: create branch `qa-dev-one`. No rules.
Steps:
1. Click "Rename Branch "qa-dev-one"", type `qa-dev-renamed`, click "Confirm".
Expected: flash message: Branch qa-dev-one was successfully renamed to qa-dev-renamed. The list shows `qa-dev-renamed` and no longer `qa-dev-one`.
Observed: as expected (the ticket's `dev-one`/`dev-two` were replaced by qa- names).

## TC-05 Delete-rule confirmation dialog (AC5)
Preconditions: create rule `qa-release/**`.
Steps:
1. Open Settings → Branches. The rule is listed with "Edit" and "Delete Rule".
2. Click "Delete Rule".
Expected: a dialog titled "Delete Branch Protection" with the text: Disabling branch protection allows users with write permission to push to the branch. Continue? and two buttons: "No" and "Yes".
Observed: as expected. The buttons are not "Cancel" and "Delete" (see Disagreements, AC5).

## TC-06 After removing a rule, the branch can be deleted (AC6)
Preconditions: create branch `qa-release/1.0`; create rule `qa-release/**`.
Steps:
1. Settings → Branches → "Delete Rule" → click "Yes".
2. Open the Branches page and click "Delete Branch "qa-release/1.0"". A dialog "Delete Branch qa-release/1.0" asks: Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue? Click "Yes".
Expected:
- After step 1: Branch protection for rule "qa-release/**" has been removed. and the page shows: There are no protected branches.
- After step 2: Branch "qa-release/1.0" has been deleted.
Observed: as expected.

## TC-07 Deleted branch listing and restore (AC7)
Preconditions: create branch `qa-dev-two-taken`. No rules.
Steps:
1. Delete it with "Delete Branch "qa-dev-two-taken"" → "Yes".
2. Scroll to the bottom of the Branches page.
3. Click "Restore Branch "qa-dev-two-taken"".
Expected:
- Step 1: Branch "qa-dev-two-taken" has been deleted.
- Step 2: the branch is listed with: Deleted by labadmin <time>. The time is a relative time (for example the underlying value was 2026-12-19 06:50:41 +05:30, tooltip "Dec 19, 2026, 6:50 AM").
- Step 3: Branch "qa-dev-two-taken" has been restored. and the branch is back in the active list.
Observed: as expected. Note the user is shown as `labadmin` and the date is a relative-time element (not a fixed "date and time" string).

## TC-08 Rename into a name matched by a rule (AC8)
Preconditions: create branch `qa-feature/x`; create rule `qa-release/**`.
Steps:
1. Click "Rename Branch "qa-feature/x"", type `qa-release/3.0`, click "Confirm".
Expected: flash message: Failed to rename branch due to branch protection rules. The branch keeps the name `qa-feature/x`; `qa-release/3.0` does not exist.
Observed: as expected.

## Disagreements between the ticket and the app
| AC | Ticket says | App does |
|----|-------------|----------|
| 1 | Deleting a protected branch is refused with: Branch "release/1.0" is protected and cannot be deleted. | Message is: Branch "qa-release/1.0" is protected. It cannot be deleted. (different wording: a full stop and "It" instead of "and"). Also, the UI offers no "Delete Branch" button for a protected branch, so the refusal could only be triggered by a direct request, and it shows as an HTTP 400 JSON error, not a page message. |
| 5 | Dialog offers buttons "Cancel" and "Delete". | Buttons are "No" and "Yes". The dialog title is "Delete Branch Protection". The question text matches. |
| 7 | Listed as "Deleted by <user> <date and time>". | Shown as "Deleted by labadmin" followed by a relative time (tooltip with exact time, e.g. "Dec 19, 2026, 6:50 AM"). Listed in the same list, after the active branches. |
| 2, 3, 4, 6, 8 | – | Agree with the app (AC4 and AC6 messages are exact; AC6's "page says it was removed" is: Branch protection for rule "qa-release/**" has been removed.). AC3 ticket gives no text; app text is in TC-03. |

## Not checked
- Open question (rules differing only in capitals, "main" vs "Main"): not tested; the ticket leaves it undecided, so there is no expected result.
- Cancelling the delete-rule dialog ("No"): not clicked, so I did not see what it does.
- Deleting a protected branch through the normal UI: impossible, there is no button. Only the direct request was tried.
- Rename dialog validation for empty or invalid names (e.g. spaces): not tried.
- Restoring a branch whose name now matches a rule, or restoring when the name was taken: not tried.
- Non-owner users: only the owner account was available.

## Test data cleanup
- Created and removed: rule `qa-release/**`; branches `qa-dev-one` (renamed `qa-dev-renamed`), `qa-dev-two-taken`, `qa-release/1.0`, `qa-feature/x` were all deleted.
- Could not remove: the Branches page still lists these as "Deleted by labadmin" with only a "Restore Branch" button, and the UI offers no way to purge them: `qa-dev-renamed`, `qa-dev-two-taken`, `qa-feature/x`, `qa-release/1.0`. They are harmless records and belong to the qa- test data.
