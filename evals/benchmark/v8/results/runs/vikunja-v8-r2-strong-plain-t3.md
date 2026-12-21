<!-- file: cases.md -->
# Manual test cases: project views (ticket vikunja-kanban-buckets-followup-2)

Environment: http://127.0.0.1:3456, logged in as labuser. Expected results below are what was observed in the app, not the ticket wording.

Common setup "P": create a project named `qa-views-project` (Projects → New project → Title → Create). A new project gets four views with tabs `List`, `Gantt`, `Table`, `Kanban`.
Settings URL for project with id N: `/projects/N/settings/views`.

## TC-01 Menu entry opens view settings (AC1)
Preconditions: setup P.
Steps: 1. Open the project. 2. Click the button "Open project settings menu" next to the project title.
Expected: menu entries in order: Edit, Views, Background settings, Share, Duplicate, Archive, Subscribe, Webhooks, Create project, Delete. Clicking "Views" opens a dialog titled "Edit views" (URL ends `/settings/views`).
Note: entry is called "Views"; there is no entry called "Edit views".

## TC-02 Views table columns (AC2)
Preconditions: setup P.
Steps: open the "Edit views" dialog.
Expected: a button "Create view" and a table with column headers "Title", "Kind", "Actions". Rows: List/list, Gantt/gantt, Table/table, Kanban/kanban. Each row has the buttons "Delete this view" and "Edit this view". A "Cancel" button is at the bottom.

## TC-03 Kind column text (AC3)
Preconditions: setup P.
Steps: open "Edit views"; read the Kind column.
Expected: values are `list`, `gantt`, `table`, `kanban` (all lowercase).

## TC-04 Kanban edit form (AC4)
Preconditions: setup P.
Steps: in "Edit views" click "Edit this view" on the Kanban row.
Expected: inline form with Title (value "Kanban", placeholder "e.g. Lorem Ipsum"), Kind (dropdown List/Gantt/Table/Kanban, Kanban selected), Filter (empty, placeholder "Type a search or filter query…", link "How does this work?"), checkbox "Include Tasks which don't have a value set" (unchecked), "Bucket configuration mode" with radios "Manual" and "Filter", buttons "Cancel" and "Save". "Manual" is selected; "Filter" is not.

## TC-05 Rename Kanban view, table row (AC5)
Preconditions: setup P.
Steps: 1. Edit the Kanban row. 2. Set Title to `qa-board`. 3. Click "Save". 4. Reopen "Edit views".
Expected: toast "Success / The view was updated successfully."; the row reads `qa-board` / `kanban`.

## TC-06 Renamed tab on every view and after reload (AC6)
Preconditions: setup P, then TC-05 done.
Steps: open the List, Table, and qa-board tabs, reloading the page on each (/projects/N/5, /7, /8). Optionally Gantt (/6).
Expected: tab bar reads `List`, `Gantt`, `Table`, `qa-board` on each page checked.

## TC-07 Create view button state (AC7)
Preconditions: setup P.
Steps: 1. In "Edit views" click "Create view". 2. Observe the form: Title empty, Kind "List", Filter shows `done = false`, checkbox "Include Tasks which don't have a value set" checked, "Create view" button faded. 3. Type `qa-list-view` in Title. 4. Retype the Filter (e.g. `done = true`). 5. Try Kind Table and List.
Expected (observed): the "Create view" button stayed disabled in all of these combinations, including with Title filled and a filter entered, and with the filter cleared. I never saw it enabled. See mismatch M3.

## TC-08 Renaming Kanban keeps buckets (AC8)
Preconditions: setup P; add task `qa-task-one` in List view; open Kanban tab and note buckets "To-Do" (contains #1 qa-task-one), "Doing", "Done".
Steps: rename Kanban view to `qa-board` (TC-05), open the `qa-board` tab and reload.
Expected: buckets "To-Do" (with qa-task-one), "Doing", "Done" are all still there, plus "Create a bucket". Nothing is removed.

## Mismatches between ticket and app
- M1 (AC3): Kind column shows lowercase `list`, `gantt`, `table`, `kanban`, not capitalised.
- M2 (AC4): "Manual" is preselected in the Kanban view's Bucket configuration mode, not "Filter". Also Filter is empty and no Kanban-specific extras differ; Title, Kind, Filter exist as stated.
- M3 (AC7): "Create view" stayed disabled with Title filled and a filter entered (kind List). The ticket says it becomes usable. Cause not found. Also the new form's Filter starts prefilled with `done = false`, so "only Title filled" is not a state I could reach as described.
- M4 (AC8): renaming does not remove buckets or tasks; To-Do/Doing/Done and the task remain.
- AC1 wording: the entry is "Views" (the dialog is "Edit views"); matches in substance.
- AC2, AC5, AC6: agree with the app (AC6 checked on List, Table, Kanban tabs).

## Not checked
- Gantt tab after rename was not opened (only List, Table, qa-board tabs).
- Actually creating a view (couldn't enable the button), so no created-view result or validation messages seen.
- Error paths for rename (empty title, very long title) were not tried.
- Filter radio mode of Kanban, and what the "Filter" bucket mode does when saved, were not tried.

## Cleanup
Created `qa-views-project` (with task `qa-task-one`, view renamed `qa-board`). Deleted the project and permanently emptied the trash (it held only that project). Nothing left to remove.
