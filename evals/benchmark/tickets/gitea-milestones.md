# Gitea: Manage repository milestones

**User story**
As a repository maintainer, I want to create, close and delete milestones so that I can group issues and pull requests toward a release and track progress.

**Where:** repository → Issues → Milestones → "New Milestone"

## Acceptance criteria
1. The New Milestone form has a "Title" field (required), a "Start Date" field, a "Due Date (optional)" field with a "Clear" link, and a "Description" editor with Write and Preview tabs.
2. The Title field accepts at most 100 characters.
3. After clicking "Create Milestone", the user returns to the Milestones list and sees the message: Milestone "<title>" created successfully.
4. In the list, each milestone shows its completion percentage, its open and closed issue counts, and its due date; a milestone created without a due date shows "No due date".
5. Each open milestone in the list has "Edit", "Close" and "Delete" actions.
6. Clicking "Close" moves the milestone from the Open tab to the Closed tab, and the counters above the list ("N Open", "N Closed") update.
7. Clicking "Delete" opens a "Delete Milestone" dialog with the text "Deleting a milestone removes it from all related issues. Continue?" and the buttons "No" and "Yes".
8. Confirming with "Yes" removes the milestone and shows "The milestone has been deleted."
