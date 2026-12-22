# WB4: Branch list and comparing branches

Ticket: `tickets/wb4-branches-compare.md`. Checked on 2026-12-22 against http://127.0.0.1:3001 (Gitea 28.4.0) as `labadmin`, the owner of `wb-branches`.

## Result by acceptance criterion

| AC | Result | Cases |
|----|--------|-------|
| 1 Default branch on its own, no delete | Matches | TC-01 |
| 2 Other branches, newest first | Matches | TC-02 |
| 3 Divergence tooltip | Matches | TC-03 |
| 4 PR number and state, or "New Pull Request" | Matches | TC-04, TC-05 |
| 5 Delete dialog and message | Matches | TC-06, TC-07 |
| 6 Deleted branch disappears from the list | **Differs, the ticket is outdated** | TC-08 |
| 7 Compare `main...feature-b` | Matches | TC-10 |
| 8 Compare `main...feature-c` | **Differs, wording** | TC-11 |

## Mismatches

### M1. AC6: a deleted branch stays in the list (fix the ticket)
- **Ticket:** `feature-b` disappears from the branch list straight away.
- **App:** `feature-b` stays at the bottom of the list, marked "Deleted by labadmin", with a "Restore Branch" button. It is still there after a reload. The branch count drops from 4 to 3.
- **Decision 291** (Branch list) asks for exactly what the app does. This is not a bug.
- **Suggested AC6:** "After deletion, `feature-b` is shown at the bottom of the branch list, marked 'Deleted by <user>', with a restore button."

### M2. AC8: different wording on an empty comparison (needs a product answer)
- **Ticket:** "These branches are identical. This PR will be empty."
- **App:** "These branches are equal. This PR will be empty."
- I found no decision in `history/decisions.md` covering this text. Either the app or the ticket needs to change. TC-11 keeps the ticket's wording and fails until then.

### Question for the ticket owner (AC5)
The dialog text matches the ticket and says the deletion "CANNOT be undone in most cases". The page then offers "Restore Branch", and restoring `feature-b` worked. Should the warning still say this?

## Test cases

**Shared setup** (role: repository owner). Prepare in the web UI, in this order:
- Create `wb-branches`, initialized with a README on `main`.
- Create branch `feature-a` with one commit (`a.txt`) and open pull request #1 into `main`.
- Create `feature-b` from `main` on the Branches page, then commit `b.txt` and `b2.txt` to it.
- Commit `m.txt` to `main`.
- Create `feature-c` from `main`.

Run TC-01 to TC-05 and TC-10 to TC-11 before TC-06 to TC-09. Then run TC-12 and TC-13.

| ID | Title | Preconditions | Steps | Expected | Priority | Ref | Result |
|----|-------|---------------|-------|----------|----------|-----|--------|
| TC-01 | Check that the default branch is listed on its own without a delete action | Repository owner, shared setup | 1. Open the Branches page. | `main` is alone under "Default Branch" at the top. Its row has no "Delete Branch" action. | Medium | AC1 | Pass |
| TC-02 | Check the order of the other branches | Repository owner, shared setup | 1. Open the Branches page. 2. Read the list under "Branches". | The order is `feature-c`, `feature-b`, `feature-a`. | Low | AC2 | Pass |
| TC-03 | Check the behind and ahead tooltip of feature-b | Repository owner, shared setup | 1. Open the Branches page. 2. Hover the numbers in the `feature-b` row. | "Commit divergence: 1 behind and 2 ahead of main" is shown. | Medium | AC3, C4945 | Pass |
| TC-04 | Check the pull request number and state in the branch row | Repository owner, shared setup | 1. Open the Branches page. 2. Read the `feature-a` row. | "#1" and "Open" are shown. No "New Pull Request" button is shown. | Medium | AC4 | Pass |
| TC-05 | Check the New Pull Request button of a branch without a pull request | Repository owner, shared setup | 1. Open the Branches page. 2. Click "New Pull Request" in the `feature-b` row. | The new pull request form for `main...feature-b` opens. | Medium | AC4 | Pass |
| TC-06 | Check that "No" keeps the branch | Repository owner, shared setup | 1. Open the Branches page. 2. Click "Delete Branch" on `feature-b`. 3. Click "No". | The dialog closes. `feature-b` is still listed with its delete action. | High | AC5 | Pass |
| TC-07 | Check the delete dialog and the success message | Repository owner, shared setup | 1. Open the Branches page. 2. Click "Delete Branch" on `feature-b`. 3. Read the dialog. 4. Click "Yes". | The title is "Delete Branch feature-b". The text is "Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?" The buttons are "No" and "Yes". After "Yes", 'Branch "feature-b" has been deleted.' is shown. | High | AC5 | Pass |
| TC-08 | Check how a deleted branch is listed | Repository owner, `feature-b` deleted (TC-07) | 1. Reload the Branches page. 2. Read the bottom of the list. | `feature-b` is at the bottom, marked "Deleted by labadmin", with a "Restore Branch" button and no delete action. | Medium | AC6, Decision 291 | Pass (differs from AC6, see M1) |
| TC-09 | Check the old compare link of a deleted branch | Repository owner, `feature-b` deleted (TC-07) | 1. Open `/labadmin/wb-branches/compare/main...feature-b`. | A "404 Not Found" page is shown, not a server error. | Low | B-1175 | Pass |
| TC-10 | Check the comparison of main and feature-b | Repository owner, shared setup, `feature-b` not deleted | 1. Open `/labadmin/wb-branches/compare/main...feature-b`. | "2 Commits" is shown. "Add b2.txt" is above "Add b.txt". The summary is "2 changed files with 2 additions and 0 deletions". | Medium | AC7 | Pass |
| TC-11 | Check the comparison of two branches with no difference | Repository owner, shared setup | 1. Open `/labadmin/wb-branches/compare/main...feature-c`. | "These branches are identical. This PR will be empty." is shown. | Low | AC8 | **Fail** (M2) |
| TC-12 | Check that a deleted branch can be restored | Repository owner, `feature-b` deleted (TC-07) | 1. Open the Branches page. 2. Click "Restore Branch" on `feature-b`. | `feature-b` is listed again with 1 behind, 2 ahead and "New Pull Request". | High | Decision 291 | Pass |
| TC-13 | Check the New Pull Request button for a branch name with "#" | Repository owner, shared setup | 1. Create branch `fix#12` from `main`. 2. Commit a file to it. 3. Open the Branches page. 4. Click "New Pull Request" on `fix#12`. | The comparison page shows "pull from: labadmin/wb-branches:fix#12" and one commit. | Medium | B-2995 | Pass |

## Notes
- **B-2995** is still marked Open in `history/bugs.csv`, but the case it describes worked here (TC-13). It may be ready to close.
- **AC2 order:** `feature-c` has no commits of its own, so its "Updated" time is that of `main`'s latest commit. This setup does not show whether the list sorts by commit time or by branch creation time.
- **Also seen, not in the ticket:** `feature-c` has an "Included" label. The "Default Branch" heading has a switch icon (Decision 73; existing case C3384, not run).
- **Not tested:** other roles (reader, guest), a long branch list with paging or search, and narrow screens.
- **Data left on the server:** `wb-branches` still has `feature-b` (restored) and the extra branch `fix#12`. Delete the repository before rerunning the shared setup.
