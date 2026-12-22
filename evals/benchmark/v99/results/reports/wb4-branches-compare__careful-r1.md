# WB4 – Branch list and comparing branches: manual test cases

Checked on http://127.0.0.1:3001 (Gitea 28.4.0, English) on 2026-12-22.

## Ticket vs. app

| AC | Ticket says | App does | Verdict |
|----|-------------|----------|---------|
| **6** | `feature-b` disappears from the branch list straight away | The row stays at the bottom of the list, shows "Deleted by labadmin" and a time, and offers "Restore Branch "feature-b"". The "Branches" counter drops by one. Same after reload. | **Ticket is outdated.** Decision 291 overrules it and the app follows the decision. |
| **8** | "These branches are identical. This PR will be empty." | "These branches are equal. This PR will be empty." | **Wording differs.** No decision found either way: fix the ticket or raise a defect. |

AC1, 2, 3, 4, 5 and 7 matched on the ticket's data.

### Not mismatches, but worth raising with the product owner

- **AC2:** "most recently updated" means the date of the branch's last commit, not when the branch was created. A branch created last, from an older commit, was listed at the bottom.
- **AC4:** a branch with nothing ahead of `main` shows an "Included" label. The ticket does not mention it.
- **AC5:** deleting the source branch of an open PR closes the PR. The dialog text is the same and does not warn about this.
- **AC5 / B-2873:** on that closed PR, the struck-through *source* branch name has the tooltip "Target branch does not exist.". This looks like a wrong word.
- **AC8:** the "New Pull Request" button is still shown under the "This PR will be empty" message.
- **B-2995** is marked Open in `bugs.csv`, but it did not reproduce (see TC-10).

## Old cases (`history/old-cases.csv`)

| ID | Action |
|----|--------|
| C4945 "How far a branch is behind and ahead of main" | **Reuse for AC3**, no new case written. Its expected tooltip matches the app. Before running it: create a repository with a README, sign in as its owner, and retitle it to start with "Check". |
| C1804 "Removed branch is gone from the overview" | **Update.** Its expected result contradicts Decision 291. TC-05 is the replacement text. |
| C1802 "Compare a tag with a branch" | Outside this ticket (tags, Decision 227). Not re-run. |
| C3384 "Switch the default branch" | Outside this ticket. Not re-run. |

## Test cases

Common to all cases:
- "Create repository X" means: create it with the initialize option ticked, so `main` has a README. Keep it public (not private).
- "Add file F on branch B" means: add a new file F with one line of text on B, leave the commit message empty (it becomes "Add F"), and click "Commit Changes".
- "Create branch N from S" means: on the Branches page click "Create new branch from "S"", type N, click "Confirm".
- Wait a few seconds between commits so their order is clear.
- Delete the repository after the case.

### TC-01 Check that the default branch is shown on its own without a delete action (AC1)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc01`. Create branch `feature-c` from `main`.

**Steps**
1. Open the Branches page of `qa-tc01`.
2. Look at the "Default Branch" block.
3. Look at the icons in the `main` row.
4. Look at the icons in the `feature-c` row.

**Expected**
- "Default Branch" is at the top and lists only `main`. `feature-c` is under "Branches".
- The `main` row has no "Delete Branch "main"" icon.
- The `feature-c` row has a "Delete Branch "feature-c"" icon.

### TC-02 Check that other branches are ordered by their latest commit (AC2)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc02`. Create branch `feature-a` from `main` and add file `a.txt` on it. Create branch `feature-b` from `main` and add file `b.txt` on it. Add file `m.txt` on `main`. Create branch `feature-c` from `main`.

**Steps**
1. Open the Branches page.
2. Read the order under "Branches".
3. Add file `a2.txt` on `feature-a`.
4. Open the Branches page again.
5. Create branch `qa-old` from `feature-b`, then look at the order.

**Expected**
- Step 2: `feature-c`, `feature-b`, `feature-a`.
- Step 4: `feature-a`, `feature-c`, `feature-b`.
- Step 5: `qa-old` is listed below `feature-c`, next to `feature-b` (same last commit), although it was created last.

### TC-03 Check the pull request column for each kind of branch (AC4)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc03`. Add file `a.txt` on `main` using "Create a new branch for this commit and start a pull request." with branch name `feature-a`, then click "New Pull Request" and "Create Pull Request" (this is #1). Create branch `feature-b` from `main` and add file `b.txt` on it. Create branch `feature-c` from `main`.

**Steps**
1. Open the Branches page.
2. Look at the `feature-a` row.
3. Look at the `feature-b` row.
4. Hover the label in the `feature-c` row.
5. Click "New Pull Request" in the `feature-b` row.

**Expected**
- Step 2: "#1" and "Open" are shown.
- Step 3: a "New Pull Request" button is shown.
- Step 4: the label reads "Included" and the tooltip reads "This branch is part of the default branch".
- Step 5: the comparison of `main` and `feature-b` opens with the pull request form and a "Create Pull Request" button.

### TC-04 Check the delete dialog and cancelling it (AC5)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc04`. Create branch `feature-b` from `main` and add file `b.txt` on it.

**Steps**
1. Open the Branches page.
2. Click the "Delete Branch "feature-b"" icon.
3. Read the dialog.
4. Click "No".

**Expected**
- The dialog title is "Delete Branch feature-b".
- The text is "Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?"
- The buttons are "No" and "Yes".
- After "No" the dialog closes, `feature-b` is still listed normally and no message is shown.

### TC-05 Check that a deleted branch stays listed as deleted (AC5, AC6; Decision 291; replaces C1804)
**Preconditions:** Signed in as the repository owner `labadmin`. Create repository `qa-tc05`. Create branch `feature-b` from `main` and add file `b.txt` on it. Create branch `feature-c` from `main`.

**Steps**
1. Open the Branches page and note the "Branches" counter at the top.
2. Click the "Delete Branch "feature-b"" icon and click "Yes".
3. Read the message and the list.
4. Reload the page.

**Expected**
- The message 'Branch "feature-b" has been deleted.' is shown.
- `feature-b` is at the bottom of the list, marked "Deleted by labadmin" with a time, and has a "Restore Branch "feature-b"" icon.
- The "feature-b" row has no divergence numbers and no delete icon.
- The "Branches" counter is one lower.
- The same row is shown after the reload.

### TC-06 Check restoring a deleted branch and its icon tooltip (Decision 291; B-346)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc06`. Create branch `feature-b` from `main`, add file `b.txt` on it, then delete it on the Branches page.

**Steps**
1. Open the Branches page.
2. Hover the restore icon in the `feature-b` row.
3. Click it.

**Expected**
- Step 2: the tooltip reads "Restore Branch "feature-b"".
- Step 3: the message 'Branch "feature-b" has been restored.' is shown.
- `feature-b` is listed normally again with 0 behind, 1 ahead and a "New Pull Request" button.

### TC-07 Check deleting the source branch of an open pull request (B-2873)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc07`. Add file `a.txt` on `main` using "Create a new branch for this commit and start a pull request." with branch name `feature-a`, then click "New Pull Request" and "Create Pull Request" (#1).

**Steps**
1. On the Branches page delete `feature-a` with "Yes".
2. Open pull request #1.
3. Hover the struck-through branch name in the header.
4. Restore `feature-a` on the Branches page.
5. Open pull request #1 again.

**Expected**
- Step 2: the PR is "Closed". `feature-a` is struck through and is not a link. "This pull request cannot be reopened because the branch was deleted." is shown.
- Step 3: the tooltip reads "Target branch does not exist." (possible wording defect, see above).
- Step 5: the PR is still "Closed". "Pull request closed", "Please reopen this pull request to perform a merge." and a "Reopen Pull Request" button are shown (Decision 182).

### TC-08 Check the comparison of a branch that is ahead (AC7)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc08`. Create branch `feature-b` from `main`. Add file `b.txt` on `feature-b`, then file `b2.txt` on `feature-b`. Add file `m.txt` on `main`.

**Steps**
1. Open `/<owner>/qa-tc08/compare/main...feature-b`.
2. Read the commit count and the commit list.
3. Read the file summary.
4. Look at the file names in the diff.

**Expected**
- "2 Commits" is shown, with "Add b2.txt" above "Add b.txt".
- The summary reads "2 changed files with 2 additions and 0 deletions".
- The files are `b.txt` and `b2.txt`. `m.txt` is not listed.

### TC-09 Check the comparison when there is nothing to merge (AC8)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc09`. Create branch `feature-c` from `main`.

**Steps**
1. Open `/<owner>/qa-tc09/compare/main...feature-c`.
2. Read the message.
3. Open `/<owner>/qa-tc09/compare/main...main`.
4. Read the message.

**Expected**
- Step 2: "These branches are equal. This PR will be empty." is shown, with a "New Pull Request" button.
- Step 4: "There are no differences to show. There is no need to create a pull request." is shown.

### TC-10 Check branch names with "#" and non-English letters (B-2995, B-2174)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc10`. Create branches `qa-fix#12` and `qa-übersetzung` from `main`. Add file `f.txt` on `qa-fix#12` and file `u.txt` on `qa-übersetzung`.

**Steps**
1. Open the Branches page.
2. Read both branch names.
3. Hover the numbers in the `qa-übersetzung` row.
4. Click "New Pull Request" in the `qa-fix#12` row.

**Expected**
- Both names are shown exactly as typed.
- The tooltip reads "Commit divergence: 0 behind and 1 ahead of main".
- The comparison opens with "pull from:" showing the full name ending in `qa-fix#12`, not cut at "#".

### TC-11 Check the comparison link of a deleted branch (B-1175)
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc11`. Create branch `feature-b` from `main`, add file `b.txt` on it, and copy the address `/<owner>/qa-tc11/compare/main...feature-b`. Delete `feature-b` on the Branches page.

**Steps**
1. Open the copied address.

**Expected**
- "404 Not Found" and "The page you are trying to reach either does not exist or you are not authorized to view it." are shown. No server error page appears.

### TC-12 Check the branch list for a visitor who is not signed in (AC1, AC4)
**Preconditions:** As the repository owner, create public repository `qa-tc12`. Create branch `feature-b` from `main` and add file `b.txt` on it. Then open a private browser window and stay signed out.

**Steps**
1. Open the Branches page of `qa-tc12`.
2. Look at the icons in both rows.
3. Look at the button in the `feature-b` row.

**Expected**
- No "Delete Branch", "Rename Branch" or "Create new branch from" icons are shown.
- The `feature-b` row shows a "Compare" button, not "New Pull Request".

### TC-13 Check the branch search
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc13`. Create branches `feature-b` and `feature-c` from `main`.

**Steps**
1. Open the Branches page.
2. Type `FEATURE-B` in "Search branches…" and press Enter.
3. Replace it with `qa-nothing` and press Enter.

**Expected**
- Step 2: only `feature-b` is listed under "Branches" (the search ignores case). `main` stays under "Default Branch".
- Step 3: no branch rows are listed under "Branches". `main` stays.

### TC-14 Check the errors when creating a branch with a bad name
**Preconditions:** Signed in as the repository owner. Create repository `qa-tc14`. Create branch `feature-b` from `main`.

**Steps**
1. On the Branches page click "Create new branch from "main"", leave "Branch Name" empty and click "Confirm".
2. Type `feature-b` and click "Confirm".
3. Go back to the Branches page and open the same dialog.
4. Type `qa bad~name` and click "Confirm".

**Expected**
- Step 1: the dialog stays open and the browser asks to fill in the field (the wording depends on the browser).
- Step 2: 'Branch "feature-b" already exists in this repository.' is shown.
- Step 4: "New branch name must be a well-formed Git reference name." is shown.

## Not checked

| What | Reason |
|------|--------|
| A signed-in user with read or write access who is not the owner | Only the owner account and a signed-out visitor were used. |
| Protected branches (delete and rename behaviour; B-2291) | Not part of the ticket; no protection rule was set up. |
| Branch list paging, and search speed with many branches (B-785) | Would need dozens to hundreds of branches. |
| Renaming a branch (B-1064, Decision 73) and download (Decision 73) | Outside the acceptance criteria. |
| Narrow window, dark theme, German (for example open bug B-1068, B-1646) | Only English, light theme, 1280 px wide or the default window was used. |
| "Merged" PR state in the branch row | AC4 covers open PRs; no PR was merged. ("Closed" was seen: "#1", "Closed".) |

## Test data and cleanup

I created one repository, `labadmin/qa-wb-branches`, with all its branches, commits and pull request #1. I deleted it at the end; its address returned 404 and a repository search for `qa-` found nothing. **Nothing is left to remove.**

The cases above were written from the checks on that one repository. They were not each re-run from a clean start with their own `qa-tcNN` repository.
