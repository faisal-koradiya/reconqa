# Options inside a protection rule

**User story:** As a repository owner, I want the options of a rule to be clear and to be remembered, so that I can set up protection once and trust it.

**Where:** Gitea → a repository you own → Settings → Branches → Add New Rule / Edit (and Code → a file → Edit File)

## Acceptance criteria

1. Push offers three choices: "Disable Push", "Enable Push" and "Allowlist Restricted Push".
2. Force Push offers four choices: "Disable Force Push", "Enable Force Push", "Allowlist Restricted Force Push" and "Require Review Force Push".
3. Turning on "Enable Status Check" and saving with an empty patterns box shows an error, and the rule is not saved.
4. Status check patterns entered on two lines (`ci/build` and `ci/test`) are shown again on two lines when the rule is reopened.
5. The field for protected files is labelled "Protected file patterns (separated using comma ',')".
6. A required-approvals value of 2 is still 2 after saving and reloading the rule.
7. The merge part has the checkboxes "Block merge on rejected review" and "Block merge if pull request is outdated".
8. For a file on a branch whose rule has push disabled, Edit File starts with a new branch for the change and a "Propose file change" button; once the rule is changed to "Enable Push", the same page commits directly to the branch and the button reads "Commit Changes".
