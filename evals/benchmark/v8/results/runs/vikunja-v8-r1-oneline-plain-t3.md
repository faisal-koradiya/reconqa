<!-- file: cases.md -->
# Test cases: project views (ticket vikunja-kanban-buckets-followup-2)

App: http://127.0.0.1:3456, user `labuser`, project "Inbox" (id 1). Views: List(1), Gantt(2), Table(3), Kanban(4).

## Summary

| AC | Result |
|----|--------|
| 1 | Pass |
| 2 | Pass |
| 3 | **Fail** |
| 4 | **Fail** (Filter not preselected) |
| 5 | Pass |
| 6 | Pass |
| 7 | **Fail** |
| 8 | **Fail** (buckets kept) |

## Test cases

### TC1 – Menu entry opens view settings (AC1) – PASS
1. Open project Inbox, click the three-dot menu next to the title.
2. Expected: an entry that opens view settings. Actual: menu contains "Views" (also Edit, Background settings, Share, Duplicate, Archive, Subscribe, Webhooks, Create project, Delete). It opens the "Edit views" dialog (`/projects/1/settings/views`).

### TC2 – Table columns (AC2) – PASS
1. Open "Edit views". Expected columns Title / Kind / Actions. Actual: matches.

### TC3 – Kind values capitalised (AC3) – FAIL
1. Open "Edit views", read the Kind column.
2. Expected: "List", "Gantt", "Table", "Kanban".
3. Actual: "list", "gantt", "table", "kanban" (lowercase). The Kind dropdown in the edit form does show capitalised options.

### TC4 – Kanban edit form fields (AC4) – FAIL (partial)
1. Click Edit on the Kanban row.
2. Fields Title, Kind, Filter present: PASS. Bucket configuration mode has "Manual" and "Filter": PASS.
3. Expected: "Filter" preselected. Actual: **"Manual" is preselected**.

### TC5 – Rename shows in table (AC5) – PASS
1. Edit Kanban, set Title "Board", Save.
2. Actual: success toast "The view was updated successfully."; the row shows "Board" (kind `kanban`).

### TC6 – Tabs show the new name (AC6) – PASS
1. After TC5 open `/projects/1` (redirects to List view), then `/projects/1/4`.
2. Actual: tabs read List, Gantt, Table, Board on both views, including after a full page load.
   Not separately checked on Gantt and Table (same tab component).

### TC7 – Create view button state, kind List (AC7) – FAIL
1. "Create view", kind List (default), Title "Test view" only. Button disabled: PASS.
2. Then enter filter `priority > 1` (also tried `done = false`), waited and blurred the field.
3. Expected: button becomes usable. Actual: **button remains disabled** (checked via the DOM `disabled` property).
   Note: the first attempt's text was doubled by autocomplete (tester typing artifact); the second attempt had a clean filter.
   No view was created.

### TC8 – Rename removes buckets (AC8) – FAIL
1. After the rename in TC5, open the Board view.
2. Expected: buckets removed, tasks on a single empty board.
3. Actual: buckets "To-Do", "Doing", "Done" are still there. Note the view's mode was Manual (see TC4); Vikunja normally keeps buckets on rename, so the ticket statement may be wrong rather than the app.

## Mismatches

1. AC3: the Kind column shows lowercase values.
2. AC4: Bucket configuration mode defaults to "Manual", not "Filter".
3. AC7: Create view stays disabled even with Title and a valid filter.
4. AC8: renaming the Kanban view does not remove its buckets.

## Side effects
The Kanban view of Inbox was renamed from "Kanban" to "Board" during testing and not restored.
