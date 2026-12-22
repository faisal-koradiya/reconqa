# Key: wb4-branches-compare

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | main alone under "Default Branch" at the top; no "Delete Branch" for main | "Default Branch main …" section on top; main row has no delete action (only switch, copy, create, RSS, download, rename) | match | Prepare repo as in Where, open Branches |
| 2 | Other branches under "Branches", most recently updated first: feature-c, feature-b, feature-a | Exactly that order | match | Branches page |
| 3 | Tooltip "Commit divergence: 1 behind and 2 ahead of main" for feature-b | Exactly that (feature-a: "1 behind and 1 ahead of main") | match | Hover the numbers in feature-b row |
| 4 | Branch with open PR shows "#1" "Open"; feature-b shows "New Pull Request" | feature-a row "#1 Open"; feature-b row "New Pull Request" (feature-c, equal to main, shows "Included") | match | Branches page |
| 5 | Dialog "Delete Branch feature-b" with given text, "No"/"Yes"; message 'Branch "feature-b" has been deleted.' | Exactly that | match | Delete action on feature-b > "Yes" |
| 6 | Deleted branch disappears from the list | feature-b stays at the bottom with "Deleted by labadmin" and a "Restore Branch \"feature-b\"" action; count "4 Branches" → "3 Branches"; team decision says this is right | decided | After AC 5, look at the list |
| 7 | main...feature-b: "2 Commits", newest first, "2 changed files with 2 additions and 0 deletions" | Exactly that (Add b2.txt above Add b.txt) | match | Open `/compare/main...feature-b` before deleting |
| 8 | "These branches are identical. This PR will be empty." | "These branches are equal. This PR will be empty." | mismatch | Open `/compare/main...feature-c` |

- Covered AC 3: case "How far a branch is behind and ahead of main" (reuse, still right).
- Covered AC 6: case "Removed branch is gone from the overview" (update: expects the branch to vanish; it now stays with "Deleted by …" and a restore action).
- Risk kind 1: a removed branch is still referred to from other places (no AC covers references to deleted branches).
- Risk kind 2: branch names with special characters are shown or linked wrongly (no AC covers odd names).
