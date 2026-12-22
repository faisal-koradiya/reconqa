# Protect important branches with rules

**User story:** As a repository owner, I want to create branch protection rules so that nobody changes my important branches by accident.

**Where:** Gitea → a repository you own (for example `labadmin/api-lab`) → Settings → Branches

## Acceptance criteria

1. In a repository that has no rules yet, the "Branch Protection" section shows "There are no protected branches." next to an "Add New Rule" button.
2. The first field of the rule form is labelled "Protected Branch Name Pattern", and a rule cannot be saved while that field is empty.
3. A new rule starts with push set to "Disable Push", force push set to "Disable Force Push", merge set to "Enable Merge" and required approvals set to 0.
4. After a new rule `release/**` is saved, the page confirms with: Branch protection for rule "release/**" has been created.
5. Saving a second rule with a pattern that already exists shows an error, and the first rule is left unchanged.
6. Rules are listed in the order they were created, and editing the first rule and saving it does not move it.
7. A negative number of required approvals is rejected with "Required approvals cannot be negative.", and numbers above 100 are rejected as well.
8. Branches that match a rule are marked as protected on the repository's Branches page.
