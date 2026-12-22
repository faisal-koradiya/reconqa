# Pull requests: open, work in progress, close and reopen

**User story:** As a contributor, I want to open a pull request, mark it as work in progress while I am still busy, and close or reopen it, so that reviewers know which changes are ready and which are not.

**Where:** A repository the tester creates (for example `wb-pulls`, initialized with a README on `main`), with a branch `feature-a` that has exactly one commit "Add feature-a.txt" on top of `main` (made in the web editor with "Create a new branch for this commit and start a pull request.").

## Acceptance criteria

1. On the comparison page `main...feature-a`, "New Pull Request" opens the pull request form with the title pre-filled with the branch name "feature-a".
2. Under the title field the form shows the hint "Start the title with WIP: to prevent the Pull Request from being merged accidentally."
3. Clicking the "Start the title with WIP:" part of the hint puts "WIP: " in front of the title already in the field.
4. A pull request created with a title starting with "WIP:" shows the state label "Draft" next to the title, and the merge box says "This pull request is marked as a work in progress." with a button "Remove WIP: prefix".
5. Pressing "Remove WIP: prefix" changes the state label to "Open", and the timeline shows "labadmin marked the pull request as ready for review".
6. Only the prefix "WIP:" marks a pull request as work in progress; a pull request whose title starts with "[WIP]" keeps the state label "Open".
7. "Close Pull Request" changes the state label to "Closed", adds "closed this pull request" to the timeline, and the button becomes "Reopen Pull Request"; after typing a comment the buttons read "Reopen with Comment" (closed) or "Close with Comment" (open). Reopening sets the label back to "Open" and adds "reopened this pull request" to the timeline.
8. On a closed pull request the merge box is hidden completely; no message about merging is shown until the pull request is reopened.
