<!-- file: cases.md -->
# Manual test cases: Kanban buckets (ticket: vikunja-kanban-buckets.md)

Tested against http://127.0.0.1:3456 (Vikunja test copy, user "labuser").
Expected results below are what the app showed, copied from the screen. Where the ticket says something different, see "Ticket vs app differences".

Common setup ("Fresh board"): Create a project through /projects/new: Title `qa-board-<n>` → press Enter (toast: "The project was successfully created."). Open the **Kanban** tab of the project view (tabs: List, Gantt, Table, Kanban).

## TC-01 Default buckets on a new project (AC1)
Preconditions: Fresh board, never opened on Kanban before.
Steps: 1. Open the Kanban tab.
Expected: Three buckets in order: "To-Do", "Doing", "Done". "Done" has a green check mark icon before its title. Each bucket has an "Add a task" button, and a "Create a bucket" button follows the last bucket.

## TC-02 Bucket menu entries (AC2)
Preconditions: Fresh board.
Steps: 1. Click "Bucket options" (three dots) on "To-Do".
Expected: Menu entries in order: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete".
Note: the first entry is not "Limit" alone (see D-2).

## TC-03 Create a bucket with Enter (AC3)
Preconditions: Fresh board.
Steps: 1. Click "Create a bucket". 2. A field with placeholder "Enter the new bucket title…" appears. Type `qa-new`, press Enter. 3. Reload the page.
Expected: Bucket "qa-new" appears after "Done" (4th). The title field stays open and focused for another entry. After reload it is still 4th.

## TC-04 Empty title creates nothing (AC4)
Preconditions: Fresh board.
Steps: 1. Click "Create a bucket". 2. Without typing, press Enter. 3. Reload.
Expected: No bucket added (still To-Do, Doing, Done); the title field stays open. No toast seen.

## TC-05 Duplicate bucket names (AC5)
Preconditions: Fresh board.
Steps: 1. Click "Create a bucket", type `qa-dup`, Enter. 2. In the same field type `qa-dup`, Enter. 3. Reload.
Expected: Two buckets named "qa-dup" exist after "Done"; no error.

## TC-06 Rename a bucket (AC6)
Preconditions: Fresh board with a bucket `qa-dup` (TC-05 step 1).
Steps: 1. Click the title "qa-dup". 2. Select all (Ctrl+A), type `qa-renamed`, press Enter. 3. Reload.
Expected: Title shows "qa-renamed" before and after the reload.

## TC-07 Save limit 2: message (AC7)
Preconditions: Fresh board.
Steps: 1. "Bucket options" on "To-Do" → "Limit: Not set". 2. A number field (shows 0) with a save button appears. Enter 2, press Enter.
Expected: Toast "Success" / "The bucket limit been saved successfully." (no "has"). See D-1.

## TC-08 Limit display 0/2 and entry text (AC8)
Preconditions: Fresh board, "To-Do" empty.
Steps: 1. Set the To-Do limit to 2 (TC-07). 2. Look at the header, then open the menu. 3. Set the limit to 0. 4. Open the menu.
Expected: Step 2: header shows "0/2", menu entry "Limit: 2". Step 4: the "0/2" indicator is gone and the entry reads "Limit: Not set" (not "Limit: 0"). See D-3.

## TC-09 Limit lower than task count (AC9)
Preconditions: Fresh board. In To-Do add tasks `qa-task1`, `qa-task2` ("Add a task" → type title → Enter). Set To-Do limit to 3.
Steps: 1. Menu → "Limit: 3" → enter 1, Enter. 2. Reload.
Expected: No error. The limit is saved: header shows "2/1" in red with a red icon and the text "Limit reached" (after reload); menu entry "Limit: 1"; the "Add another task" button is disabled. See D-4.

## TC-10 Negative limit (exploratory, no AC)
Preconditions: Fresh board.
Steps: 1. Menu on "To-Do" → "Limit: Not set" → enter -1, Enter. 2. Re-open the menu.
Expected: Entry still reads "Limit: Not set". No toast was observed (it may have vanished before the screenshot).

## Ticket vs app differences
| # | AC | Ticket says | App does |
|---|----|-------------|----------|
| D-1 | 7 | Message "The bucket limit has been saved successfully." | Message is "The bucket limit been saved successfully." (missing "has") |
| D-2 | 2 | First menu entry "Limit" | Entry reads "Limit: Not set" when no limit is set (and "Limit: 2" etc. when set) |
| D-3 | 8 | After setting the limit back to 0 the entry reads "Limit: 0" | Entry reads "Limit: Not set" |
| D-4 | 9 | A limit lower than the task count is refused with an error, old limit stays | Accepted without error; limit 1 saved with 2 tasks, header "2/1", persists after reload |

AC1, AC3, AC4, AC5, AC6 and the 0/2 part of AC8 match the app. AC2 matches in the order and in the names of the last four entries.

## Not checked
- Whether the empty-title Enter (AC4) shows a message: none seen, not examined further.
- The toast for a negative limit (TC-10): not captured.
- The other three menu entries' behaviour (Done bucket, Default bucket, Collapse this bucket, Delete) and the "Done" bucket's tick: outside the ticket's criteria, not exercised.
- Limits on large or decimal numbers, and drag/drop of tasks into a full bucket: not in the ticket, not tried.
- "Opened for the first time" in AC1: only tested on a freshly created project.
- Permissions of other roles (read-only members): no such user available.

## Test data cleanup
Created: project "qa-board" (id 2) with tasks qa-task1, qa-task2 and buckets qa-renamed, qa-dup. Deleted via the project's delete dialog and then "Delete forever" in Trash → Projects; the trash then showed "There are no projects in the trash." Nothing left over. I did not touch the existing "Inbox" project.
