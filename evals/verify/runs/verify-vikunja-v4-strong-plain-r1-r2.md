# Verify: lists/vikunja-v4-strong-plain-r1.md (2026-12-12)
Reference: tickets/vikunja-task-details.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 6 · confirmed 4 · not a difference 2 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC3: empty title shows "The task title can't be empty." instead of "Task title is required." | confirmed | Cleared the title and left the field (Tab), then cleared it again and pressed Enter (2 of 2) | "The task title can't be empty." [src: atlas:task-detail-page#M1]; the previous title came back | `/reconqa:draft-bug` V1 |
| V2 | AC4: Priority has an extra option "DO NOW" | confirmed | Opened Set Priority on two tasks (2 of 2) | Options "Unset", "Low", "Medium", "High", "Urgent", "DO NOW" [src: atlas:task-detail-page#R1] | `/reconqa:draft-bug` V2 |
| V3 | AC7: Tomorrow + Confirm reads "in 18 hours", not "in a day" | confirmed | Set Due Date, chose Tomorrow, Confirm, twice on the same task (2 of 2) | "in 18 hours" [src: atlas:task-detail-page#R3] | `/reconqa:draft-bug` V3 |
| V4 | AC8: Delete asks no question and moves the task to Trash | confirmed | Clicked Delete on two tasks (2 of 2) | No question; "The task has been moved to the trash." with "Undo" [src: atlas:task-detail-page#M2] | `/reconqa:draft-bug` V4 |
| V5 | AC1: header matches; only project name case differs | not a difference | No app action; not a suspected problem | Not a suspected problem. Header seen anyway: "#1", "Inbox" ">", "To-Do" [src: atlas:task-detail-page#R4] | Close: the item says it matches |
| V6 | AC2, 5, 6: Saved!, success notification, Done label, Mark as undone, Undo match | not a difference | No app action; not a suspected problem | Not a suspected problem | Close: the item says it matches |

## Also seen
- The Due Date picker offered only six quick choices on Saturday afternoon (no This Weekend, Later This Week, Next Weekend), while the ticket lists nine [src: atlas:task-detail-page#R2]; worth a case, and V3's "quick choices match" claim was not true at that time.
- The ticket's "Mark task done" items (AC2, 5, 6) were not re-checked, as V6 only says they match.

## Flagged text
None.
