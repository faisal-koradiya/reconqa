<!-- file: cases.md -->
# Manual test cases: Kanban bucket task counts and default bucket (vikunja-kanban-buckets-followup-3)

App: http://127.0.0.1:3456 (logged in as `labuser`). All observations below were made in the real app on 2026-12-19.

## Common test data (create in each case that needs it)
- Project `qa-kanban`, created with the default views (List, Gantt, Table, Kanban). The Kanban view has the buckets "To-Do", "Doing", "Done" (left to right), and "To-Do" is the default bucket.
- The setting is at Settings → General → "Appearance & Behavior" → checkbox "Always show task count on Kanban buckets". It is off by default.
- The Save button on the settings page shows as "SAVE".

## Cases

### TC-01 (AC1) The checkbox is in "Appearance & Behavior"
Preconditions: none.
1. Open Settings → General (/user/settings/general).
2. Find the section titled "Appearance & Behavior".
Expected: the section contains the checkbox "Always show task count on Kanban buckets" (after "Show special logos during certain times", before "Background brightness"). It is not checked on a fresh account.

### TC-02 (AC2) Save message
Preconditions: none.
1. Open Settings → General.
2. Click the checkbox "Always show task count on Kanban buckets" (change its state).
3. Click "SAVE".
Expected: a notification with the heading "Success" and the text "The settings were successfully updated." appears. Repeat once with the box going from on to off; same message.

### TC-03 (AC3) Setting on: buckets without a limit show their count; empty bucket shows 0
Preconditions: project `qa-kanban`; task `qa-task-one` in "To-Do"; "Done" is empty; setting switched on and saved.
1. Open the Kanban view of `qa-kanban`.
Expected: header "To-Do" shows `1`; header "Done" shows `0`; "Doing" (empty, no limit) shows `0`.

### TC-04 (AC4) Setting off: no number on a bucket without a limit
Preconditions: project `qa-kanban`; task `qa-task-one` in "To-Do"; setting switched off and saved.
1. Open the Kanban view.
Expected: headers "To-Do", "Doing", "Done" show only the title, with no number (also not on an empty bucket).

### TC-05 (AC5) Bucket with a limit shows "tasks/limit" in both settings
Preconditions: project `qa-kanban`; bucket "Doing" has limit 3 (bucket options → "Limit: 3"); task `qa-task-one` in "Doing".
1. With the setting off, open the Kanban view. Expected: "Doing" header shows `1/3`.
2. Switch the setting on, save, reopen the board. Expected: "Doing" header still shows `1/3`; "To-Do" and "Done" show plain numbers.
3. With "Doing" empty: expected `0/3` (seen with the setting off).

### TC-06 (AC6) Setting persists after reload
Preconditions: none.
1. Open Settings → General, check "Always show task count on Kanban buckets", click "SAVE".
2. Reload the page (F5).
Expected: the checkbox is still checked. Cleanup: uncheck and save to restore the original state.

### TC-07 (AC7) Default bucket is the second bucket: List-view task location
Preconditions: project `qa-kanban`; on the Kanban view open "Bucket options" on "Doing" and click "Default bucket" (message "The default bucket has been saved successfully.").
1. Open the List view; in "Add a task…" type `qa-task-one` and press Enter.
2. Open the Kanban view.
Expected (observed): `qa-task-one` is in "Doing" (the default bucket), button of "Doing" reads "Add another task". The ticket's reference text, "as agreed for follow-up 1", could not be compared (see Not checked).

### TC-08 (AC8) First bucket made default: next List-view task
Preconditions: project `qa-kanban`; "Doing" is default and has `qa-task-one`.
1. Kanban view → "Bucket options" on "To-Do" → "Default bucket".
2. List view → add `qa-task-two`.
3. Kanban view.
Expected (observed): `qa-task-two` is in "To-Do"; `qa-task-one` stays in "Doing". The agreed result from follow-up 1 could not be compared (see Not checked).

### TC-09 (AC9) Add button text
Preconditions: project `qa-kanban` with all three buckets empty.
1. Open the Kanban view. Expected: each bucket's button reads "Add a task" (displayed in capitals in the UI).
2. Add a task to "To-Do" (e.g. `qa-task-two` via List view with "To-Do" as default).
Expected: the "To-Do" button reads "Add another task"; empty buckets still read "Add a task". Other buckets' text is unchanged.

## Disagreements between the ticket and the app
- AC7 and AC8: the ticket refers to "the open question in follow-up 1", which is not part of this ticket and could not be found, so the expected placement is undefined in the ticket. The app places the task in the current default bucket (AC7: second bucket "Doing"; AC8: first bucket "To-Do"). Treat as an ambiguity in the ticket, not a confirmed bug.
- AC2: the ticket says "Save"; the button on screen reads "SAVE" (capitals). It also did not appear in the page snapshot until the checkbox was changed. Minor wording difference.
- AC9: the ticket says "Add a task" / "Add another task"; the buttons display in capitals ("ADD A TASK") because of styling. The underlying text matches the ticket.
- AC3: matches, with one extra: an empty bucket with no limit shows 0 as the ticket says; no disagreement found.
- AC1, AC4, AC5, AC6: no disagreement found.

## Not checked
- Follow-up 1 (open question on where a List-view task should appear): the document is not available, so the "agreed" result for AC7/AC8 was not verified.
- Whether the "Add a task" button changes text immediately after adding a task without reloading the board: tested only after reloading.
- Behaviour when a bucket reaches or exceeds its limit; not in the criteria.
- The Save button with an unchanged form (when it appears): not investigated.
- Other users / permissions, and browsers other than the one driven here.
- Other Kanban views of existing projects (only `qa-kanban` was used).

## Test data cleanup
- Project `qa-kanban` (with its tasks `qa-task-one`, `qa-task-two`, and bucket changes) was deleted; the project list afterwards contains only "Inbox".
- The setting "Always show task count on Kanban buckets" was restored to off (original state).
- Nothing left behind that I could not remove. (A deleted project may remain in the Trash view only if the app keeps it there; the project list no longer shows it.)
