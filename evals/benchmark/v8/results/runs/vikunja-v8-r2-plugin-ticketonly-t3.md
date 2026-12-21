<!-- file: qa/cases/vikunja-kanban-buckets-followup-2.md -->
Ticket: tickets/vikunja-kanban-buckets-followup-2.md · Atlas: kanban-board.md · Checked live: 2026-12-19

Header notes: the Kind cells hold lower-case text in the page; whether CSS shows them capitalised was not checked. Every case starts from a new project (name from the test-data list, "reconqa-" prefix) created at «New project» with «Create».

## Checked in the app
- AC1: opened «Open project settings menu» next to the project title → the menu has a link «Views»; clicking it opened the dialog «Edit views» (match).
- AC2: dialog «Edit views» → table with columns «Title», «Kind», «Actions» (match).
- AC3: Kind cells read list, gantt, table, kanban in the page text, not «List», «Gantt», «Table», «Kanban» (mismatch).
- AC4: «Edit this view» on the Kanban row → fields «Title», «Kind», «Filter»; «Bucket configuration mode» has «Manual» and «Filter»; «Manual» is selected, not «Filter» (mismatch).
- AC5: changed Title, clicked «Save» → message «The view was updated successfully.»; the row shows the new title (match).
- AC6: reloaded the List view and opened the Kanban view → the tab shows the new name on both, after reload (match).
- AC7: «Create view» → form with Kind List; only Title typed → «Create view» disabled; after also extending the Filter text and moving focus away it was still disabled (mismatch).
- AC8: after the rename the Kanban view still showed «To-Do», «Doing», «Done» (mismatch).

### TC-VIEWS-001 Project menu opens the view settings
**Priority:** Medium · **Area:** Project views · **Source:** AC1 + atlas kanban-board.md
**Preconditions:** A new project exists and its List view is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Open project settings menu» next to the project title | The menu lists «Views» |
| 2 | Click «Views» | The dialog «Edit views» opens; the address ends with /settings/views |

---

### TC-VIEWS-002 Views table columns
**Priority:** Medium · **Area:** Project views · **Source:** AC2 + atlas kanban-board.md
**Preconditions:** A new project exists; the dialog «Edit views» is open.

| # | Step | Expected |
|---|---|---|
| 1 | Read the table header | Columns «Title», «Kind» and «Actions» |
| 2 | Read the Title cells | Rows «List», «Gantt», «Table», «Kanban» |

---

### TC-VIEWS-003 Kind column shows capitalised kinds
**Priority:** Medium · **Area:** Project views · **Source:** AC3, mismatches row 1 + atlas kanban-board.md
**Preconditions:** A new project exists; the dialog «Edit views» is open.

| # | Step | Expected |
|---|---|---|
| 1 | Read the Kind cell of each of the four rows | The cells read List, Gantt, Table and Kanban, each starting with a capital letter (per ticket, currently fails: the page text of the cells is lower-case, mismatch row 1) |

---

### TC-VIEWS-004 Kanban edit form fields and default mode
**Priority:** Medium · **Area:** Project views · **Source:** AC4, mismatches row 2 + atlas kanban-board.md
**Preconditions:** A new project exists; the dialog «Edit views» is open.

| # | Step | Expected |
|---|---|---|
| 1 | In the Kanban row click «Edit this view» | A form with the fields «Title», «Kind» and «Filter» opens |
| 2 | Read «Bucket configuration mode» | The choices «Manual» and «Filter» are shown |
| 3 | Look at which choice is selected | «Filter» is selected (per ticket, currently fails: «Manual» is selected, mismatch row 2) |

---

### TC-VIEWS-005 Renaming the Kanban view updates the table row
**Priority:** High · **Area:** Project views · **Source:** AC5 + atlas kanban-board.md
**Preconditions:** A new project exists; the dialog «Edit views» is open.

| # | Step | Expected |
|---|---|---|
| 1 | In the Kanban row click «Edit this view» | The edit form opens |
| 2 | Replace the Title with a test-data name and click «Save» | Message «The view was updated successfully.» |
| 3 | Read the table | The former Kanban row shows the new name, Kind unchanged |

---

### TC-VIEWS-006 New name shows in the tabs on every view and after reload
**Priority:** High · **Area:** Project views · **Source:** AC6 + atlas kanban-board.md
**Preconditions:** A new project exists; its Kanban view was renamed to a test-data name as in TC-VIEWS-005.

| # | Step | Expected |
|---|---|---|
| 1 | Close the dialog and open the List view | The tab for the former Kanban view shows the new name |
| 2 | Click that tab | The Kanban board opens with the new name on its tab |
| 3 | Reload the page | The new name is still on the tab |

---

### TC-VIEWS-007 Create view stays disabled with only a Title
**Priority:** Medium · **Area:** Project views · **Source:** AC7, mismatches row 3 + atlas kanban-board.md
**Preconditions:** A new project exists; the dialog «Edit views» is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create view» | A form with «Title», «Kind» (List) and «Filter» opens |
| 2 | Type a test-data name in «Title» | «Create view» is disabled |
| 3 | Click into «Filter», add text to the existing query and press Tab | «Create view» is usable (per ticket, currently fails: it stays disabled, mismatch row 3) |

---

### TC-VIEWS-008 Rename leaves the buckets in place
**Priority:** Medium · **Area:** Project views · **Source:** AC8, mismatches row 4 + atlas kanban-board.md
**Preconditions:** A new project exists; its Kanban view was renamed as in TC-VIEWS-005.

| # | Step | Expected |
|---|---|---|
| 1 | Open the renamed Kanban tab | The buckets «To-Do», «Doing» and «Done» and the button «Create a bucket» are shown (per ticket, expected: the buckets are removed and one empty board remains; currently fails, mismatch row 4) |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: Kind shows "List", "Gantt", "Table", "Kanban" | Cell text is list, gantt, table, kanban | mismatch | Should the text be capitalised, or is the lower-case raw value intended? |
| 2 | AC4: "Filter" preselected | «Manual» is selected | mismatch | Which default is right? |
| 3 | AC7: Create view usable once a filter is entered | Disabled with Title only, and still disabled after the filter text was extended | mismatch | What else must be filled for the button to enable? |
| 4 | AC8: renaming removes the buckets | Buckets «To-Do», «Doing», «Done» unchanged | mismatch | Is AC8 intended? It would destroy data on a rename; it looks like an error in the ticket. |

## Also seen
- The Filter in a new view form starts with the text done = false and the checkbox «Include Tasks which don't have a value set» is checked.
- The menu has more entries than the ticket names («Edit», «Background settings», «Share», «Duplicate», «Archive», «Subscribe», «Webhooks», «Create project», «Delete»).

## Not checked, and why
- Whether CSS shows the Kind cells capitalised (no screenshot taken).
- The «Cancel» buttons in the views dialog, «Delete this view», and creating a view successfully.
- Bucket configuration mode «Filter» behaviour when saved (a rename with it chosen), which might be what AC8 refers to.

## Test data
- Created: project reconqa-2d39286f (its Kanban view renamed to reconqa-90f98e92). Deleted: the project, moved to the trash. Left: none.
