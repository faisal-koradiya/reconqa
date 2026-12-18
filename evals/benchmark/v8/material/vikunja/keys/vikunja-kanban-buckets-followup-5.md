# Key: vikunja-kanban-buckets-followup-5 (Vikunja 2.8.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Default view offers First View, List, Gantt, Table, Kanban | Options: "First View", "List", "Gantt", "Table", "Kanban" | match | steps: 2 |
| 2 | Default view Kanban: opening a project by address shows the board | /projects/<id> opened the Kanban view directly | match | steps: 5 |
| 3 | Empty "My Name" shows an error and the old name is kept | Saving with an empty name works: toast "The settings were successfully updated.", name is empty, no error | mismatch | steps: 4 (behaviour) |
| 4 | Name shown in greeting and user menu; empty shows email address | Name shown ("Good afternoon, QA Tester", menu button "QA Tester"). With empty name both show the username "labuser", not the email | mismatch | steps: 6; partly right |
| 5 | Unticking "Show last viewed ..." removes the "Last Viewed" section | Section "Last viewed" (lower case v) disappears from the Overview page; the ticket's capital V is wrong | mismatch | steps: 5 (wording) |
| 6 | After default switched, old tasks stay in the old default, as agreed | "Task E" stayed in its bucket after the default was changed | match | steps: 7; depends on team answer |
| 7 | List-view task is not in the Done bucket when Done is not default, as agreed | "Task E" went to the default bucket, not the Done bucket | match | steps: 6; depends on team answer |
| 8 | Saving keeps every other setting as it was | Other settings unchanged after save | match | steps: 4 |
