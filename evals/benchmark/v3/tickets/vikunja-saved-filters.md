# Vikunja: Create a saved filter

**User story:** As a Vikunja user, I want to save a task filter as its own virtual project, so that I can open the same filtered task list again with one click.

**Where:** Log in → Projects (`/projects`) → "New Saved Filter" (opens `/filters/new`).

## Acceptance criteria
1. The Projects page has a "New Saved Filter" button next to "New Project"; it opens a dialog titled "New Saved Filter".
2. The dialog explains: "A saved filter is a virtual project which is computed from a set of filters each time it is accessed."
3. The dialog has the fields Title (placeholder "The saved filter title goes here…"), Description (a rich-text editor with a formatting toolbar) and Filters (a filter query field), and a "Create saved filter" button.
4. The filter query field is prefilled with `done = false`.
5. The checkbox "Include Tasks which don't have a value set" is unticked by default.
6. Clicking "Create saved filter" with an empty Title shows "Please provide a title for the filter." under the Title field and nothing is created.
7. After a successful create, a message "The filter was created successfully." is shown and the user stays on the Projects page.
8. The new saved filter is listed on the Projects page and, when opened, offers the views List, Gantt, Table and Kanban.
