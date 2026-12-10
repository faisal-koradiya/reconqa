# Gitea: Edit, archive, delete and sort repository labels

**User story:** As a repository owner, I want to change, archive, delete and sort my labels, so that the label list stays tidy over time.

**Where:** Your `QA-` repository → Issues → Labels: the label list, its "Edit"/"Delete" links and the "Sort" menu. Create a few `QA-` labels first with "New Label".

## Acceptance criteria
1. "Edit" opens a dialog titled "Edit Label" with the label's current name, description and colour filled in.
2. The "Edit Label" dialog has an "Archive Label" checkbox, which the "New Label" dialog does not have.
3. After ticking "Archive Label" and saving, the label stays in the list with an "Archived" badge.
4. "Delete" opens a dialog titled "Delete Label" with the text "Deleting a label removes it from all issues. Continue?" and the buttons "Cancel" and "Confirm".
5. After "Confirm" the page shows the message "Label deleted successfully."
6. After a delete the header count drops by one (e.g. from "3 labels" to "2 labels").
7. The "Sort" menu offers Alphabetically, Reverse alphabetically, Least issues, Most issues and Recently updated.
8. Choosing "Reverse alphabetically" lists the labels from Z to A and adds `sort=reversealphabetically` to the page URL.
