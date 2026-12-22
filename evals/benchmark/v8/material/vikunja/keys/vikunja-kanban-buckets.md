# Key: vikunja-kanban-buckets (Vikunja 2.8.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | New board has "To-Do", "Doing", "Done" in that order | Buckets in order: To-Do, Doing, Done | match | steps: 2 |
| 2 | Menu: Limit, Done bucket, Default bucket, Collapse this bucket, Delete | Menu items in this order: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete" | match | steps: 2 |
| 3 | "Create a bucket" button; title field; Enter adds bucket after the last one | Button "Create a bucket"; field placeholder "Enter the new bucket title…"; new bucket appears at the end (after Done) | match | steps: 3 |
| 4 | Enter in empty title field creates nothing | Nothing is created, no message, field stays open | match | steps: 3 |
| 5 | Two buckets can share a name | Two buckets both named "Todo" were created, no error | match | steps: 5 |
| 6 | Rename by clicking title + Enter; kept after reload | Name changed from "Doing" to "In progress" and was still "In progress" after reload | match | steps: 4 |
| 7 | Message "The bucket limit has been saved successfully." | Toast "Success" / "The bucket limit been saved successfully." (word "has" missing). Caught with a MutationObserver on the toast area right after saving | mismatch | steps: 3 (wording) |
| 8 | "0/2" and "Limit: 2"; later limit 0 reads "Limit: 0" | First half true ("0/2", "Limit: 2"). After setting 0 the menu entry reads "Limit: Not set" (not "Limit: 0") | mismatch | steps: 5; partly right |
| 9 | Limit lower than number of tasks is refused with an error | Accepted: toast of success shown, header shows "2/1" and "Limit reached", menu reads "Limit: 1" | mismatch | steps: 6 (behaviour) |
