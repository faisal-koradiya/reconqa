<!-- file: cases.md -->
# Test cases: vikunja-kanban-buckets-followup-5

App: http://127.0.0.1:3456 (user `labuser`, project 1 "Inbox", Kanban view id 4, buckets To-Do=1 / Doing=2 / Done=3; default bucket 1, done bucket 3)

## Test cases and results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Settings → General, open "Default view" | Options: First View, List, Gantt, Table, Kanban | Exactly those five options | PASS |
| TC2 | 2 | Save Default view = Kanban, then open `/projects/1` | Kanban board shown right away | Redirected to `/projects/1/4` (Kanban view) | PASS |
| TC3 | 3 | Saved name "Lab Tester", then cleared "My Name" and saved | Error shown, old name kept | **Success toast "The settings were successfully updated."; name is now empty (the old name was lost)** | **FAIL** |
| TC4a | 4 | Save name "Lab Tester", open Overview and look at the top bar | Greeting and user menu show the name | Greeting "Let's focus, Lab Tester"; user menu "Lab Tester" | PASS |
| TC4b | 4 | With the name empty, look at the Overview greeting and the user menu | Email address shown | **User menu shows the username "labuser", not the email.** The Overview greeting was not checked while the name was empty. | **FAIL** (user menu; see note 2) |
| TC5 | 5 | Untick "Show last viewed projects on the overview page", save, open Overview | No "Last Viewed" section | `show_last_viewed:false` saved; no section shown. The section was never visible beforehand (no viewed projects), so this is weak evidence. | PASS (weak) |
| TC6 | 6 | Create a task (lands in To-Do, bucket 1). Switch Kanban default bucket to Doing (bucket 2). Reload buckets. | The task stays in To-Do | The task stayed in bucket 1 | PASS |
| TC7 | 7 | With the default bucket = Doing (Done is not the default), add a task via the project's task-create API, as the List view does. Check the Kanban buckets. | The task is not in Done | The task was in bucket 2 (Doing), and Done was empty | PASS |
| TC8 | 8 | Save with only the settings changed in TC2/TC3/TC5 and compare the user settings before and after | Other settings unchanged | Language, timezone, week start, reminders, default project and discoverability were unchanged. Only `frontend_settings` gained `default_view` and `show_last_viewed`. | PASS (partial; see note 3) |

## Mismatches

1. **AC3: an empty "My Name" is accepted.** Clearing the name and saving gives a success toast, and the stored name becomes `""`. The previous name is not kept and no error is shown. Expected an error message and the old name kept.
2. **AC4: the empty-name fallback is the username, not the email.** The user menu shows "labuser" when the name is empty. The ticket says the email address. The `/api/v1/user` response had no email field, so I could not confirm which email the app would show. Either the app or the ticket needs correcting.

## Notes and limits

- TC3, TC6 and TC7 were driven through the app's API or its UI, not by dragging cards on the board. The List view's "add task" path was approximated with the generic task-create endpoint (`PUT /projects/1/tasks`). I did not exercise the List view UI itself.
- The Overview greeting was not re-checked while the name was empty (TC4b).
- AC8 was checked only for the settings I could see in the API response. UI-only settings (colour scheme, sound, quick add magic, etc.) were not compared before and after, because `frontend_settings` was null at the start.
- Test data cleanup: I deleted the two tasks I created, set the Kanban default bucket back to To-Do, and reset the settings to default view "First View" with last viewed shown. The name is empty, as it was at the start.
