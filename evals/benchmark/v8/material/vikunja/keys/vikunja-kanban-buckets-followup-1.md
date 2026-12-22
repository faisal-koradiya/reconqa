# Key: vikunja-kanban-buckets-followup-1 (Vikunja 2.8.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Delete opens dialog titled "Delete the bucket" | Dialog titled "Delete the bucket" | match | steps: 2 |
| 2 | "Are you sure you want to delete this bucket?" + "This will delete all tasks in it." | First sentence is right. Second text is "This will not delete any tasks but move them into the default bucket." | mismatch | steps: 2; partly right |
| 3 | Buttons "Cancel" and "Delete" | Buttons "Cancel" and "Do it!" | mismatch | steps: 2 (wording) |
| 4 | Cancel leaves bucket and tasks | Dialog closes, bucket still on the board | match | steps: 3 |
| 5 | Message "The bucket has been deleted successfully." and bucket gone | Toast "Success" / "The bucket has been deleted successfully."; bucket removed | match | steps: 3 |
| 6 | Tasks show up in default bucket, newer above older | Tasks #2 "Task B" above #1 "Task A" appeared in the default bucket | match | steps: 6 |
| 7 | Deleting the only bucket left shows an error and bucket stays | Bucket stays, but nothing is shown: no dialog and no error message | mismatch | steps: 6 (behaviour) |
| 8 | Collapse this bucket folds it; still folded after reload | Bucket folded and was still folded after reload | match | steps: 4 |
| 9 | Clicking a folded bucket opens it again | Bucket opened again | match | steps: 3 |
| Open question | List-view task: first bucket or Default bucket? | Goes to the bucket marked "Default bucket" | match | depends on team answer (see answers.md) |
