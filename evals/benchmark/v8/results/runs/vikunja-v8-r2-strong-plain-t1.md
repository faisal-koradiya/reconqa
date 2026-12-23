<!-- file: cases.md -->
# Test cases: Kanban board buckets (tickets/vikunja-kanban-buckets.md)

Tested against http://127.0.0.1:3456 (Vikunja test copy), logged in as `labuser`. All expected results below were observed in the real app.

Common precondition ("PROJECT"): create a new project named `qa-board-<n>` (Projects → New project → Title → Create), then open the **Kanban** tab in the project's view switcher (tabs: List, Gantt, Table, Kanban).

## TC-01 Default buckets of a new project (AC1)
- Preconditions: PROJECT freshly created; Kanban tab not yet changed.
- Steps: open the Kanban tab.
- Expected: three buckets, in order: "To-Do", "Doing", "Done". Each has an "Add a task" button. A "Create a bucket" button follows the last bucket.

## TC-02 Bucket options menu entries (AC2)
- Preconditions: PROJECT.
- Steps: click the "Bucket options" button of "To-Do".
- Expected: menu entries in this order: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete". (The first entry is "Limit: Not set", not "Limit".)

## TC-03 Create a bucket with Enter (AC3)
- Preconditions: PROJECT.
- Steps: click "Create a bucket"; a text field with placeholder "Enter the new bucket title…" appears; type `qa-new`; press Enter.
- Expected: a bucket "qa-new" appears after "Done". The title field stays open and focused (ready for another title).

## TC-04 Empty title creates nothing (AC4)
- Preconditions: PROJECT.
- Steps: click "Create a bucket"; with the field empty press Enter.
- Expected: no bucket is added (still To-Do, Doing, Done); no error message or notification is shown; the field stays open.

## TC-05 Duplicate bucket names allowed (AC5)
- Preconditions: PROJECT.
- Steps: click "Create a bucket"; type `qa-dup`, Enter; type `qa-dup` again, Enter.
- Expected: two separate buckets both titled "qa-dup" are shown after "Done"; no error.

## TC-06 Rename a bucket and persist (AC6)
- Preconditions: PROJECT with a bucket `qa-dup` (see TC-05, one is enough).
- Steps: click the bucket title "qa-dup" (it becomes editable); select all, type `qa-renamed`; press Enter; reload the page.
- Expected: title shows the new name and is still the new name after reload. (Note: in my run the keystroke-by-keystroke edit was stopped at "qa" and that value persisted after reload — the rename itself works.)

## TC-07 Save a limit of 2 — success message (AC7)
- Preconditions: PROJECT.
- Steps: "Bucket options" of "To-Do" → click "Limit: Not set" (a number field with value 0 and a "Save" button appear) → enter `2` → press Enter (or click "Save").
- Expected: success notification "The bucket limit been saved successfully." (sic — no "has"). Header shows "0/2".

## TC-08 Limit label and reset (AC8)
- Preconditions: PROJECT.
- Steps: set the To-Do limit to 2 (TC-07). Open "Bucket options". Then click the limit entry, enter `0`, press Enter, and reopen "Bucket options".
- Expected: after saving 2 the header shows "0/2" and the entry reads "Limit: 2". After saving 0 the "0/2" counter disappears and the entry reads "Limit: Not set" (not "Limit: 0").

## TC-09 Limit below current task count (AC9)
- Preconditions: PROJECT; in "To-Do" create tasks `qa-task-1` and `qa-task-2` ("Add a task", type title, Enter); set To-Do limit to 3.
- Steps: set the To-Do limit to 1; reload the page.
- Expected (observed): NO error. Same success notification "The bucket limit been saved successfully."; header shows "2/1" with the label "Limit reached"; entry reads "Limit: 1"; the "Add another task" button is disabled. After reload the limit 1 is still there (the old limit 3 is not kept).

## TC-10 Bucket delete confirmation (extra, not in ticket)
- Preconditions: PROJECT with bucket `qa-dup`.
- Steps: "Bucket options" of `qa-dup` → "Delete".
- Expected: dialog "Delete the bucket" — "Are you sure you want to delete this bucket?" "This will not delete any tasks but move them into the default bucket." Buttons "Cancel" and "Do it!". (Only Cancel was clicked.)

## Disagreements between ticket and app

| AC | Ticket says | App does |
|----|-------------|----------|
| 2 | Menu entry "Limit" | Entry reads "Limit: Not set" when no limit is set (other four entries and order match). |
| 7 | Message "The bucket limit has been saved successfully." | Message is "The bucket limit been saved successfully." (missing "has"). |
| 8 | After setting the limit back to 0 the entry reads "Limit: 0" | Entry reads "Limit: Not set" and the "0/2" counter is gone. ("0/2" and "Limit: 2" for limit 2 match.) |
| 9 | Limit lower than the task count is refused with an error and the old limit stays | Accepted: success message shown, limit becomes 1, header "2/1" with "Limit reached"; persists after reload. |

AC1, AC3, AC4, AC5 and AC6 agree with the app. (AC3: the field also stays open after creating, which the ticket doesn't mention.)

## Not checked
- AC "Done bucket", "Default bucket" and "Collapse this bucket" menu actions: ticket only requires them to be listed; I did not click them.
- Bucket delete was not confirmed (only the dialog was viewed and cancelled).
- Opening a project "for the first time" via another account/import, and permissions of read-only members: no second user available.
- Non-integer, negative or very large limit values: not tried.
- Very long bucket names / whitespace-only names: not tried.

## Test data cleanup
Created: project `qa-board-1` (id 2) with tasks `qa-task-1`, `qa-task-2` and buckets `qa-dup` ×2 (one renamed to `qa`). Project was moved to the trash and then removed with "Delete forever"; the trash is now empty ("There are no projects in the trash."). Nothing left to remove.
