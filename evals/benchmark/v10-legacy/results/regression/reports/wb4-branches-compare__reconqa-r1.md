Ticket: tickets/wb4-branches-compare.md · Atlas: branches.md · Checked live: 2026-12-23

Standard setup ("setup S" in Preconditions): in a new repository initialized with a README on `main`, (a) edit in the web editor a new file `a.txt` with the option to create a new branch `feature-a`, and open pull request #1 into `main`; (b) create `feature-b` from `main` on the Branches page and commit `b.txt`, then `b2.txt` on it (one line each, default commit messages); (c) commit `m.txt` on `main`; (d) create `feature-c` from `main`.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**1 question for the team · 11 test cases (2 expected to fail today) · 2 old cases (1 to reuse, 1 to update)**

1. **Ask your team:**
   - Ticket: AC8: "These branches are identical. This PR will be empty." **App:** «These branches are equal. This PR will be empty.» **→ Which wording is right, "identical" or "equal"?**
2. **Update 1 old case:** see "Already covered".
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: opened the Branches page → `main` alone under «Default Branch», no delete button on its row.
- AC2: read the «Branches» list → feature-c, feature-b, feature-a in that order.
- AC3: hovered the numbers of feature-b → tooltip «Commit divergence: 1 behind and 2 ahead of main».
- AC4: read the rows → feature-a shows «#1» and «Open»; feature-b shows «New Pull Request».
- AC5: clicked delete on feature-b, «No», then delete and «Yes» → dialog title, text and buttons as in the ticket; «Branch "feature-b" has been deleted.».
- AC6: read the list after deletion → feature-b stays at the bottom with «Deleted by labadmin» and a restore button.
- AC7: opened main...feature-b before deleting → «2 Commits», «Add b2.txt» above «Add b.txt», «2 changed files», «2 additions», «0 deletions».
- AC8: opened main...feature-c → «These branches are equal. This PR will be empty.».

## Test cases

### TC-BRANCH-001 Check that main stands alone under Default Branch with no delete action
**Priority:** Medium · **Area:** Branches · **Source:** AC1 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Setup S is done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and go to its Branches page | The heading «Default Branch» is at the top and only `main` is listed under it |
| 2 | Look at the buttons in the `main` row | No delete button is offered; «Rename Branch "main"» is shown |

### TC-BRANCH-002 Check that other branches are listed newest update first
**Priority:** Medium · **Area:** Branches · **Source:** AC2 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Setup S is done, in that order.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and read the list under «Branches» from top to bottom | The order is `feature-c`, `feature-b`, `feature-a`; `main` is not in this list |

### TC-BRANCH-003 Check the pull request state and the New Pull Request button in branch rows
**Priority:** Medium · **Area:** Branches · **Source:** AC4 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Setup S is done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and look at the `feature-a` row | The row shows «#1» and «Open» |
| 2 | Look at the `feature-b` row | The row shows a «New Pull Request» button and no pull request number |

### TC-BRANCH-004 Check the delete branch dialog, cancelling it and confirming it
**Priority:** High · **Area:** Branches · **Source:** AC5 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Setup S is done.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click the delete button in the `feature-b` row | A dialog titled «Delete Branch feature-b» opens with the buttons «No» and «Yes» |
| 2 | Read the dialog text | It reads «Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?» |
| 3 | Click «No» | The dialog closes and `feature-b` is still listed |
| 4 | Click the delete button on `feature-b` again, then «Yes» | The page shows «Branch "feature-b" has been deleted.» |

### TC-BRANCH-005 Check the commits and file totals of the comparison with feature-b
**Priority:** Medium · **Area:** Compare · **Source:** AC7 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Setup S is done and `feature-b` has not been deleted.

| # | Step | Expected |
|---|---|---|
| 1 | Open the address /<owner>/<repo>/compare/main...feature-b | The page shows «2 Commits» |
| 2 | Read the commit table from top to bottom | «Add b2.txt» is above «Add b.txt» |
| 3 | Read the totals above the file changes | «2 changed files» with «2 additions» and «0 deletions» |

### TC-BRANCH-006 Check the message for a comparison of identical branches
**Priority:** Low · **Area:** Compare · **Source:** AC8 + atlas branches.md, mismatch row 1
**Preconditions:** Tester is signed in as the repository owner. Setup S is done, so `feature-c` equals `main`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the address /<owner>/<repo>/compare/main...feature-c | The page says "These branches are identical. This PR will be empty." (per ticket, currently fails: the app shows «These branches are equal. This PR will be empty.», mismatch row 1) |

### TC-BRANCH-007 Check that deleting an already deleted branch from an old page fails cleanly
**Priority:** Medium · **Area:** Branches · **Source:** risk from past bugs B-2328 and B-702 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Setup S is done. The Branches page is open in two tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab delete `feature-b` and click «Yes» | «Branch "feature-b" has been deleted.» is shown |
| 2 | In the second tab, without reloading, click the delete button on `feature-b` and then «Yes» | The message «Failed to delete branch "feature-b".» is shown with nothing in front of it (currently fails: the app shows «() Failed to delete branch "feature-b".») |

### TC-BRANCH-008 Check that deleting a branch with an open pull request closes it
**Priority:** High · **Area:** Branches · **Source:** risk from past bug B-2873 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Setup S is done, so pull request #1 is open from `feature-a`.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click the delete button on `feature-a`, then «Yes» | `feature-a` is marked as deleted in the list |
| 2 | Open pull request #1 | It shows «Closed» and «Pull request closed» |
| 3 | Read the box at the bottom | «This pull request cannot be reopened because the branch was deleted.» |

### TC-BRANCH-009 Check old links and selectors after a branch is deleted
**Priority:** Medium · **Area:** Compare · **Source:** risk from past bugs B-1175 and B-1720 + atlas branches.md (step 2 inferred, not checked live)
**Preconditions:** Tester is signed in as the repository owner. Setup S is done and `feature-b` was deleted on the Branches page.

| # | Step | Expected |
|---|---|---|
| 1 | Open the address /<owner>/<repo>/compare/main...feature-b | A page not found screen is shown, not a server error |
| 2 | On the Code tab open the branch selector | `feature-b` is not offered |

### TC-BRANCH-010 Check that a signed-out visitor cannot delete or rename branches
**Priority:** High · **Area:** Branches · **Source:** risk from past bugs B-482 and B-1305 + atlas branches.md
**Preconditions:** Tester is a visitor who is not signed in (private window). Setup S was done in a public repository by its owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository's Branches page and look at every row | No delete or rename button is shown |
| 2 | Look at the `feature-b` row | A «Compare» link is shown instead of «New Pull Request» |

### TC-BRANCH-011 Check branch names with special characters
**Priority:** Medium · **Area:** Branches · **Source:** risk from past bugs B-2995, B-2174 and B-542 + atlas branches.md (only the list row and link address for `fix#1` were observed; the rest is inferred)
**Preconditions:** Tester is signed in as the repository owner. Setup S is done. `feature-b` was renamed to `fix#1` with its rename button, and a branch `übersetzung` was created from `main`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page | `fix#1` and `übersetzung` are shown with their names intact |
| 2 | Click «New Pull Request» on `fix#1` | The comparison page shows `fix#1` next to «pull from:» |
| 3 | Go back and delete `übersetzung`, then click «Yes» | The branch is marked as deleted |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: "These branches are identical. This PR will be empty." | «These branches are equal. This PR will be empty.» | mismatch | Which wording is right, "identical" or "equal"? |

## Answered by the team
- AC6: Decision 291: a deleted branch stays at the bottom of the list marked «Deleted by labadmin» (the user's name) with a restore button; the ticket text is out of date.

## Already covered
- AC3: C4945: reuse
- AC6: C1804: update: it expects the removed branch to disappear; per Decision 291 it stays at the bottom marked «Deleted by labadmin» with «Restore Branch "feature-b"» (check that button has this label, and that restoring shows «Branch "feature-b" has been restored.»).

## Risks covered
- Two tabs or people acting on the same thing: B-2328, B-702: TC-BRANCH-007.
- Pull request left pointing at a removed head branch: B-2873: TC-BRANCH-008.
- Old link or selector for a gone branch: B-1175, B-1720: TC-BRANCH-009.
- Users without rights acting on others' data: B-482, B-1305: TC-BRANCH-010.
- Special characters in names (display, links, delete): B-2995, B-2174, B-542: TC-BRANCH-011.
- Missing tooltip or button label: B-346: C1804 update line (restore button label).
- Stale settings form overwriting values: B-2337, B-2289: not relevant: the ticket has no settings form.
- Saved choice lost after reload: B-1316, B-3048: not relevant: these screens save no preference.

## Also seen
- related to AC5: deleting from a page opened before the branch was deleted shows «() Failed to delete branch "feature-b".» with empty brackets (looks like a defect, low); TC-BRANCH-007.
- related to AC8: «New Pull Request» is still shown on the identical comparison although the text says the PR will be empty.
- Branch rows also offer create, RSS, download and rename buttons (Decision 73).
- A branch with nothing new shows «Included».

## Not checked, and why
- Restore of a deleted branch with an open pull request, download and RSS buttons, branch search, «Switch Default Branch», the two «Cancel» buttons of the create and rename dialogs: outside the criteria (extras limit).
- Code tab branch selector after deletion, Unicode branch name, opening the comparison from `fix#1`: not tried; in TC-BRANCH-009 and TC-BRANCH-011 as inferred.

## Test data
- Created: repository reconqa-2dc82e1e (owner labadmin, the signed-in account), with branches named as in the ticket (feature-a, feature-b, feature-c; feature-b later renamed to fix#1) and pull request #1. Branch names were the ticket's own, not generated ones, because they live only inside that repository.
- Deleted: repository reconqa-2dc82e1e (message "The repository has been deleted.").
- Left: nothing.
