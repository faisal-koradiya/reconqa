# Repository general settings: features, merge styles and default options

**User story:** As a repository owner, I want to choose which features my repository offers and how pull requests are merged by default, so that contributors only see the tools we use and merge the way we agreed.

**Where:** Settings > Repository > "Advanced Settings" of a new repository the tester creates (for example `wb-settings`, created with "Initialize Repository" ticked), logged in as its owner.

## Acceptance criteria

1. "Advanced Settings" offers a switch for each of these features: "Code", "Wiki", "Issues", "Projects", "Releases", "Packages" and "Pull Requests"; on a newly created repository every one of them is switched on.
2. Under "Pull Requests", "Merge Styles" lists six styles in this order: "Create merge commit", "Rebase, then fast-forward", "Rebase, then create merge commit", "Create squash commit", "Fast-forward only", "Manually merged"; on a new repository all of them are ticked except "Manually merged".
3. The "Default merge style" dropdown offers every merge style from the list above, including "Manually merged", and on a new repository it shows "Create merge commit".
4. On a new repository the option "Delete pull request branch after merge by default" is ticked.
5. On a new repository "Allow edits from maintainers by default" is ticked and "Default branch update style" shows "Update branch by merge".
6. After changing an option and pressing "Update Settings" in the "Advanced Settings" section, the page reloads and shows the message "The repository settings have been saved."
7. When "Enable Repository Pull Requests" is unticked and the settings are saved, the "Pull Requests" tab disappears from the repository menu and the merge style options below it are greyed out.
8. On a new repository, "Projects Mode (which kinds of projects to show)" is set to "Repo projects only".
