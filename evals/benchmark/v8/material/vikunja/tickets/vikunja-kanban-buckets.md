# Kanban board: creating, renaming and limiting buckets

**User story:** As a project member who plans work on a board, I want to add, rename and limit the buckets of a project's Kanban board, so that the columns match how my team works.

**Where:** Project → Board (Kanban) view → bucket header and its three-dot options menu.

## Acceptance criteria

1. The board of a project that was just opened for the first time shows three buckets named "To-Do", "Doing" and "Done", in that order.
2. Each bucket has a three-dot menu with the entries Limit, Done bucket, Default bucket, Collapse this bucket and Delete, in that order.
3. A "Create a bucket" button sits after the last bucket; it opens a title field, and after typing a title and pressing Enter the new bucket appears after the last one.
4. Pressing Enter in that title field while it is empty creates nothing.
5. Two buckets on the same board can have the same name.
6. Clicking a bucket title, typing a new name and pressing Enter renames the bucket, and the new name is still there after reloading the page.
7. After a limit of 2 is saved for a bucket, the message "The bucket limit has been saved successfully." is shown.
8. With a limit of 2 and no tasks in the bucket, the header shows "0/2" and the menu entry reads "Limit: 2"; when the limit is later set back to 0, the menu entry reads "Limit: 0".
9. Setting a limit that is lower than the number of tasks already in the bucket is refused with an error, and the old limit stays.
