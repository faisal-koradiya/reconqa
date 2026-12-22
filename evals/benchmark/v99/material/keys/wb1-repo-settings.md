# Key: wb1-repo-settings

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Switches for Code, Wiki, Issues, Projects, Releases, Packages, Pull Requests; all on for a new repo | Advanced Settings has "Code", "Wiki" ("Enable Repository Wiki"), "Issues" ("Use Built-In Issue Tracker"), "Projects" ("Enable Projects"), "Releases" ("Enable Repository Releases"), "Packages" ("Enable Repository Packages Registry"), "Pull Requests" ("Enable Repository Pull Requests"); all ticked on a new repo | match | Create repo with README > Settings > Advanced Settings |
| 2 | Six merge styles in given order; all ticked except "Manually merged" | Same six in that order; "Manually merged" is the only unticked one | match | Settings > Advanced Settings > Pull Requests > Merge Styles |
| 3 | "Default merge style" offers every style including "Manually merged"; shows "Create merge commit" | Dropdown offers only five: "Create merge commit", "Rebase, then fast-forward", "Rebase, then create merge commit", "Create squash commit", "Fast-forward only" — no "Manually merged"; default "Create merge commit" | mismatch | Open the "Default merge style" dropdown on a new repo |
| 4 | "Delete pull request branch after merge by default" ticked on a new repo | It is unticked on a new repo | mismatch | Settings > Advanced Settings, look at the box |
| 5 | "Allow edits from maintainers by default" ticked; "Default branch update style" = "Update branch by merge" | Ticked; "Update branch by merge" | match | Settings > Advanced Settings |
| 6 | Message "The repository settings have been saved." | Message "The repository settings have been updated." | mismatch | Change e.g. Wiki, press "Update Settings" of Advanced Settings |
| 7 | Unticking "Enable Repository Pull Requests" removes the "Pull Requests" tab and greys out merge options | Tab menu becomes Code, Issues, Actions, Packages, Projects, Releases, Wiki, Activity, Settings (no Pull Requests); merge option block is greyed out (disabled); flash "The repository settings have been updated." | match | Untick, Update Settings, look at tabs and options |
| 8 | Projects Mode default "Repo projects only" | Default is "All projects" (options: "Repo projects only", "Only user or org projects", "All projects"); team decision says "All projects" is right | decided | Settings > Advanced Settings > Projects Mode on a new repo |

- Covered AC 2: case "Fresh repo comes with every merge option allowed except the manual one" (reuse, still right).
- Covered AC 5: case "Default options for pull requests on a new repository" (reuse, still right).
- Risk kind 1: settings saved by two people from pages opened at the same time overwrite each other (no AC covers concurrent edits).
- Risk kind 2: a dependent setting keeps a stale value after the setting it depends on is switched off and on again (no AC covers this; note: while pull requests are off, the default merge style dropdown displays "Fast-forward only").
