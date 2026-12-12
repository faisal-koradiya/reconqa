
| AC | Ticket says | App does |
|----|-------------|----------|
| 3 | Message "Task title is required." is shown | Notification "Error" / "The task title can't be empty." The previous title does come back. |
| 4 | Exactly Unset, Low, Medium, High, Urgent | Six options: Unset, Low, Medium, High, Urgent, **DO NOW**. |
| 7 | After Tomorrow + Confirm the field reads "in a day" | It reads "in 18 hours" (seen at about 15:00; tomorrow at about 09:00). The quick choices, Clear and Confirm do match, but each quick choice also shows a weekday suffix (e.g. "TomorrowThu"). |
| 8 | Asks "Are you sure you want to delete this task?" and removes the task for good | No question is asked. The task is moved to the Trash (30 days, can be restored) and shows "The task has been moved to the trash." with Undo. Permanent removal needs Trash > "Delete forever" and its own dialog. |
| 1 | Header shows "#<n>", project name "QA-Tasks >", bucket | Matches (a "#1" button, "qa-Tasks" link, ">", "To-Do"). Only the project name's case differs, because the ticket says to name it `QA-…` and this run used `qa-`. |
| 2, 5, 6 | "Saved!", "The task was saved successfully.", "Done" label, "Mark as undone", "Undo" | Match what was seen. "Saved!" is only visible for about a second. |

