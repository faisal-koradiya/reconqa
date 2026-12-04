# Vikunja: Edit and delete a saved filter

**User story:** As a Vikunja user, I want to change or remove a saved filter, so that my filter list stays up to date.

**Where:** Projects (`/projects`) → "Open project settings menu" (⋯) on a saved filter you created → Edit / Delete. Create a `QA-` saved filter first with "New Saved Filter".

## Acceptance criteria
1. The settings menu of a saved filter offers "Edit", "Views" and "Delete".
2. "Edit" opens a dialog titled "Edit This Saved Filter" (URL `/projects/<id>/settings/edit`) with the saved title, query and checkbox state filled in.
3. The edit dialog has the buttons "Delete", "Cancel" and "Save".
4. The edit dialog has an "Archive this saved filter" checkbox.
5. After "Save" the message "The filter was saved successfully." is shown.
6. After saving, the edit dialog stays open so further changes can be made.
7. "Delete" opens a dialog "Delete this saved filter" asking "Are you sure you want to delete this saved filter?" with the buttons "Cancel" and "Yes, delete".
8. After confirming, the message "The filter was deleted successfully." is shown and the user is back on the Projects page.
