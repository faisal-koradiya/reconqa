<!-- file: cases.md -->
# Test cases: vikunja-kanban-buckets-followup-3

App: http://127.0.0.1:3456 (user `labuser`). Executed in the browser on 2026-12-19.

Setup: new project "QA Kanban counts" (id 2) with default buckets To-Do, Doing, Done.
Done was given limit 3. "Doing" (second from left) was made the default bucket via the API.

Criteria 7 and 8 say "as agreed for the open question in follow-up 1". Follow-up 1 is not in the repo.
I used `answers.md` as the agreement: a List-view task goes to the bucket marked "Default bucket", even if it is not first.
Existing tasks stay put when the default changes. Done is not used unless it is the default.
**Please confirm that `answers.md` is the follow-up 1 decision.**

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| 1 | 1 | Open Settings → General, find the checkbox | "Always show task count on Kanban buckets" is in "Appearance & Behavior" | It is in that section, unchecked by default | Pass |
| 2 | 2 | Tick the checkbox, press Save | Toast "The settings were successfully updated." | Toast "Success – The settings were successfully updated." | Pass |
| 3 | 3 | Setting on, open Board | Buckets without a limit show their count; empty bucket shows 0 | To-Do "0", Doing "0" (later "1") | Pass |
| 4 | 4 | Untick, Save, open Board | No number on buckets without a limit | To-Do and Doing show title only | Pass |
| 5 | 5 | Done has limit 3; check with setting on and off | Shows "0/3" both ways | "Done 0/3" with setting on and off | Pass (see Not covered) |
| 6 | 6 | Setting on, Save, reload Settings | Still checked | Checked after reload | Pass |
| 7 | 7 | Doing (2nd) is default; add "Task A" in List view; open Board | Task A in Doing (per answers.md) | Task A in Doing; Doing count 1 | Pass |
| 8 | 8 | Make To-Do (1st) default; add "Task B" in List view; open Board | Task B in To-Do; Task A stays in Doing | Task B in To-Do; Task A still in Doing | Pass |
| 9 | 9 | Check the add button of an empty bucket and of a bucket with a task | "Add a task" / "Add another task" | Empty: "Add a task". With a task: "Add another task". The page shows them in capitals; the DOM text is as specified | Pass |

## Mismatches

None found against the ticket. The only open point is the follow-up 1 reference above.

## Observations (not ticket mismatches)

- The board has a trailing `.bucket` element with no header or tasks, probably the "new bucket" column. Not checked further.
- Updating a bucket through the API without `position` set its position to 0 and moved it to the far left. I did this during setup and restored the positions. I did not check whether the UI does the same.

## Not covered

- A limited bucket with a non-zero count. I only saw "0/3".
- A default bucket that is also Done.
- Moving tasks by drag and drop.
