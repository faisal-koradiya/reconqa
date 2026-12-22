# Branch list and comparing branches: test cases

Ticket: tickets/wb4-branches-compare.md · Atlas: branches.md · Checked live: 2026-12-22

Notes: the branch names feature-a, feature-b and feature-c come from the ticket; the live check used generated test names, and any branch names work.

**Standard setup** (used where a case says so): the tester creates a new repository with a README on `main`; creates feature-a with one commit through the web editor (option «Create a new branch for this commit and start a pull request.») and opens pull request #1 into `main`; creates feature-b from `main` on the Branches page and commits two new files to it (first b.txt, then b2.txt, one line each); commits one more file to `main`; then creates feature-c from `main`.

## Checked in the app
- AC1: opened the Branches page → `main` alone under «Default Branch», with no delete action.
- AC2: same page → rows under «Branches» in the order feature-c, feature-b, feature-a.
- AC3: hovered the numbers of feature-b → tooltip «Commit divergence: 1 behind and 2 ahead of main».
- AC4: same page → feature-a row shows «#1» and «Open»; feature-b row shows «New Pull Request».
- AC5: deleted feature-b, first with «No», then with «Yes» → dialog title, text and buttons as in the ticket; after «Yes» the message «Branch "<branch>" has been deleted.» with the branch name.
- AC6: looked at the list after deleting → feature-b moved to the bottom, marked «Deleted by <user>», with a restore button.
- AC7: opened `main...feature-b` → «2 Commits», second commit listed first, «2 changed files with 2 additions and 0 deletions».
- AC8: opened `main...feature-c` → «These branches are equal. This PR will be empty.»

## Cases

### TC-BRANCH-001 Check the default branch is shown on its own without a delete action
**Priority:** Medium · **Area:** Branches · **Source:** wb4 AC1 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click the «Branches» counter. | The heading «Default Branch» is at the top, with `main` as the only branch under it. |
| 2 | Look at the action buttons in the `main` row. | There is no delete (bin) button in the row. |

### TC-BRANCH-002 Check other branches are listed with the most recently updated first
**Priority:** Medium · **Area:** Branches · **Source:** wb4 AC2 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page of the repository. | Under «Branches» the rows are, top to bottom: feature-c, feature-b, feature-a. |

### TC-BRANCH-003 Check the pull request state or the new pull request button in branch rows
**Priority:** Medium · **Area:** Branches · **Source:** wb4 AC4 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and look at the feature-a row. | The row shows «#1» and «Open». |
| 2 | Look at the feature-b row. | The row shows a «New Pull Request» button and no pull request number. |
| 3 | Click «New Pull Request» in the feature-b row. | The comparison page of `main...feature-b` opens. |

### TC-BRANCH-004 Check the delete dialog, cancelling it and deleting a branch
**Priority:** High · **Area:** Branches · **Source:** wb4 AC5 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click the bin button in the feature-b row. | A dialog titled «Delete Branch» followed by the branch name opens, with the buttons «No» and «Yes». |
| 2 | Read the dialog text. | It reads «Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?» |
| 3 | Click «No». | The dialog closes and feature-b is still listed with its commit and numbers. |
| 4 | Click the bin button again, then «Yes». | The message 'Branch "feature-b" has been deleted.' is shown, with the name of the branch used. The «Branches» counter is one lower. |

### TC-BRANCH-005 Check the comparison page of a branch with two commits
**Priority:** Medium · **Area:** Compare · **Source:** wb4 AC7 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<owner>/<repo>/compare/main...feature-b`. | The page shows «2 Commits». |
| 2 | Read the commit table from top to bottom. | The commit that added b2.txt is above the commit that added b.txt. |
| 3 | Read the summary above the changed files. | It reads «2 changed files with 2 additions and 0 deletions». |

### TC-BRANCH-006 Check the comparison of a branch that equals main
**Priority:** Low · **Area:** Compare · **Source:** wb4 AC8 + atlas branches.md, mismatch row 1
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<owner>/<repo>/compare/main...feature-c`. | The page says "These branches are identical. This PR will be empty." (per ticket, currently fails: the app shows «These branches are equal. This PR will be empty.», mismatch row 1) |

### TC-BRANCH-007 Check a branch name with special characters in the list and comparison
**Priority:** Medium · **Area:** Branches · **Source:** past bugs B-2995, B-2174 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page create a branch from feature-b named `fix#ü` (button in the feature-b row). | The new branch's code view opens. |
| 2 | Open the Branches page. | The row shows the name `fix#ü` unchanged. |
| 3 | Click «New Pull Request» in that row. | The comparison page opens with `fix#ü` after «pull from:» and shows «2 Commits». |

### TC-BRANCH-008 Check old links after a branch is deleted
**Priority:** Medium · **Area:** Branches · **Source:** past bugs B-1175, B-2873 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Delete feature-b on the Branches page and confirm with «Yes». | The deletion message is shown. |
| 2 | Open `/<owner>/<repo>/compare/main...feature-b`. | A «404 Not Found» page is shown, not a server error. |
| 3 | On the Branches page delete feature-a and confirm with «Yes». | The deletion message is shown. |
| 4 | Open pull request #1. | It shows «Closed» and «This pull request cannot be reopened because the branch was deleted.» |

### TC-BRANCH-009 Check deleting an already deleted branch from an older tab
**Priority:** Medium · **Area:** Branches · **Source:** past bugs B-2328, B-702 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup. The Branches page is open in two tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab delete feature-b and confirm with «Yes». | The deletion message is shown. |
| 2 | In the second tab, without reloading, click the bin button for feature-b and then «Yes». | The message 'Failed to delete branch "feature-b".' is shown, with the name of the branch used. |
| 3 | Reload the page. | feature-b is listed once, at the bottom, marked «Deleted by» followed by your user name. |

### TC-BRANCH-010 Check a signed-out visitor cannot delete or restore branches
**Priority:** High · **Area:** Branches · **Source:** past bugs B-482, B-1305 + atlas branches.md
**Preconditions:** Tester is a signed-out visitor in a second browser. The repository owner has made a public repository with the standard setup and then deleted feature-b.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<owner>/<repo>/branches`. | The branches are listed and the top bar shows «Sign In». |
| 2 | Look at the actions in every row, including the deleted branch. | No row has a delete, rename or restore button. |

### TC-BRANCH-011 Check restoring a deleted branch
**Priority:** Medium · **Area:** Branches · **Source:** past bug B-346, decision 291 + atlas branches.md
**Preconditions:** Tester is signed in as the repository owner. Standard setup, then feature-b deleted on the Branches page.

| # | Step | Expected |
|---|---|---|
| 1 | With a screen reader or the browser's accessibility inspector, read the label of the restore button in the deleted feature-b row. | The label reads «Restore Branch» followed by the branch name. |
| 2 | Click that button. | The message 'Branch "feature-b" has been restored.' is shown, with the name of the branch used. |
| 3 | Hover the numbers in the feature-b row. | The tooltip reads «Commit divergence: 1 behind and 2 ahead of main». |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: "These branches are identical. This PR will be empty." | «These branches are equal. This PR will be empty.» | mismatch | Is "equal" the intended wording (update the ticket), or must it say "identical"? |

## Answered by the team
- AC6: Decision 291: a deleted branch stays visible at the bottom of the branch overview, marked «Deleted by <user>», with a restore button; the ticket text is out of date.

## Already covered
- AC3: C4945: reuse
- AC6: C1804: update: it expects the removed branch to be gone from the list; per decision 291 it stays at the bottom marked «Deleted by <user>» with a restore button

## Risks covered
- Special characters in branch names break the list or compare links (B-2995, B-2174): TC-BRANCH-007
- A tag with a slash in its name cannot be deleted; the same may happen to branches (B-542): not checked, see below
- Links to a removed branch give a server error or a misleading pull request (B-1175, B-2873): TC-BRANCH-008
- Stale page or double action on the same item (B-2328, B-702): TC-BRANCH-009
- Someone without the right role acts on the owner's work (B-482, B-1305): TC-BRANCH-010
- Restore button without a label (B-346): TC-BRANCH-011
- Ahead/behind tooltip missing or garbled (B-2174 and the "tooltip missing" reports): C4945 (AC3); the reports about commit icons and diff colours: not relevant: not part of this ticket
- Counts lagging until reload (B-2627, B-2570): step 4 of TC-BRANCH-004
- Saves overwriting another person's changes (B-2110, B-2037, B-2337): not relevant: the ticket has no edit form
- Protection rule order (B-2291): not relevant: no protection rules in this ticket

## Also seen
- The comparison page of equal branches still offers «New Pull Request» although it says the PR will be empty (related to AC8).
- The comparison page of a branch with one commit reads «1 Commits».
- After «Failed to delete branch "<branch>".» in an older tab, the dialog stays open.
- A branch equal to `main` shows «Included» and the tooltip «The same as branch main».
- Deleting the head branch of an open pull request closes the pull request (the dialog does not mention it).

## Not checked, and why
- A signed-in user who is not a collaborator: only a signed-out visitor was checked.
- Branch names with a slash, and deleting a branch with `#` in its name from its row: not tried.
- Deleting a protected branch: needs a branch protection setting, which is outside this ticket.
- «Search branches…», «Switch Default Branch», «Rename Branch», «Download Branch», «RSS Feed», «Copy branch name», «Switch head and base», «Split View» and the whitespace and diff options: not part of the criteria.

## Test data
- Created: repository reconqa-415531fb (with its branches, commits and pull request #1) under the saved test login.
- Deleted: that repository (message «The repository has been deleted.» is shown on the dashboard).
- Left: nothing.
