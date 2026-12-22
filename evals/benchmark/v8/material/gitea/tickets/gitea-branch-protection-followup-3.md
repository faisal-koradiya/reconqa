# Rules list and default branch

**User story:** As a repository owner, I want the list of rules and the default branch section to behave predictably, so that I can maintain them quickly.

**Where:** Gitea → a repository you own → Settings → Branches (and Code → Branches)

## Acceptance criteria

1. The Branch Protection section lists every rule by its pattern, each with an "Edit" and a "Delete Rule" button.
2. The edit page of the rule `main` has the heading "Branch Protection Rules for Branch 'main'".
3. Saving an existing rule through "Edit" says: Branch protection for rule "dev-*" has been updated. The list still has one entry for it.
4. Removing a rule says: Branch protection for rule "dev-*" has been removed. and the rule disappears from the list.
5. Saving a rule `Main` while a rule `main` exists is handled as agreed for the open question in follow-up 1.
6. A branch `hotfix/a` next to a rule `Hotfix/**` is shown on the Branches page as agreed for the open question in follow-up 1.
7. A branch that matches a rule is marked on the Branches page with a shield icon whose tooltip reads "Branch Protection".
8. A rule written with a wildcard, such as `dev-*`, marks the branch `dev-two` as protected.
9. In the Default Branch section, choosing another branch and pressing "Update Default Branch" shows "The repository settings have been updated."
