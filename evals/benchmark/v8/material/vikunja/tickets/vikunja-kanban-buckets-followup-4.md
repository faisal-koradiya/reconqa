# Kanban board: adding tasks to a bucket and reaching a limit

**User story:** As a team member who works on the board every day, I want adding tasks and hitting limits to behave predictably, so that I can trust the numbers in the bucket headers.

**Where:** Project → Board (Kanban) view → bucket header, "Add a task" button; Project → List view.

## Acceptance criteria

1. Clicking "Add a task" in a bucket opens a field with the placeholder "Enter the new task title…".
2. A task added this way appears at the bottom of its bucket, below the tasks that were added earlier.
3. When a bucket with a limit of 2 holds two tasks, its header shows "2/2" and "Limit reached", and the add button can no longer be used.
4. After the page is reloaded, that bucket still shows that it is full.
5. A task added in the List view and then looked up on the board is in the same bucket after a reload.
6. A task added in the List view lands at the top of the bucket, above older tasks, as agreed for the open question in follow-up 1.
7. When another bucket than the first one is the default bucket, the first bucket gets none of the tasks added in the List view, as agreed for the open question in follow-up 1.
8. Ticking a task as done in the List view moves it into the bucket that is marked as Done bucket.
9. Tasks that were added in a bucket and then moved to another one by the deletion of their bucket keep their numbers (#1, #2 ...).
