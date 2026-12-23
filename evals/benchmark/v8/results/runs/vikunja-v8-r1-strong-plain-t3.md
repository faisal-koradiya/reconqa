<!-- file: cases.md -->
# Manual test cases: project views (ticket vikunja-kanban-buckets-followup-2)

App: http://127.0.0.1:3456 (logged in as labuser). Expected results below are what the real app showed, copied from the screen. Where the ticket differs, the case says so and cites the AC.

Common precondition **P**: create a project named `qa-proj` (Projects → New project, Title `qa-proj`, Create). It gets four views by default: List, Gantt, Table, Kanban. Open the Kanban tab and add one task `qa-task1` to the "To-Do" bucket where a case needs it.

---

## TC-01 Views entry in the project's three-dot menu (AC 1)
- Preconditions: P.
- Steps: 1. Open `qa-proj`. 2. In the header next to the title "qa-proj", click the "Open project settings menu" button.
- Expected: The menu lists Edit, Views, Background settings, Share, Duplicate, Archive, Subscribe, Webhooks, Create project, Delete. Clicking "Views" opens the dialog "Edit views" (URL `/projects/<id>/settings/views`).
- Ticket match: yes.

## TC-02 Views table columns (AC 2)
- Preconditions: P.
- Steps: Open the "Edit views" dialog.
- Expected: A "Create view" button and a table with column headers "Title", "Kind", "Actions". Rows: List/list, Gantt/gantt, Table/table, Kanban/kanban. Each row has the buttons "Delete this view" and "Edit this view".
- Ticket match: yes.

## TC-03 Kind column text (AC 3) — DEVIATION
- Preconditions: P.
- Steps: Open "Edit views"; read the Kind column.
- Expected (actual app): the values are `list`, `gantt`, `table`, `kanban`, all lowercase (no CSS capitalisation; computed text-transform is none). The Title column shows "List", "Gantt", "Table", "Kanban".
- Ticket says capitalised Kind values; the app does not.

## TC-04 Kanban edit form fields and default mode (AC 4) — DEVIATION
- Preconditions: P.
- Steps: In "Edit views", click "Edit this view" on the Kanban row.
- Expected (actual app): an inline form with the fields "Title" (value `Kanban`, placeholder `e.g. Lorem Ipsum`), "Kind" (select with List, Gantt, Table, Kanban; Kanban selected), "Filter" (placeholder `Type a search or filter query…`, link "How does this work?", checkbox "Include Tasks which don't have a value set", unchecked), and "Bucket configuration mode" with radios "Manual" and "Filter". "Manual" is selected, "Filter" is not. Buttons "Cancel" and "Save".
- Ticket says "Filter" is preselected; the app preselects "Manual".

## TC-05 Rename Kanban view, table row (AC 5)
- Preconditions: P.
- Steps: 1. Edit the Kanban row. 2. Set Title to `qa-board`. 3. Click "Save".
- Expected: Toast "Success" / "The view was updated successfully." The row now shows `qa-board` with Kind `kanban`.
- Ticket match: yes.

## TC-06 Renamed view in the tabs, all views, after reload (AC 6)
- Preconditions: P, then TC-05 done.
- Steps: 1. Open the List tab; look at the tabs. 2. Open the Gantt, Table and qa-board tabs. 3. Reload each page.
- Expected: The fourth tab reads `qa-board` (link to the Kanban view) on the List view and on the Kanban view, also after reload. (Checked: List view and Kanban view with reload. Gantt and Table not opened — see Not checked.)
- Ticket match: yes for the views checked.

## TC-07 Create view button state, kind List (AC 7)
- Preconditions: P.
- Steps: 1. In "Edit views" click "Create view" (form opens, Kind "List"). 2. Type `qa-list3` in Title only. 3. Observe the "Create view" button. 4. In a second run: Title `qa-list2`, then in the Filter field type `done = true && priority > 1` (type with the keyboard), then click outside the field (e.g. on the "Edit views" heading).
- Expected: Step 3: "Create view" is disabled (the Filter field already shows `done = false` and the checkbox "Include Tasks which don't have a value set" is checked). Step 4: the button stays disabled while the Filter field has focus and becomes enabled once the field loses focus. (A filter set via fill without real typing/blur did not enable it.)
- Ticket match: yes, with the blur detail added.

## TC-08 Create view with empty title (error path)
- Preconditions: P.
- Steps: 1. "Create view" form: enter a Title, then enter a filter and blur, so the button is enabled. 2. Clear the Title. 3. Click "Create view".
- Expected: The button remains enabled with an empty title; clicking it shows under the Title field the alert "Please provide a title." and the Title is marked invalid. No view is added.
- Not in the ticket.

## TC-09 Renaming Kanban keeps buckets (AC 8) — DEVIATION
- Preconditions: P; on the Kanban tab add task `qa-task1` to "To-Do". The board shows buckets "To-Do", "Doing", "Done" and "Create a bucket".
- Steps: Rename the Kanban view to `qa-board` (TC-05); open the `qa-board` tab; reload.
- Expected (actual app): buckets "To-Do", "Doing", "Done" are still there and `qa-task1` (#1) is still in "To-Do". Nothing is removed.
- Ticket says renaming removes the buckets and the tasks go to a single empty board; the app does not.

---

## Disagreements between ticket and app
| AC | Ticket | App |
|----|--------|-----|
| 3 | Kind shows "List", "Gantt", "Table", "Kanban" capitalised | Kind shows `list`, `gantt`, `table`, `kanban` (lowercase) |
| 4 | Bucket configuration mode "Filter" is preselected | "Manual" is preselected |
| 8 | Renaming removes the buckets; tasks go to a single empty board | Buckets To-Do/Doing/Done and the task stay unchanged |
| 7 (detail) | Button usable once a filter is entered | True, but only after the filter field loses focus; the Filter field is already prefilled with `done = false` |

ACs 1, 2, 5, 6 agree with the app.

## Not checked
- AC 6: Gantt and Table tabs after rename not opened (checked on List and Kanban only; the tab link list is shared).
- AC 4: switching the radio to "Filter" and saving, and the effect on buckets, not tried. Whether Kind can be changed in the edit form was not tried.
- AC 7: actually creating a view (click on an enabled "Create view") not done; other kinds (Gantt, Table, Kanban) in the create form not checked.
- Use as a non-owner (read-only/shared project): no second user available.
- Long titles / maximum title length and duplicate titles: not tried.

## Test data cleanup
Created: project `qa-proj` (id 2), task `qa-task1`, views renamed to `qa-board`. The project was deleted, then removed with "Delete forever" in Trash → Projects ("The project has been deleted permanently."). The trash for tasks and projects is empty. Nothing left behind; no pre-existing data (Inbox) was changed.
