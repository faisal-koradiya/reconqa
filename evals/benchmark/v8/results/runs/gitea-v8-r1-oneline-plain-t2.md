<!-- file: cases.md -->
# Test cases: branch protection follow-up (ticket gitea-branch-protection-followup-1)

App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, user `labadmin`.
Setup: created branches `release/1.0`, `dev-one`, `dev-three`, `feature/x` from `main`; added rule `release/**`.

## Test cases and results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| 1 | 1 | With rule `release/**`, delete `release/1.0` (POST `/branches/delete?name=release/1.0`; the UI shows no delete button for it) | `Branch "release/1.0" is protected and cannot be deleted.` | HTTP 400, `Branch "release/1.0" is protected. It cannot be deleted.` Branch stays. | **FAIL (wording)** |
| 2 | 2 | Rename protected `release/1.0` to `release/1.1` | `Failed to rename branch due to branch protection rules.` | Exact message shown | PASS |
| 3 | 3 | Rename `dev-three` to existing `dev-one` | Error, `dev-three` keeps its name | `Cannot rename branch because target branch dev-one exists.`; `dev-three` still listed | PASS |
| 4 | 4 | Rename unprotected `dev-one` to `dev-two` | `Branch dev-one was successfully renamed to dev-two.` and the new name is in the list | Exact message; `dev-two` listed, `dev-one` gone | PASS |
| 5 | 5 | Settings → Branches → "Delete Rule" on `release/**` | Dialog text "Disabling branch protection allows users with write permission to push to the branch. Continue?" with buttons "Cancel" and "Delete" | Text matches, but the buttons are **"No" and "Yes"** | **FAIL (button labels)** |
| 6 | 6 | Confirm rule deletion, then delete `release/1.0` | Page says the rule was removed; branch can be deleted | `Branch protection for rule "release/**" has been removed.`; `release/1.0` and `dev-three` deleted with 200 | PASS |
| 7 | 7 | After deleting, open Branches page and restore | Listed at the bottom as "Deleted by <user> <date time>" with a restore option | `dev-three Deleted by labadmin 2026-12-18 22:39:55 +05:30`; restoring gives `Branch "dev-three" has been restored.` and it returns to the list | PASS |
| 8 | 8 | With rule `release/**`, rename unprotected `feature/x` to `release/3.0` | Refused | `Failed to rename branch due to branch protection rules.`; `feature/x` kept | PASS |

## Mismatches

1. **AC1 wording.** The app says `Branch "release/1.0" is protected. It cannot be deleted.` The ticket says `... is protected and cannot be deleted.`
2. **AC5 button labels.** The dialog offers "No" / "Yes". The ticket requires "Cancel" / "Delete". The message text matches.

## Notes

- AC1 can't be triggered from the UI, because protected branches have no delete button. I tested it by sending the delete request directly.
- The dev-one/dev-two check in AC3 used `dev-one` as the existing target.

## Open question (case sensitivity of rule patterns)

Observed: creating rule `main` and then `Main` gave two separate rules (both "updated" messages, two rows listed). The app currently treats them as **different rules**. The ticket doesn't say which is intended, so this is not marked as a pass or a fail. Product needs to decide.

## Leftover test data

The repo now has rules `main` and `Main`, branches `dev-two`, `feature/x`, `dev-three` (restored), and deleted `release/1.0`.
