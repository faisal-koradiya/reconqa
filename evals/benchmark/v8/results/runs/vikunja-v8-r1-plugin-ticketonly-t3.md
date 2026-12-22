<!-- file: qa/cases/vikunja-kanban-buckets-followup-2.md -->
Ticket: tickets/vikunja-kanban-buckets-followup-2.md · Atlas: project-views.md, project-kanban-board.md · Checked live: 2026-12-19

Header notes: the Kind column shows lower-case words in the app (checked on screen). Every case starts logged in as a normal user and creates its own project (title: a test-data name).

## Checked in the app
- AC1: opened a new project, clicked «Open project settings menu» → the menu has the entry «Views», which opens «Edit views» → match.
- AC2: «Edit views» shows a table with the columns «Title», «Kind», «Actions» → match.
- AC3: Kind cells show «list», «gantt», «table», «kanban», lower case, also on the screenshot → mismatch (mismatch row 1).
- AC4: clicked «Edit this view» on the Kanban row → fields «Title», «Kind», «Filter» and «Bucket configuration mode» with «Manual» and «Filter»; «Manual» is selected, not «Filter» → mismatch (row 2).
- AC5: changed the title, clicked «Save» → message «The view was updated successfully.» and the row shows the new title → match.
- AC6: opened the List view and the Kanban view, reloaded → the tab shows the new name on both → match (Gantt and Table tabs also show their own names next to it; the new name was seen on the List and Kanban views only).
- AC7: «Create view» form, Kind «List»: with only a Title typed the button «Create view» is disabled (as the ticket says), and it stayed disabled after the Filter was extended (the Filter already held «done = false») → mismatch (row 3).
- AC8: after the rename the Kanban still shows «To-Do», «Doing», «Done» and «Create a bucket» (project had no tasks) → mismatch (row 4).

### TC-VIEWS-001 Project menu opens the view settings
**Priority:** Medium · **Area:** Project views · **Source:** AC1 + atlas project-views.md
**Preconditions:** Create a project with title reconqa-68e5d58d (use a fresh test-data name) and stay on it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Open project settings menu» next to the project title | The menu lists «Views» |
| 2 | Click «Views» | The dialog «Edit views» opens |

---

### TC-VIEWS-002 Views table columns
**Priority:** Medium · **Area:** Project views · **Source:** AC2 + atlas project-views.md
**Preconditions:** Create a new project and open «Edit views» from the project menu.

| # | Step | Expected |
|---|---|---|
| 1 | Read the table in the dialog | The columns are «Title», «Kind» and «Actions» |
| 2 | Read the rows | There are four rows with the titles «List», «Gantt», «Table», «Kanban» |

---

### TC-VIEWS-003 Kind column starts with a capital letter
**Priority:** Medium · **Area:** Project views · **Source:** AC3 + atlas project-views.md, mismatch row 1
**Preconditions:** Create a new project and open «Edit views».

| # | Step | Expected |
|---|---|---|
| 1 | Read the Kind cell of each of the four rows | The cells read List, Gantt, Table and Kanban, each starting with a capital letter (per ticket, currently fails: the app shows «list», «gantt», «table», «kanban», mismatch row 1) |

---

### TC-VIEWS-004 Kanban edit form and preselected bucket mode
**Priority:** Medium · **Area:** Project views · **Source:** AC4 + atlas project-views.md, mismatch row 2
**Preconditions:** Create a new project and open «Edit views».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit this view» on the Kanban row | The form shows «Title», «Kind» and «Filter» |
| 2 | Read «Bucket configuration mode» | It offers «Manual» and «Filter» |
| 3 | Check which choice is selected | «Filter» is selected (per ticket, currently fails: the app preselects «Manual», mismatch row 2) |

---

### TC-VIEWS-005 Rename the Kanban view in the table
**Priority:** High · **Area:** Project views · **Source:** AC5 + atlas project-views.md
**Preconditions:** Create a new project and open «Edit views».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit this view» on the Kanban row | The edit form opens |
| 2 | Replace the Title with reconqa-86103226 (a test-data name) and click «Save» | The message «The view was updated successfully.» shows |
| 3 | Read the Kanban row | Its Title cell shows the new name |

---

### TC-VIEWS-006 New name shows in the project tabs after reload
**Priority:** High · **Area:** Project views · **Source:** AC6 + atlas project-views.md
**Preconditions:** Create a new project, rename its Kanban view to reconqa-86103226 as in TC-VIEWS-005, close the dialog.

| # | Step | Expected |
|---|---|---|
| 1 | On the List tab, read the tabs above the project | The tabs are «List», «Gantt», «Table» and the new name |
| 2 | Click the tab with the new name | The Kanban board opens and the tab still shows the new name |
| 3 | Reload the page | The tab still shows the new name |

---

### TC-VIEWS-007 Create view button with Kind List
**Priority:** High · **Area:** Project views · **Source:** AC7 + atlas project-views.md, mismatch row 3
**Preconditions:** Create a new project and open «Edit views».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create view» | A form opens with «Title», «Kind» set to «List» and «Filter» |
| 2 | Type reconqa-5b761311 (a test-data name) in «Title» and leave the Filter as it is | The button «Create view» is disabled |
| 3 | Add text to the filter query (for example the text: and priority is above 1) and click in «Title» | The button «Create view» can be clicked (per ticket, currently fails: it stays disabled, mismatch row 3) |

---

### TC-VIEWS-008 Renaming the Kanban view removes its buckets
**Priority:** High · **Area:** Project views · **Source:** AC8 + atlas project-views.md, project-kanban-board.md, mismatch row 4
**Preconditions:** Create a new project; open its Kanban tab and add one task in «To-Do» with a test-data name; open «Edit views».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit this view» on the Kanban row, change the Title to reconqa-86103226 and click «Save» | The message «The view was updated successfully.» shows |
| 2 | Close the dialog and click the Kanban tab | The buckets «To-Do», «Doing» and «Done» are gone and the task sits on one board with no buckets (per ticket, currently fails: the app still shows «To-Do», «Doing», «Done», mismatch row 4; checked without a task) |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: Kind shows "List", "Gantt", "Table", "Kanban" with capitals | «list», «gantt», «table», «kanban» in lower case | mismatch | Should the Kind column be capitalised? |
| 2 | AC4: «Filter» is preselected as bucket configuration mode | «Manual» is preselected | mismatch | Which default is right? |
| 3 | AC7: «Create view» becomes usable once a filter is entered | Disabled with Title only and still disabled after extending the prefilled Filter «done = false» | mismatch | What exactly enables the button? The Filter is prefilled, so the ticket's "while only the Title is filled in" cannot occur |
| 4 | AC8: renaming the Kanban view removes the buckets | Buckets «To-Do», «Doing», «Done» unchanged after rename (project had no tasks) | mismatch | Is this intended? A rename should not remove buckets; was a different action meant (changing «Bucket configuration mode»)? |

## Also seen
- The Edit views table has the buttons «Delete this view» and «Edit this view» per row.
- The edit form has «How does this work?» and the checkbox «Include Tasks which don't have a value set».
- The new view form's checkbox «Include Tasks which don't have a value set» starts checked, the edit form's unchecked.

## Not checked, and why
- «Cancel» in the edit form and the «Cancel» button of the dialog; choosing «Filter» bucket mode and saving; changing Kind; «Delete this view»; the Gantt and Table tabs after the rename (budget of extra checks).
- AC8 with tasks in the buckets (only checked on an empty project) and AC8 when switching the bucket mode.
- Creating a view (the button stayed disabled).

## Test data
- Project reconqa-68e5d58d: created, deleted (confirmed in «Delete this project»). Its renamed view went with it.
- reconqa-86103226 (view rename) and reconqa-5b761311 (never saved): no records left.
- Test user: the browser's saved login was used; no account was created.
