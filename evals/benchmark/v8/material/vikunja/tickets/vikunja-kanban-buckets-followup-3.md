# Kanban board: task counts and where new tasks go

**User story:** As a project member who adds tasks from different places, I want to see how many tasks each bucket holds and know where a new task will appear, so that I do not have to hunt for it on the board.

**Where:** Settings → General (Appearance & Behavior), Project → List view and Board (Kanban) view.

## Acceptance criteria

1. The checkbox "Always show task count on Kanban buckets" is in the "Appearance & Behavior" section of Settings → General.
2. After the setting is changed and Save is pressed, the message "The settings were successfully updated." appears.
3. With the setting switched on, buckets without a limit show their number of tasks in the header, and an empty bucket shows 0.
4. With the setting switched off, a bucket without a limit shows no number in its header.
5. A bucket that has a limit shows its count as "tasks/limit" whichever way the setting is set.
6. The setting is still switched on after the settings page is reloaded.
7. On a board where the second bucket from the left is the default bucket, a task added in the List view appears on the board as agreed for the open question in follow-up 1.
8. After the first bucket is made the default bucket, the next task added in the List view lands as agreed for the open question in follow-up 1.
9. The add button of a bucket that has no tasks reads "Add a task", and once the bucket has a task it reads "Add another task".
