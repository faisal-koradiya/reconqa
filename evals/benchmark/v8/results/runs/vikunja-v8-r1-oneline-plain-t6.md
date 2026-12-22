<!-- file: cases.md -->
# Test cases: Settings → General / Overview / Kanban default bucket
Ticket: tickets/vikunja-kanban-buckets-followup-5.md · App: http://127.0.0.1:3456 · User: labuser (no email visible in UI; Inbox project id 1, Kanban view id 4, buckets To-Do=1, Doing=2, Done=3)

## Test cases

| ID | AC | Steps | Expected | Result |
|----|----|-------|----------|--------|
| TC1 | 1 | Open Settings → General, inspect "Default view" options | First View, List, Gantt, Table, Kanban | PASS |
| TC2 | 2 | Set Default view = Kanban, Save. Open /projects/1 | Redirects to Kanban board (/projects/1/4) | PASS |
| TC3 | 3 | Enter a name, Save. Clear "My Name", Save | Error message shown; old name kept | **FAIL** (see M1) |
| TC4a | 4 | Save name "Lab Tester". Open Overview | Greeting "Good Night Lab Tester!" and top-bar user menu show the name | PASS |
| TC4b | 4 | With empty name, open Overview | Greeting and user menu show the email address | **FAIL** (see M2) |
| TC5 | 5 | Untick "Show last viewed projects on the overview page", Save, open Overview | No "Last Viewed" section | PASS (weak: section was never seen before unticking, as no projects had been viewed) |
| TC6 | 6 | Task in To-Do (default). Change Kanban default bucket to Doing. Check the board | Existing task stays in To-Do | PASS |
| TC7 | 7 | With default = Doing (not Done), add a task via the project (List-view create endpoint). Check the board | Task is in the default bucket, not in Done | PASS (Done stayed empty; new task landed in Doing). Created via API, not the List view UI. |
| TC8 | 8 | Record every field on the page, change only "Show last viewed", Save, reload, compare | All other fields unchanged | PASS (22 inputs compared, only the changed one differed). Only checked with one changed field. |

## Mismatches

- **M1 (AC3): empty name saves silently.** Saving with "My Name" empty showed no error (no notification or danger element found), and the name was cleared ("Lab Tester" → empty; greeting reverted). Expected: error shown, old name kept. Caveat: a toast may have been missed if it disappeared before I looked.
- **M2 (AC4): the fallback is the username, not the email.** With an empty name, the Overview greeting shows "labuser" and the top-bar menu shows "labuser". The ticket says the email address. I did not confirm the account's email, but "labuser" is the username.

## Notes / not covered
- Changes in Settings only show a Save button after the form is edited.
- Bucket changes and task creation were done via the v2 API (PUT /projects/1/views/4, POST /projects/1/tasks), not the project-edit or List-view UI.
- Cleanup: test tasks deleted, Kanban default bucket restored to To-Do, Default view reset to First View, "Show last viewed" re-ticked. "My Name" was empty at the start and is empty now.
