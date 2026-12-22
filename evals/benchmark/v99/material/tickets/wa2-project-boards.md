# WA-2 Repository project boards: columns, cards and closing a board

**User story:** As a team lead, I want a project board in my repository with columns I can shape, so that the team sees
where every issue stands and I can close the board when the work is finished.

**Where:** the "Projects" tab of a repository you create for this test (for example `labadmin/wa-test-board`); create
issues in the same repository for the cards.

## Acceptance criteria

1. The "New Project" form has "Title" (required), "Description (optional)", "Template" with the choices "None",
   "Basic Kanban" and "Bug Triage", and "Card Previews" set to "Images and Text" by default.
2. "Create Project" returns to the Projects list with the message 'The project "Sprint Board" has been created.' and
   the counters "1 Open" and "0 Closed".
3. A board created from the "Basic Kanban" template starts with three columns, in this order: "To Do", "In Progress",
   "Done".
4. "New Column" asks for a "Name" (required) and an optional "Color"; "Create Column" adds the new column at the right
   end of the board.
5. When an issue is added to the board from the "Projects" box of the new-issue page, its card appears in the board's
   default column, showing the issue title and "#<number> opened by <user>".
6. "Set Default" in a column's menu asks "Set this column as default for uncategorized issues and pull requests" before
   it changes anything; afterwards that column's menu offers only "Edit Column".
7. "Delete Column" is not offered for a column that still holds cards; the cards have to be moved to another column
   first.
8. "Close" on the board page closes the board without a confirmation and the button changes to "Open"; the Projects page
   then counts it under "1 Closed", and an issue's "Projects" box lists it under "Closed Projects".
