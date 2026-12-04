# Actual Budget: Manage transaction tags

**User story:** As a budget owner, I want a settings page where I can create tags with a colour and a description, so that I can label transactions consistently.

**Where:** Settings (left sidebar) → Tags (`/settings/tags`).

## Acceptance criteria
1. The Tags page shows the intro text "User defined tags with color and description.", an "Add New" button, a filter box with the placeholder "Filter tags…" and a table with the columns "Tag" and "Description".
2. Every tag is shown as a coloured pill with a "#" in front of its name (e.g. "#groceries") and has a "View Transactions" button in its row.
3. Clicking "Add New" adds an editable row at the top of the table with a tag field (placeholder "New tag"), a description field (placeholder "Tag description"), a "Choose Color:" control and the buttons "Cancel" and "Add".
4. The "Add" button is disabled while the tag name is empty.
5. Spaces typed in the tag name are turned into hyphens (typing `qa tag` gives `qa-tag`).
6. After clicking "Add", the new tag appears in the table in alphabetical order (ignoring upper/lower case) and the new-tag row closes.
7. A tag saved without a description shows "No description" in the Description column.
8. The filter is not case-sensitive and matches both tag names and descriptions (e.g. typing a word that only appears in a description still shows that tag).
