# Branches page and protection rules: renaming, deleting, restoring

**User story:** As a repository owner, I want to know what protection rules do when I rename, delete or restore branches, so that I do not lose work or open a hole in my protection.

**Where:** Gitea → a repository you own → Code → Branches, and Settings → Branches

## Acceptance criteria

1. Deleting a branch that matches a rule is refused with: Branch "release/1.0" is protected and cannot be deleted.
2. Renaming a protected branch from the Branches page is refused with "Failed to rename branch due to branch protection rules."
3. Renaming a branch to a name that is already used by another branch shows an error, and the branch keeps its old name.
4. Renaming an unprotected branch `dev-one` to `dev-two` shows "Branch dev-one was successfully renamed to dev-two." and the new name appears in the list.
5. When you delete a rule, a confirmation dialog asks "Disabling branch protection allows users with write permission to push to the branch. Continue?" and offers the buttons "Cancel" and "Delete".
6. After a rule is removed, the page says it was removed and the branch it protected can be deleted.
7. A deleted branch is listed at the bottom of the Branches page as "Deleted by <user> <date and time>" and can be brought back.
8. Renaming an unprotected branch to a name that an existing rule matches (for example `feature/x` to `release/3.0` while the rule `release/**` exists) is refused.

**Open question:** Should rule patterns that differ only in capital letters, such as "main" and "Main", count as the same rule or as two different rules? The ticket leaves this undecided.
