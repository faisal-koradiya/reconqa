# Kanban board: deleting and collapsing buckets

**User story:** As a project member, I want to remove or fold away buckets I no longer need, so that the board stays tidy without losing any tasks.

**Where:** Project → Board (Kanban) view → bucket three-dot menu → Delete / Collapse this bucket.

## Acceptance criteria

1. Choosing Delete in the bucket menu opens a confirmation dialog titled "Delete the bucket".
2. The dialog asks "Are you sure you want to delete this bucket?" and then says "This will delete all tasks in it."
3. The dialog has two buttons, "Cancel" and "Delete".
4. Cancel closes the dialog and leaves the bucket and its tasks as they were.
5. After the deletion is confirmed, the message "The bucket has been deleted successfully." is shown and the bucket is gone from the board.
6. The tasks of a deleted bucket show up in the default bucket, with the newer task still above the older one.
7. Trying to delete the only bucket that is left shows an error message and the bucket stays.
8. "Collapse this bucket" folds the bucket, and it is still folded after the page is reloaded.
9. Clicking a folded bucket opens it again.

Open question: When a task is added from the project's List view, should it land in the first bucket from the left, or in the bucket that was marked as "Default bucket"?
