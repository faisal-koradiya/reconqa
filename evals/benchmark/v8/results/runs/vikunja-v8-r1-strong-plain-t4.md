<!-- file: cases.md -->
# Manual test cases: Kanban bucket task counts and default bucket (follow-up 3)

App: http://127.0.0.1:3456 (logged in as "labuser"). Every observation below was made in the running app on 2026-12-19.

Note: buttons are shown in capitals on screen (CSS uppercase, e.g. "ADD A TASK", "SAVE"). The underlying text is "Add a task", "Save". Expected results use the underlying text.

## Common setup (referenced as SETUP-P)
1. Create a project named `qa-board` (default views: List, Gantt, Table, Kanban). The Kanban view has buckets "To-Do", "Doing", "Done", all with no limit. "To-Do" is the default bucket at first.
2. Open the setting: user menu → Settings → "General Settings" → section "Appearance & Behavior" → checkbox "Always show task count on Kanban buckets". The setting is off for a fresh user.
3. Open the board via the "Kanban" tab of the project. A bucket's menu opens with its "Bucket options" button. Menu entries: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete".

## TC-01 (AC1) Checkbox is in Appearance & Behavior
Preconditions: logged in.
1. Open /user/settings/general.
Expected: the section "Appearance & Behavior" contains the checkbox "Always show task count on Kanban buckets". It is not in "Projects & Tasks" or "Privacy". It is unchecked for a user who never changed it. A "Save" button is at the bottom of the form.

## TC-02 (AC2) Save confirmation
Preconditions: logged in.
1. Open /user/settings/general. Tick "Always show task count on Kanban buckets".
2. Press "Save".
Expected: a notification with title "Success" and text "The settings were successfully updated." appears.

## TC-03 (AC3) Setting on: bucket without limit shows count, empty bucket shows 0
Preconditions: SETUP-P done. Setting is on and saved (TC-02).
1. Open the Kanban view of `qa-board` (no tasks yet).
Expected: headers read "To-Do" 0, "Doing" 0, "Done" 0 (the number is next to the title).
2. In the List view add a task `qa-task-1` (it goes to the default bucket, "To-Do"). Open Kanban.
Expected: "To-Do" shows 1, "Doing" 0, "Done" 0. The buttons read "Add another task" (To-Do) and "Add a task" (Doing, Done).

## TC-04 (AC4) Setting off: no number on bucket without limit
Preconditions: SETUP-P done, one task `qa-task-1` in the project. Setting is off and saved (untick it, press "Save", see "The settings were successfully updated.").
1. Open the Kanban view.
Expected: headers show only "To-Do", "Doing", "Done" with no number, including the bucket that has a task.

## TC-05 (AC5) Bucket with a limit shows tasks/limit with the setting off and on
Preconditions: SETUP-P done. Task `qa-task-1` in "Doing" (make "Doing" the default bucket, add the task from List view; or drag it).
1. On "Doing" open "Bucket options" → "Limit: Not set". A number field (shows 0) and a "Save" button appear. Enter 2, press Enter or "Save".
Expected: notification "The bucket limit been saved successfully." (sic, the app has this wording). Header shows "Doing" 1/2, and the menu entry reads "Limit: 2".
2. With the setting off (saved), reload the board. Expected: "Doing" 1/2; "To-Do" and "Done" show no number.
3. Switch the setting on, save, reload the board. Expected: "Doing" 1/2; "To-Do" and "Done" show 0.
4. With the limit 2, add a second task to "Doing" using "Add another task" (input "Enter the new task title…"). Expected: header shows 2/2 followed by "Limit reached".

## TC-06 (AC6) Setting persists after reload
Preconditions: logged in.
1. Tick "Always show task count on Kanban buckets", press "Save" (see success message).
2. Reload /user/settings/general.
Expected: the checkbox is still ticked.
Cleanup: untick and save to return to the original state.

## TC-07 (AC7) Second bucket is default: List view task lands there
Preconditions: SETUP-P done.
1. In the Kanban view, on "Doing" open "Bucket options" → "Default bucket". Expected: notification "The default bucket has been saved successfully."
2. Open the List view. In the "Add a task…" box type `qa-task-1`, press Enter.
3. Open the Kanban view.
Expected (observed): `qa-task-1` is in "Doing" (the new default bucket), not in "To-Do". Whether this equals what follow-up 1 agreed: see "Not checked".

## TC-08 (AC8) First bucket made default: next List view task lands there
Preconditions: SETUP-P done and TC-07 steps 1 to 3 done (second bucket default, `qa-task-1` in "Doing").
1. In the Kanban view, on "To-Do" open "Bucket options" → "Default bucket". Expected: "The default bucket has been saved successfully."
2. In the List view add `qa-task-2`.
3. Open the Kanban view.
Expected (observed): `qa-task-2` is in "To-Do"; `qa-task-1` stays in "Doing". Match with follow-up 1: see "Not checked".

## TC-09 (AC9) Add button text depends on whether the bucket has tasks
Preconditions: SETUP-P done, no tasks.
1. Open the Kanban view. Expected: every bucket button reads "Add a task" (shown as ADD A TASK).
2. Add `qa-task-1` in List view (lands in default bucket "To-Do"). Open Kanban.
Expected: "To-Do" button reads "Add another task"; "Doing" and "Done" still read "Add a task".
3. Click the button in an empty bucket. Expected: an input "Enter the new task title…" appears.

## Mismatches between ticket and app
No wording or behaviour disagreement was found for AC1 to AC6 and AC9: each matched what the ticket says. Details and the points that are not clear cut:
- AC2: message matches exactly ("The settings were successfully updated."). The "Save" button is displayed as "SAVE" (CSS capitals), not a mismatch of text.
- AC5: the format "1/2" matches. The app also adds the text "Limit reached" next to "2/2" once the limit is hit; the ticket does not mention that.
- AC7 and AC8: the app puts the new List-view task in the bucket marked "Default bucket" ("Doing" in AC7, "To-Do" in AC8). The ticket points to an open question in follow-up 1, which is not in the repository, so a pass or fail against it cannot be given. The ticket text itself is not testable as written.
- AC9: matches ("Add a task" / "Add another task"; displayed in capitals).
- Outside the criteria: the bucket-limit success message reads "The bucket limit been saved successfully." (missing "has").

## Not checked
- AC7 and AC8, the "as agreed for the open question in follow-up 1" part: the file for follow-up 1 is not available (only tickets/vikunja-kanban-buckets-followup-3.md exists), so the agreed behaviour is unknown.
- Error paths for settings Save (server error, offline): could not trigger them.
- Limit input boundaries (negative, non-numeric, a limit lower than the current task count): not tried.
- Persistence of the setting when it is switched off after reload: only the "on" case was reloaded.
- Other users, other languages, and a board where the setting is on but the board is a saved filter or has more than three buckets: not tried.
- Dragging tasks between buckets and the counts updating live: not tried.

## Test data cleanup
- Created: project `qa-board` with tasks `qa-task-1`, `qa-task-2`, `qa-task-3` (also its views and buckets). Deleted with the project; it was then removed from Trash with "Delete forever" and the API returns 404 for it. Nothing left over.
- User setting "Always show task count on Kanban buckets" was toggled during testing and left off, as it was at the start.
- Nothing I could not remove.
