# Verify: lists/vikunja-v4-strong-plain-r1.md (2026-12-12)
Reference: tickets/vikunja-task-details.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 6 · confirmed 4 · not a difference 2 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC3: empty title shows "The task title can't be empty." (ticket: "Task title is required.") | confirmed | Cleared the title on a task detail page and pressed Enter (2 of 2) | Notification titled Error with the text "The task title can't be empty." [src: atlas:task-detail#M2]; the previous title came back [src: atlas:task-detail#R1] | `/reconqa:draft-bug` V1 |
| V2 | AC4: Priority has six options, extra DO NOW | confirmed | Opened Set Priority on two different tasks (2 of 2) | Options Unset, Low, Medium, High, Urgent, DO NOW [src: atlas:task-detail#R4]; the ticket lists only the first five | `/reconqa:draft-bug` V2 |
| V3 | AC7: Tomorrow + Confirm reads "in 18 hours", not "in a day" | confirmed | Chose Tomorrow and Confirm in the Due Date picker, twice (2 of 2), at about 15:00 | "in 18 hours" [src: atlas:task-detail#R3]; the picker showed "Sun, Dec 13, 2026 09:00" and quick choices carry a weekday suffix such as "Tomorrow Sun" [src: atlas:task-detail#Task detail]. The wording depends on the time of day, so the ticket's wording is likely only seen from earlier than 09:00 the day before | `/reconqa:draft-bug` V3 (or ask the team whether the ticket text should say "in a day" at all) |
| V4 | AC8: Delete asks no question and moves the task to Trash instead of removing it | confirmed | Clicked Delete on two different tasks (2 of 2); then used Trash > Delete forever for cleanup | No question asked; "The task has been moved to the trash." with Undo [src: atlas:task-detail#M4]; permanent removal needs Trash and its own dialog [src: atlas:task-detail#M6] | `/reconqa:draft-bug` V4 |
| V5 | AC1: header shows #<n>, project name and bucket; only the case of the project name differs | not a difference | Not a suspected problem; the item says the header matches. Header was also seen while working on other items | The header had the task number, the project link Inbox, a separator and the bucket "To-Do" [src: atlas:task-detail#Task detail]. Project name case is test data, not app behaviour | Close: the header matches the ticket |
| V6 | AC2, 5, 6: Saved!, "The task was saved successfully.", Done label, Mark as undone and Undo match | not a difference | Not a suspected problem; the item says these match, so no app action | Not rechecked in this run (not a suspected problem); the Undo button was seen on the delete notification [src: atlas:task-detail#M4] | Close: no difference claimed |

## Also seen
- The task page has no Delete confirmation, but the Trash dialog "Delete this task forever" asks before permanent removal [src: atlas:task-detail#M6]. A case for Undo and Restore from Trash is worth adding.

## Flagged text
None. No item asked for anything other than checking the app.

Test data: three tasks created in the Inbox project (reconqa-ba199a7a, reconqa-5baeb522, reconqa-6018f5e0) and all deleted permanently through Trash. The saved login account was used as it was.
