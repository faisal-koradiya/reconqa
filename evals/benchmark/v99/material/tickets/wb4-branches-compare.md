# Branch list and comparing branches

**User story:** As a developer, I want to see all branches with how far they are from the default branch, and compare two branches, so that I know what is in each branch before I open a pull request or delete it.

**Where:** A repository the tester creates (for example `wb-branches`, initialized with a README on `main`), prepared in the web UI: branch `feature-a` with one commit and an open pull request #1 into `main`; branch `feature-b` created from `main` on the Branches page, then two commits on `feature-b`; then one more commit on `main`; then branch `feature-c` created from `main`.

## Acceptance criteria

1. The Branches page shows `main` on its own under "Default Branch" at the top, and `main` has no "Delete Branch" action.
2. All other branches are listed under "Branches", the most recently updated first (here: `feature-c`, `feature-b`, `feature-a`).
3. Hovering the behind/ahead numbers of `feature-b` shows "Commit divergence: 1 behind and 2 ahead of main".
4. A branch with an open pull request shows its number and state ("#1", "Open") in its row; a branch that is ahead of `main` without a pull request (`feature-b`) shows a "New Pull Request" button instead.
5. "Delete Branch" on `feature-b` opens a dialog titled "Delete Branch feature-b" with the text "Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?" and the buttons "No" and "Yes"; after "Yes" the page shows 'Branch "feature-b" has been deleted.'
6. After deletion, `feature-b` disappears from the branch list straight away.
7. The comparison page `main...feature-b` (before deleting it) shows "2 Commits", lists the newest commit first ("Add b2.txt" above "Add b.txt"), and sums up "2 changed files with 2 additions and 0 deletions".
8. The comparison page `main...feature-c` says "These branches are identical. This PR will be empty."
