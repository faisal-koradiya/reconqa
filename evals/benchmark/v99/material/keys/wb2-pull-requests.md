# Key: wb2-pull-requests

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Title pre-filled with the branch name "feature-a" | Title pre-filled with the commit message "Add feature-a.txt" | mismatch | Commit one file to new branch feature-a in web editor (lands on compare page) > "New Pull Request" |
| 2 | Hint "Start the title with WIP: to prevent the Pull Request from being merged accidentally." | Hint "Start the title with WIP: to prevent the pull request from being merged accidentally." (lower-case "pull request" in the text, not styling) | mismatch | Look under the title field of the PR form |
| 3 | Clicking the hint puts "WIP: " in front of the title | Title becomes "WIP: Add feature-a.txt" | match | Click "Start the title with WIP:" |
| 4 | WIP PR shows "Draft", "This pull request is marked as a work in progress.", "Remove WIP: prefix" | Exactly that | match | Create the PR with WIP title, look at header and merge box |
| 5 | "Remove WIP: prefix" → "Open"; timeline "labadmin marked the pull request as ready for review" | Exactly that; title loses the prefix | match | Click "Remove WIP: prefix", reload |
| 6 | "[WIP]" prefix does not mark as WIP; stays "Open" | Title "[WIP] Add feature-a.txt" shows "Draft", merge box "This pull request is marked as a work in progress." with "Remove [WIP] prefix"; timeline "marked the pull request as work in progress" | mismatch | Edit the PR title to start with "[WIP]", save, reload |
| 7 | Close → "Closed", timeline "closed this pull request", button "Reopen Pull Request"; with text "Reopen with Comment"/"Close with Comment"; reopen → "Open", "reopened this pull request" | Exactly that; list shows "0 Open"/"1 Closed" when closed and "1 Open"/"0 Closed" when open | match | Use "Close Pull Request", type text in comment box, "Reopen Pull Request" |
| 8 | Merge box hidden on a closed PR, no merging message | Box shows "Pull request closed", "Please reopen this pull request to perform a merge." and a "Delete Branch" button; team decision says this is right | decided | Close the PR, look at the box above the comment form |

- Covered AC 4: case "PR opened as WIP is shown as a draft" (reuse, still right).
- Covered AC 7: case "Shut and re-open a merge request" (update: it expects "Comment and Close"/"Comment and Reopen"; the app now says "Close with Comment"/"Reopen with Comment").
- Risk kind 1: a user with read-only access changes the state of someone else's pull request (no AC covers permissions).
- Risk kind 2: PR state goes out of step when changed from two tabs or by two people at once (no AC covers concurrency).
