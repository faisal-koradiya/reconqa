# Settings → General: opening projects, name and overview, plus default-bucket changes

**User story:** As a user who lives on the board, I want my settings to open projects the way I like and my tasks to land where I expect, so that daily work needs fewer clicks.

**Where:** Settings → General, Overview page, Project → List view and Board (Kanban) view.

## Acceptance criteria

1. The "Default view" setting offers "First View", "List", "Gantt", "Table" and "Kanban".
2. With "Kanban" saved as the default view, opening a project from its address (without a view) shows its Kanban board right away.
3. Saving with the "My Name" field left empty shows an error message and the old name is kept.
4. When a name is saved, the greeting on the Overview page and the user menu in the top bar show it; when the name is empty they show the email address instead.
5. Unticking "Show last viewed projects on the overview page" and saving removes the "Last Viewed" section from the Overview page.
6. After the default bucket of a board is switched to another bucket, tasks that were already in the old default bucket stay there, as agreed for the open question in follow-up 1.
7. A task added in the List view while the Done bucket is not the default bucket does not appear in the Done bucket, as agreed for the open question in follow-up 1.
8. Saving the settings keeps every other setting on the page as it was.
