# Actual Budget: Edit, hide and delete existing tags

**User story:** As a budget owner, I want to rename, describe, hide and delete my tags from the Tags list, so that I can tidy up tags I no longer use.

**Where:** Settings → Tags (`/settings/tags`), the tag table, its row checkboxes and the "⋮" menu next to the filter box. Create your own `QA-` tags with "Add New" first.

## Acceptance criteria
1. Ticking a row's checkbox shows a button above the table that reads "1 Tags".
2. That button opens a menu with the actions Rename, Delete, Hide, Unhide and Merge.
3. "Rename" turns the selected tag's name into an editable field holding the current name; pressing Enter saves the new name in the list.
4. Clicking a tag's description (or "No description") makes it editable in place; pressing Enter saves the new text.
5. "Hide" removes the tag from the list. The "⋮" menu item "Show hidden tags" shows it again in a faded style.
6. While hidden tags are shown, the same "⋮" menu item reads "Don't show hidden tags".
7. "Delete" first asks "Are you sure you want to delete the selected tags?" and only deletes after confirming.
8. The "⋮" menu also offers "Discover new tags".
