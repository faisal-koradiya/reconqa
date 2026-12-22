# Creating branches and proposing changes on protected branches

**User story:** As a contributor, I want a clear path when I may not commit straight to a protected branch, so that I can still propose my change.

**Where:** Gitea → a repository you own → Code → Branches, and Code → a file → Edit File (reached from the rules in Settings → Branches)

## Acceptance criteria

1. Creating a branch with a name that is already used shows: Branch "feature/x" already exists in this repository.
2. Creating a new branch `dev-one` from the Branches page shows: Branch "dev-one" has been created.
3. On a branch whose rule says "Disable Push", Edit File shows the note "Not allowed to commit directly to branch because: Branch is protected" beside the "Commit directly" choice.
4. On that page the choice "Create a new branch for this commit and start a pull request." is preselected, and the branch name proposed is your user name followed by `-patch-1` (when you have no earlier patch branches in the repository).
5. With that choice selected, the commit button reads "Propose file change".
6. After you press "Propose file change", you land on the file on the new branch.
7. Deleting the rule `main` leaves the rule `Main` in the list, as agreed for the open question in follow-up 1.
8. Changing the required approvals of the rule `Main` does not change the required approvals of the rule `main`, as agreed for the open question in follow-up 1.
9. Pressing "Edit" on a rule opens the same form with the saved values filled in.
