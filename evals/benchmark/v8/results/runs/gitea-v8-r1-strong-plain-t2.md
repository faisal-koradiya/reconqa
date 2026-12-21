<!-- file: cases.md -->
# Manual test cases: Branches page and protection rules (gitea-branch-protection-followup-1)

App: http://127.0.0.1:3001 (Gitea 28.4.0), logged in as labadmin. Repository used: labadmin/api-lab (default branch `main`).
Pages: Branches = `/labadmin/api-lab/branches`; rules = `/labadmin/api-lab/settings/branches` (button "Add New Rule", form button "Save Rule").
All expected results below were observed in the app on 2026-12-18.

Setup helpers used by the preconditions:
- Create branch: on the Branches page use the create-branch button of `main`, or (as I did) POST `/labadmin/api-lab/branches/_new/branch/main` with `new_branch_name`.
- Create rule: Settings → Branches → "Add New Rule", type the pattern in the rule-name field, click "Save Rule". Success flash: `Branch protection for rule "<pattern>" has been updated.`
- The ticket's example names (`release/1.0`, `release/**`, `dev-one`) were replaced by `qa-` prefixed names so that I only touch my own data.

## TC-01 Delete a protected branch (AC 1)
Preconditions: branch `qa-release/1.0` exists; rule `qa-release/**` exists.
Steps:
1. Open the Branches page and look at the row of `qa-release/1.0`.
2. Send the delete request for it directly: POST `/labadmin/api-lab/branches/delete?name=qa-release%2f1.0` with the CSRF token (the UI offers no button, see step 1).
Expected:
1. The row has icons for create-branch/RSS/download/rename but NO delete (trash) button; other rows (e.g. `qa-feature/x`) do have one ("Delete Branch "qa-feature/x"").
2. HTTP 400, body `{"errorMessage":"Branch \"qa-release/1.0\" is protected. It cannot be deleted.","renderFormat":"html"}`. The branch is still listed.

## TC-02 Rename a protected branch (AC 2)
Preconditions: branch `qa-release/1.0`; rule `qa-release/**`.
Steps: Branches page → rename (pencil) button on `qa-release/1.0` → modal "Rename branch", text `Rename "qa-release/1.0" to:` → type `qa-other-name` → "Confirm".
Expected: red flash `Failed to rename branch due to branch protection rules.`; the list still shows `qa-release/1.0` and no `qa-other-name`.

## TC-03 Rename to a name already used (AC 3)
Preconditions: branches `qa-dev-one` and `qa-dev-two-taken`; no rules.
Steps: rename `qa-dev-one` to `qa-dev-two-taken` ("Confirm").
Expected: red flash `Cannot rename branch because target branch qa-dev-two-taken exists.`; list still has `qa-dev-one` and `qa-dev-two-taken`.

## TC-04 Rename an unprotected branch (AC 4)
Preconditions: branch `qa-dev-one`; no rule matching it; no branch `qa-dev-two`.
Steps: rename `qa-dev-one` to `qa-dev-two` ("Confirm").
Expected: green flash `Branch qa-dev-one was successfully renamed to qa-dev-two.`; list shows `qa-dev-two`, no longer `qa-dev-one`.

## TC-05 Delete-rule confirmation dialog (AC 5)
Preconditions: rule `qa-release/**` exists.
Steps: Settings → Branches → "Delete Rule" next to `qa-release/**`.
Expected: modal titled `Delete Branch Protection`, text `Disabling branch protection allows users with write permission to push to the branch. Continue?`, buttons `No` and `Yes`.
Steps (cont.): click `No`.
Expected: modal closes, rule `qa-release/**` is still listed.

## TC-06 Remove a rule, then delete the branch it protected (AC 6)
Preconditions: branch `qa-release/1.0`; rule `qa-release/**`.
Steps:
1. Settings → Branches → "Delete Rule" → `Yes`.
2. Open the Branches page, delete `qa-release/1.0` (trash icon → dialog "Delete Branch qa-release/1.0" / `Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?` → `Yes`).
Expected:
1. Flash `Branch protection for rule "qa-release/**" has been removed.`; page shows `There are no protected branches.`
2. Flash `Branch "qa-release/1.0" has been deleted.`; branch appears in the deleted section.

## TC-07 Deleted branch listing and restore (AC 7)
Preconditions: branch `qa-del-me`; no rules.
Steps:
1. Delete `qa-del-me` (trash icon → `Yes`).
2. Scroll to the bottom of the Branches page.
3. Click the restore button `Restore Branch "qa-del-me"`.
Expected:
1. Flash `Branch "qa-del-me" has been deleted.`; branch count drops from 6 to 5.
2. A row `qa-del-me` with `Deleted by labadmin` followed by a time element (tooltip `Dec 18, 2026, 10:26 PM`; raw text `2026-12-18 22:26:21 +05:30`), with RSS Feed and restore buttons.
3. Flash `Branch "qa-del-me" has been restored.`; `qa-del-me` is back in the normal list and no `Deleted by` text remains.

## TC-08 Rename to a name matched by a rule (AC 8)
Preconditions: branch `qa-feature/x`; rule `qa-release/**`; no branch `qa-release/3.0`.
Steps: rename `qa-feature/x` to `qa-release/3.0` ("Confirm").
Expected: red flash `Failed to rename branch due to branch protection rules.`; list still has `qa-feature/x`, no `qa-release/3.0`.

## TC-09 Rule names differing only by case (open question)
Preconditions: no rules.
Steps: add rule `qa-main` ("Save Rule"), then add rule `qa-Main` ("Save Rule").
Observed: both saved; each shows flash `Branch protection for rule "<name>" has been updated.` and the list shows two separate rules `qa-main` and `qa-Main`. (Current behaviour only; the ticket leaves the expected behaviour undecided.)

## Disagreements between ticket and app
| AC | Ticket says | App does |
|----|-------------|----------|
| 1 | Refused with: Branch "release/1.0" is protected and cannot be deleted. | Text is `Branch "qa-release/1.0" is protected. It cannot be deleted.` (different wording: "protected. It cannot be deleted."). Also the Branches page shows no delete button for a protected branch, so the refusal is only reachable by a direct request (HTTP 400). |
| 5 | Dialog offers buttons "Cancel" and "Delete" | Buttons are `No` and `Yes`. The question text matches. The dialog also has the title `Delete Branch Protection`. |
| 6 | "the page says it was removed" (no text given) | Exact text: `Branch protection for rule "qa-release/**" has been removed.` (not a conflict, only the wording to use). |
| 7 | "Deleted by <user> <date and time>" | Raw text is `Deleted by labadmin` plus a relative-time element; the exact date/time is in the tooltip. Restore button is an icon, with the message `Branch "qa-del-me" has been restored.` Largely consistent. |

AC 2, 3 (behaviour), 4 and 8 agree with the app (AC 8's refusal reuses the AC 2 message). AC 3 gives no message; the app's is in TC-03.

## Not checked
- Rule pattern exactly `release/**` and branch `release/1.0` / `dev-one` from the ticket: used `qa-` equivalents instead to avoid non-qa data.
- A visible screenshot of the "Deleted by" line (only DOM text read).
- Behaviour for non-owner users or users without write permission (only the labadmin account was available).
- Renaming to an empty name, to the same name, or renaming the default branch `main`.
- Delete-rule via keyboard / the dialog's close-by-Escape behaviour.
- Case sensitivity of rule matching against branch names (only rule creation was tried).

## Cleanup
- Rules `qa-release/**`, `qa-main`, `qa-Main`: deleted.
- Branches `qa-del-me`, `qa-dev-two`, `qa-dev-two-taken`, `qa-feature/x`, `qa-release/1.0`: deleted, BUT Gitea keeps each as a "Deleted by labadmin" entry at the bottom of the Branches page and offers no way to purge them. They remain listed there and could not be removed. (`qa-dev-one` and `qa-release/1.0`'s original names no longer exist as live branches.)
