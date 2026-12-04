# Key: vikunja-saved-filters-followup-2 (Vikunja v2.8.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Menu Edit, Views, Delete | Menu shows "Edit", "Views", "Delete" | match |
| 2 | "Edit This Saved Filter", prefilled | `/projects/-3/settings/edit`, header "Edit This Saved Filter", Title "QA-Temp filter", query `done = false`, checkbox unticked as saved | match |
| 3 | Buttons Delete, Cancel, Save | Buttons "Delete", "Cancel", "Save" (shown upper-case) | match |
| 4 | "Archive this saved filter" checkbox | Edit dialog has only Title, Description, Filters and "Include Tasks which don't have a value set"; no archive option | mismatch |
| 5 | "The filter was saved successfully." | Toast "Success" / "The filter was saved successfully." | match |
| 6 | Edit dialog stays open after save | Dialog closes; URL becomes `/projects` | mismatch |
| 7 | Delete dialog text, "Cancel" / "Yes, delete" | "Delete this saved filter" / "Are you sure you want to delete this saved filter?" / buttons "Cancel" and "Do it!" (shown upper-case) | mismatch |
| 8 | "The filter was deleted successfully.", back to Projects | Toast "Success" / "The filter was deleted successfully."; URL `/projects` | match |
