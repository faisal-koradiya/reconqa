# Project views: reviewing and renaming the views of a project

**User story:** As a project owner, I want to see the views of my project in one place and rename them, so that the tabs above the project use the words my team uses.

**Where:** Project → three-dot menu next to the project title → Views ("Edit views" dialog).

## Acceptance criteria

1. The project's three-dot menu has an entry that opens the view settings of the project.
2. The dialog "Edit views" lists the views in a table with the columns "Title", "Kind" and "Actions".
3. The Kind column shows "List", "Gantt", "Table" and "Kanban", each starting with a capital letter.
4. The edit form of the Kanban view has the fields Title, Kind and Filter, and a Bucket configuration mode with the choices "Manual" and "Filter"; "Filter" is preselected.
5. After the Kanban view is renamed and saved, its row in the table shows the new name.
6. The tabs above the project also show the new name, on every view of the project and after a reload.
7. In a new view form with the kind List, the "Create view" button stays disabled while only the Title is filled in, and becomes usable once a filter has also been entered.
8. Renaming the Kanban view removes its buckets, and the tasks go back to a single empty board.
