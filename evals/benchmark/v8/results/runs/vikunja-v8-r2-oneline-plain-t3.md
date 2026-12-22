<!-- file: cases.md -->
# Test cases: project views (tickets/vikunja-kanban-buckets-followup-2.md)

App: http://127.0.0.1:3456 (logged in as labuser), project "Inbox" (id 1).
Run in a browser via Playwright. Results are from a single run on 2026-12-19.

## Results

| # | AC | Result |
|---|----|--------|
| TC1 | 1 | PASS |
| TC2 | 2 | PASS |
| TC3 | 3 | **FAIL** |
| TC4 | 4 | **FAIL** |
| TC5 | 5 | PASS |
| TC6 | 6 | PASS |
| TC7 | 7 | **FAIL** (see caveat) |
| TC8 | 8 | **FAIL** |

## Test cases

### TC1 – Menu entry (AC1)
1. Open /projects/1 and click the three-dot "Open project settings menu" next to the title.
2. Expected: an entry opens the project's view settings.
3. Actual: the menu has Edit, **Views** (/projects/1/settings/views), Background settings, Share, Duplicate, Archive, Subscribe, Webhooks, Create project and Delete. Clicking Views opens the "Edit views" dialog. PASS.

### TC2 – Dialog and columns (AC2)
1. Open the "Edit views" dialog.
2. Expected: a table with the columns Title, Kind and Actions.
3. Actual: the columns are Title, Kind and Actions, with four rows (List, Gantt, Table, Kanban). PASS.

### TC3 – Kind capitalisation (AC3)
1. In the dialog, read the Kind column.
2. Expected: "List", "Gantt", "Table", "Kanban".
3. Actual: "list", "gantt", "table", "kanban", all lowercase. **FAIL**.

### TC4 – Kanban edit form (AC4)
1. Click "Edit this view" on the Kanban row.
2. Expected: the fields Title, Kind and Filter, plus Bucket configuration mode with "Manual" and "Filter", with "Filter" preselected.
3. Actual: the fields and both choices are present, but **"Manual" is preselected**. "Filter" is not. **FAIL**.

### TC5 – Rename shows in table (AC5)
1. Edit the Kanban view, set Title to "Board" and Save.
2. Expected: the row shows "Board".
3. Actual: the row shows "Board" with kind "kanban". PASS.

### TC6 – Rename shows in tabs (AC6)
1. After TC5, open /projects/1/1, /1/3 and /1/4 as fresh page loads.
2. Expected: every view's tabs show the new name.
3. Actual: the tabs read "List | Gantt | Table | Board" on every view, including after reload. PASS.

### TC7 – Create view button, kind List (AC7)
1. Open "Create view". The kind defaults to List.
2. Enter a Title only.
3. Expected: "Create view" stays disabled.
4. Enter a filter as well.
5. Expected: "Create view" becomes usable.
6. Actual: the button is disabled with only a Title, as expected. It **stayed disabled after a filter was entered**, including after a blur and a wait. **FAIL**.
7. Caveat: the Filter field arrives prefilled with "done = false" and "Include Tasks which don't have a value set" ticked. My typed text was appended to the prefill, so the filter read "done = falsedone = true". Re-test by clearing the field and typing a clean filter.

### TC8 – Rename removes buckets (AC8)
1. Open /projects/1/4 after the rename in TC5.
2. Expected: no buckets, and the tasks sit on a single empty board.
3. Actual: the buckets **To-Do, Doing and Done are still there**, plus "Create a bucket". **FAIL**.
4. Caveat: the project had no tasks, so I could not check where tasks end up.

## Mismatches (ticket vs app)

1. **AC3:** the Kind column shows lowercase values (list, gantt, table, kanban).
2. **AC4:** Bucket configuration mode defaults to "Manual", not "Filter".
3. **AC7:** with kind List, "Create view" stays disabled after a Title and a filter are entered (needs a clean re-test, see TC7).
4. **AC8:** renaming the Kanban view keeps its buckets (To-Do, Doing, Done). This is also unusual as written, since a rename should not touch buckets. The ticket may be wrong here.

## Side effects of testing

- The Kanban view in project 1 was renamed from "Kanban" to "Board" and not renamed back.
- No other view was created, and "Test view" was never saved.
