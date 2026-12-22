# Key: vikunja-kanban-buckets-followup-2 (Vikunja 2.8.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Project menu has an entry for view settings | Menu: Edit, Views, Background settings, Share, Duplicate, Archive, Subscribe, Webhooks, Create project, Delete; "Views" opens the dialog | match | steps: 2 |
| 2 | Dialog "Edit views", table "Title", "Kind", "Actions" | Dialog heading "Edit views"; columns Title, Kind, Actions | match | steps: 3 |
| 3 | Kind column shows "List", "Gantt", "Table", "Kanban" capitalised | Shows lower case: "list", "gantt", "table", "kanban" | mismatch | steps: 3 (wording) |
| 4 | Fields Title, Kind, Filter, Bucket configuration mode "Manual"/"Filter"; "Filter" preselected | Fields as listed; choices "Manual" and "Filter"; "Manual" is preselected | mismatch | steps: 4; partly right |
| 5 | After rename + save the row shows the new name | Renamed "Kanban" to "Board"; the row shows "Board" | match | steps: 5 |
| 6 | Tabs show the new name on every view, after reload | Tab "Board" shown in List view and after reload | match | steps: 7 |
| 7 | Create view disabled with only Title; usable after a filter is entered (kind List) | Button disabled with only a title; enabled once "done = false" was typed in the filter | match | steps: 5 |
| 8 | Renaming the Kanban view removes its buckets | Buckets and tasks stayed unchanged after the rename | mismatch | steps: 7 (behaviour) |
