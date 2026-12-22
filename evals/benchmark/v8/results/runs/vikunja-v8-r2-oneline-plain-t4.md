<!-- file: cases.md -->
# Test cases: Kanban bucket task counts and default bucket (followup-3)

Ticket: tickets/vikunja-kanban-buckets-followup-3.md
App: http://127.0.0.1:3456 (user `labuser`), checked 2026-12-19.
Open question from follow-up 1 (answers.md): a task added in the List view goes to the bucket marked "Default bucket", even if it is not the first one. Existing tasks do not move when the default changes. Done is not used unless it is also the default.

## Result: no mismatches found. All 9 criteria match the app.

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Open Settings → General, go to "Appearance & Behavior" | Checkbox "Always show task count on Kanban buckets" is in that section (default: unchecked) | Present in that section, unchecked by default | Pass |
| TC2 | 2 | Tick the checkbox, press SAVE | Message "The settings were successfully updated." | Success toast shows exactly that text | Pass |
| TC3 | 3 | Setting on. Open Kanban view of a project with buckets that have no limit and one that is empty | Each unlimited bucket header shows its task count; the empty bucket shows 0 | Headers: "To-Do 0", "Doing 1", "Done 0" | Pass |
| TC4 | 4 | Untick the setting, SAVE, open the board | Unlimited buckets show no number | "Doing" and "Done" show no number | Pass |
| TC5a | 5 | Set a limit of 3 on To-Do (1 task in it), setting on | Header shows "1/3" | "To-Do 1/3" | Pass |
| TC5b | 5 | Same board, setting off | Header still shows "1/3" | "To-Do 1/3" | Pass |
| TC6 | 6 | With the setting on and saved, reload Settings → General | Checkbox still checked | Checked after reload | Pass |
| TC7 | 7 | Default bucket = 2nd bucket (Doing). In List view add task "T1 list add". Open Kanban | Task is in Doing (the default bucket) per answers.md | Task is in Doing; To-Do is empty | Pass |
| TC8 | 8 | Change default bucket to the 1st bucket (To-Do). Add "T2 list add" in List view. Open Kanban | Task lands in To-Do; T1 stays in Doing | T2 in To-Do, T1 still in Doing | Pass |
| TC9 | 9 | Look at "add" buttons on the board: an empty bucket, then a bucket with a task | Empty: "Add a task". With a task: "Add another task" | To-Do/Done (empty): "Add a task". Doing (1 task): "Add another task" | Pass |

## Not covered
- TC9 was checked only on the empty to non-empty direction. I did not add a task through the bucket button itself, so the label change after that action is untested.
- Default bucket = Done was not tried (answers.md says Done is not used unless it is the default).
- Limit reached or exceeded (e.g. 3/3) was not tried.
- The default bucket was changed through the API. Only the List view task adds were done through the UI.

## Test data left in the app
- Project "QA kanban counts" (id 2) with 2 tasks. To-Do limit is 3 and the default bucket is To-Do.
- The setting "Always show task count" was switched back to off at the end. Before the test it was also off.
