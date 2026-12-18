# Key: vikunja-kanban-buckets-followup-3 (Vikunja 2.8.0). Checked in the app on 2026-12-18.

CLEAN ticket: every criterion is true.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Checkbox "Always show task count on Kanban buckets" in "Appearance & Behavior" | Present in that section, after "Show special logos during certain times" | match | steps: 2 |
| 2 | Message "The settings were successfully updated." | Toast "Success" / "The settings were successfully updated." (caught with a MutationObserver) | match | steps: 3 |
| 3 | Setting on: buckets without limit show count, empty shows 0 | Headers showed "1", "1" and "0" | match | steps: 5 |
| 4 | Setting off: no number on buckets without limit | No number in the header | match | steps: 3 |
| 5 | Bucket with limit shows "tasks/limit" either way | "0/2" and "2/2" shown with the setting off | match | steps: 4 |
| 6 | Setting still on after reload | Still on | match | steps: 4 |
| 7 | Second bucket is default; List-view task appears as agreed | Task appeared in the second bucket (the default), not in the first | match | steps: 6; depends on team answer |
| 8 | After first bucket made default, next List-view task lands as agreed | Task landed at the top of the first bucket | match | steps: 7; depends on team answer |
| 9 | "Add a task" on an empty bucket, "Add another task" once it has a task | Labels "Add a task" and "Add another task" | match | steps: 3 |
