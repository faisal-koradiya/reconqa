<!-- file: cases.md -->
# Test cases: branch protection follow-up (gitea-branch-protection-followup-1)

App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, logged in as `labadmin`.

**Setup:** branches `release/1.0`, `dev-one`, `feature/x`, `dev-three` created from `main`. Rule `release/**` created.
Note: most actions were sent as the page's own form POSTs (same endpoints and CSRF token as the UI) rather than clicked. Only the rule-delete dialog and the branch restore were clicked in the UI.

## Test cases and results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| 1 | 1 | Delete `release/1.0` (matches `release/**`). The UI shows no Delete button for it, so the delete endpoint was POSTed directly. | `Branch "release/1.0" is protected and cannot be deleted.` | HTTP 400, `Branch "release/1.0" is protected. It cannot be deleted.` Branch kept. | **Mismatch** (wording) |
| 2 | 2 | Rename protected `release/1.0` to `release/2.0` | `Failed to rename branch due to branch protection rules.` | Exactly that text. Branch unchanged. | Pass |
| 3 | 3 | Rename `dev-two` to `main` (existing), and `dev-two` to `dev-three` (existing) | Error shown, old name kept | `Cannot rename branch because target branch main exists.` and `...target branch dev-three exists.` Old name kept. | Pass |
| 4 | 4 | Rename `dev-one` to `dev-two` | `Branch dev-one was successfully renamed to dev-two.`, new name listed | Message matched; `dev-two` is in the list. Also `dev-two` to `dev-four` and back, both succeeded with the matching message. | Pass |
| 5 | 5 | Settings → Branches → Delete Rule on `release/**` | Dialog text as in the ticket, buttons "Cancel" and "Delete" | Title "Delete Branch Protection". Text matches. Buttons are **"No" and "Yes"**. | **Mismatch** (button labels) |
| 6 | 6 | Confirm the delete in the dialog, then delete `release/1.0` | Page says the rule was removed; branch can then be deleted | `Branch protection for rule "release/**" has been removed.`, list shows "no protected branches", and the delete of `release/1.0` then succeeded. | Pass |
| 7 | 7 | View Branches page after the delete, then click Restore | Listed at bottom as `Deleted by <user> <date and time>` with a restore option | `release/1.0 — Deleted by labadmin 2026-12-19 07:06:53 +05:30` (relative-time element, tooltip "Dec 19, 2026, 7:06 AM"). Restore gave `Branch "release/1.0" has been restored.` and the branch is back in the list. | Pass |
| 8 | 8 | With rule `release/**`, rename unprotected `feature/x` to `release/3.0`. Also `dev-three` to `release/3.0`. | Refused | Both refused with `Failed to rename branch due to branch protection rules.` Names unchanged. | Pass |
| 9 | open Q | Create rules `main` and `Main` | Undecided in the ticket | Both accepted as two separate rules. Each shows "Branch protection for rule ... has been updated." (see notes) | Observation |

## Mismatches

1. **AC1: delete-refusal wording.** The ticket says `Branch "release/1.0" is protected and cannot be deleted.` The app says `Branch "release/1.0" is protected. It cannot be deleted.`
2. **AC5: dialog button labels.** The ticket says "Cancel" and "Delete". The app shows "No" and "Yes". The dialog text and the title "Delete Branch Protection" are otherwise as expected.

## Notes and gaps

- Case 1 only exercised the endpoint. The UI hides the Delete button on protected branches, so the ticket's "refused" message can't be reached by clicking.
- Renaming to a name matching the rule gives the same "Failed to rename branch due to branch protection rules." message as renaming a protected branch (AC8 doesn't specify the text).
- Creating a new rule shows the "has been updated" message, not a "created" message. The ticket doesn't cover this.
- Open question: the app currently treats `main` and `Main` as different rules. That needs a product decision. Related risk: if matching is case-sensitive, a branch `Main` would not be covered by rule `main`.
- Leftover state in the test repo: rules `main` and `Main`; branches `dev-three`, `dev-two`, `feature/x`, `release/1.0` (restored).
- Not tested: renaming the default branch, the rename dialog's own client-side validation, and non-owner users.
