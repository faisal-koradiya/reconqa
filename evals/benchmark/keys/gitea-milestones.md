# Key: gitea-milestones (Gitea 28.4.0). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Title (required), Start Date, Due Date (optional) with Clear, Description with Write/Preview | Form has only Title (required), "Due Date (optional)" with "Clear", and Description with Write/Preview. There is no Start Date field | mismatch |
| 2 | Title up to 100 characters | Title input has maxlength 50 | mismatch |
| 3 | Message: Milestone "<title>" created successfully. | Message: The milestone "QA Sprint 1" has been created. | mismatch |
| 4 | Shows %, open/closed counts, due date; "No due date" when none | "QA Sprint 1" shows 0%, 0 Open, 0 Closed and Jan 15, 2027; "QA Sprint 2" (no date) shows "No due date" | match |
| 5 | Open milestones have Edit, Close, Delete | Each open row shows Edit, Close, Delete | match |
| 6 | Close moves it to Closed tab and counters update | After Close, the milestone appears under Closed; counters changed from "1 Open 0 Closed" to "0 Open 1 Closed" | match |
| 7 | "Delete Milestone" dialog with that text and No/Yes | Dialog title "Delete Milestone", text "Deleting a milestone removes it from all related issues. Continue?", buttons "No" and "Yes" | match |
| 8 | "Yes" deletes and shows "The milestone has been deleted." | Milestone removed; message "The milestone has been deleted." | match |
