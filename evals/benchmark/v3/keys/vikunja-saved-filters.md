# Key: vikunja-saved-filters (Vikunja v2.8.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "New Saved Filter" next to "New Project"; dialog "New Saved Filter" | Projects page shows "New Saved Filter" and "New Project" buttons (rendered upper-case); dialog header "New Saved Filter" at `/filters/new` | match |
| 2 | Intro text | "A saved filter is a virtual project which is computed from a set of filters each time it is accessed." | match |
| 3 | Title placeholder, rich-text Description, Filters, "Create saved filter" | Title placeholder "The saved filter title goes here…", Description editor with toolbar (Heading 1…Image), "Filters" query field, button "Create saved filter" | match |
| 4 | Query prefilled `done = false` | Query field shows `done = false` | match |
| 5 | Checkbox unticked by default | "Include Tasks which don't have a value set" is ticked by default | mismatch |
| 6 | Empty title → "Please provide a title for the filter." | Shows "Please provide a title for the filter."; URL stays `/filters/new` | match |
| 7 | Message "The filter was created successfully.", stays on Projects | No message; the app opens the new filter's List view (`/projects/-2/5`, title "QA-High priority") | mismatch |
| 8 | Listed on Projects; views List, Gantt, Table, Kanban | "QA-High priority" listed under Projects; view tabs "List", "Gantt", "Table", "Kanban" | match |
