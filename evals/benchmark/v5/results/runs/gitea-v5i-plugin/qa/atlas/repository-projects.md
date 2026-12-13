# Repository projects (kanban boards) (atlas)
App version: Gitea 28.4.0 (footer) · Explored: 2026-12-13 · Environment: local (http://127.0.0.1:3001) · Source: live app
Repository: labadmin/api-lab. Browser started logged in with the saved session.

## Screens

### Projects list — /labadmin/api-lab/projects
How to reach: repo tab "Projects" (the first visit was by direct URL; the tab link is `/labadmin/api-lab/projects`).
Controls:
- Tabs "0 Open" / "0 Closed" (counts change; links `?state=open&q=` and `?state=closed&q=`).
- Link "New Project" → /labadmin/api-lab/projects/new.
- Searchbox "Search projects…" with button "Search…"; menu "Sort" (not opened).
- Empty state: heading "No projects yet." with text "Create a project to coordinate issues and pull requests."
- Each project row: title link (→ /projects/<id>), "0 Open" / "0 Closed" issue counts, links "Edit", "Close", "Delete".
- "Close" on the list: no confirm dialog; went to the project's own page (project then showed an "Open" button).

### New Project — /labadmin/api-lab/projects/new
How to reach: Projects list → "New Project".
Heading: "New Project", sub-text "Coordinate, track, and update your work in one place, so projects stay transparent and on schedule."

| Field | Type | Required | Rules / limits | Hint / placeholder |
|---|---|---|---|---|
| Title | text | yes (label has no "(optional)"; empty submit stayed on the page) | max 100 characters (observed on the edit screen, see Messages) | none |
| Description (optional) | markdown editor, tabs "Write" / "Preview", toolbar (headings, bold, italic, strikethrough, quote, code, link, lists, tasks, table, mention, reference, "Use the legacy editor instead") | no | not probed | none |
| Template | dropdown | no | options: "None", "Basic Kanban", "Bug Triage" | "Select a project template to get started" |
| Card Previews | dropdown | no | options: "Images and Text" (default), "Text Only" | — |

Buttons: "Cancel" (→ /labadmin/api-lab/projects), "Create Project".
Happy path: Title + Template "Basic Kanban" → "Create Project" → back to Projects list with a success banner.

### Project board — /labadmin/api-lab/projects/<id>
How to reach: Projects list → click the project title.
Top links: "Labels", "Milestones", "New Issue" (→ /issues/new/choose?project=<id>).
Filters: Label, Assignee, Milestone (comboboxes, not opened).
Buttons: "Fullscreen", "Edit" (→ /projects/<id>/edit?redirect=project), "Close", "Delete", "New Column".
"Basic Kanban" template created 4 columns: "Backlog", "To Do", "In Progress", "Done", each with a count (0) and a "…" menu. The default column ("Backlog") has tooltip "New issues added to this project will be added to this column".
After "Close" the "Close" button is replaced by "Open".

Column menu (non-default column): "Edit Column", "Set Default", "Delete Column". Default column menu: only "Edit Column" (seen on the column I had set as default; Backlog's menu was opened only while it was not the default, and then showed all three items).

### New Column dialog (on the board)
How to reach: board → "New Column".
| Field | Type | Required | Rules / limits | Hint / placeholder |
|---|---|---|---|---|
| Name * | text | yes (asterisk) | empty submit did not create a column (dialog stayed) | none |
| Color | text + color picker (16 swatches) | no | not probed | "#c320f6" |
Buttons: "Cancel", "Create Column". Success: new column appears at the right end, no message seen.

### Edit Column dialog
Title "Edit Column"; Name * (prefilled), Color; buttons "Cancel", "Edit Column". Saving a new name updated the column; no message seen.

### Set Default dialog
Title "Set Default", text "Set this column as default for uncategorized issues and pulls"; buttons "Cancel", "Confirm". The dialog's dimmer blocks other clicks until answered. Navigating away without Confirm leaves default unchanged. After "Confirm" the "New issues added…" tooltip moved to the chosen column.

### Delete Column dialog
Title "Delete Column", text "Deleting a project column moves all related issues to the default column. Continue?"; buttons "Cancel", "Confirm".

### Edit Project — /labadmin/api-lab/projects/<id>/edit
How to reach: list "Edit" or board "Edit".
Heading "Edit Project", sub-text "Projects organize issues and track progress." Fields: Title (prefilled), Description (optional), Card Previews. No Template field. Buttons: "Cancel", "Edit Project".

### Delete Project dialog
Title "Delete Project", text "Deleting a project removes it from all related issues. Continue?"; buttons "Cancel", "Confirm".

## Messages
| # | Exact text | Screen | Where shown | Trigger |
|---|---|---|---|---|
| M1 | No projects yet. | Projects list | heading in empty state | no projects |
| M2 | Create a project to coordinate issues and pull requests. | Projects list | text under heading | no projects |
| M3 | The project "reconqa-e5afeb1a" has been created. | Projects list | banner above list | Create Project |
| M4 | Title must contain at most 100 characters. | Edit Project | banner above form (page stays on /edit) | Title of 103 characters, submit |
| M5 | Project "reconqa-e5afeb1a" has been updated. | Projects list | banner above list | Edit Project with valid title |
| M6 | Set this column as default for uncategorized issues and pulls | Board (Set Default dialog) | dialog body | Set Default |
| M7 | Deleting a project column moves all related issues to the default column. Continue? | Board (Delete Column dialog) | dialog body | Delete Column |
| M8 | Deleting a project removes it from all related issues. Continue? | Board (Delete Project dialog) | dialog body | Delete |
| M9 | The project has been deleted. | Projects list | banner above list | Confirm delete project |

## Rules
- R1 Project Title is limited to 100 characters; 103 rejected (observed). Exactly 100 / 101 not probed.
- R2 Template "Basic Kanban" creates columns Backlog, To Do, In Progress, Done (observed).
- R3 Closing a project from the list or board needs no confirmation (observed); it can be reopened from the board with "Open" (observed).
- R4 Deleting a project and setting a default column need a confirm dialog (observed).
- R5 Column create/rename give no success message (observed; only the board changes).
- R6 The default column's menu offers only "Edit Column", so it cannot be deleted or re-set; set another column default first (observed on the column I made default).
- R7 Setting a default only takes effect after "Confirm" (observed).
- R8 After deleting a project the list shows "0 Open" / "0 Closed" and "No projects yet." (observed).
- R9 Submitting New Project with an empty Title stays on the form and shows no message text on the page (observed 2026-12-13).
- R10 New Project with Template "None" creates a board with no columns (observed 2026-12-13).
- R11 The board button that adds a column is labelled "New Column" (observed).
- R12 The menu of a non-default column offers "Edit Column", "Set Default" and "Delete Column" (observed).

## Open questions
- Message shown (if any) for empty Title / empty column Name: nothing appeared in the text snapshot (probably native browser validation); not captured.
- Title of exactly 100 and 101 characters; Description limits; Color validation (invalid hex); duplicate project titles; duplicate column names.
- Template "Bug Triage" and "None", Card Previews "Text Only", search, Sort, filters, Fullscreen, column drag/reorder, closed-state list view ("Closed" tab) not explored.
- Deleting a column that holds issues (moves them to default) not tried: no issues were added to the board.
- Whether deleting the last remaining default column is blocked other than via the hidden menu items.

## Notes
Observed 2026-12-13 (import check of old-cases.csv):
- New Project, Template "None": board has no columns at all (only a stray "*" text); no To Do / In Progress / Done (observed).
- Template dropdown choices: None, Basic Kanban, Bug Triage (observed; no "Automated Kanban").
- Template "Bug Triage" creates columns Backlog, Needs Triage, High Priority, Low Priority, Closed, in this order; Backlog is the default (observed).
- Empty Title submit on New Project: page stays on /projects/new, no message text on the page (observed).
- Title of 107 characters on New Project: banner "Title must contain at most 100 characters." (observed; exactly 101 not tried).
- After "Create Project": banner `The project "<title>" has been created.` (observed).
- Board "Close" has no confirm dialog; the project then shows in the "Closed" tab with links Edit, Open, Delete; "Open" reopens it and lands on the project board (observed).
- Issue created with "New Issue" from a board lands in the default column (Backlog); card shows the title and "#<n> opened now by <user>"; column counter went 0 → 1 (observed).
- Issue page sidebar "Projects" shows the project title and the column name "Backlog" (observed).
- Project list "Sort" menu: Oldest, Alphabetically, Reverse alphabetically, Most recently updated, Least recently updated (observed).
- Edit Project with a new Description saves it; banner `Project "<title>" has been updated.` (observed).
