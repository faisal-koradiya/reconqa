# Key: memos-views (Memos 26.11.3). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Heading + intro text | "Views" / "Create reusable views with fields, operators, time helpers, and tag matching. Use examples as starting points, then validate before saving." | match |
| 2 | Empty state | "All views" with "0", "No views yet", "Save a filter to quickly return to the memos you need.", button "Create view" | match |
| 3 | Form fields, Docs, Validate, Save | "Create view"; Title placeholder "Pinned, Recent notes, Work"; Filter placeholder `pinned && tag in ["work"]`; "Docs" link; "Validate", "Save" | match |
| 4 | Empty → "Title is required." | Toast "Title and filter cannot be empty" | mismatch |
| 5 | Listed with icon, title, ID, filter; in sidebar | Card: heart icon, "QA-Tagged qa", `0d6c89ab-9ba0-429f-b2bf-5f84855df324`, `tag in ["qa"]`; sidebar "Views" lists "QA-Tagged qa" | match |
| 6 | Sidebar click filters timeline, name shown, "Clear filters" | Opens `/` with filter chip "QA-Tagged or pinned", "No matching memos", "Clear filters" | match |
| 7 | Menu Edit, Duplicate, Delete | Menu has "Edit" and "Delete" only | mismatch |
| 8 | Sidebar keeps "Create view" | With one view saved the sidebar "Views" section shows only "QA-Tagged qa" and "Manage"; "Create view" is gone | mismatch |
