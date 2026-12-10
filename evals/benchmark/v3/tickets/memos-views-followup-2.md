# Memos: Edit and delete saved views

**User story:** As a Memos user, I want to change or remove my saved views, so that the Views list only holds views I still use.

**Where:** Sidebar → Views → Manage (`/views`) → "⋯" menu on a view you created (create a `QA-` view first).

## Acceptance criteria
1. "Edit" in a view's "⋯" menu opens the form titled "Edit view" with the view's icon, title and filter filled in.
2. While the form is open, the page header shows a "Cancel" button in place of "Create".
3. After "Save" a message "View updated" is shown and the new title appears in the list and in the sidebar.
4. Saving an invalid filter in the edit form shows an error starting with "Update memo view: invalid filter:" and the form stays open with the entered values.
5. The edit form also lets the user change the view's ID.
6. The edit form has a "Visibility" option (Private / Workspace) for sharing the view.
7. "Delete" asks "Are you sure you want to delete view `<title>`?" with the buttons "Cancel" and "Delete".
8. After confirming, the view disappears and the count next to "All views" drops by one.
