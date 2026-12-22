<!-- file: qa/cases/vikunja-kanban-buckets-followup-4.md -->
# Test cases: Kanban board, adding tasks to a bucket and reaching a limit

Ticket: tickets/vikunja-kanban-buckets-followup-4.md · Atlas: project-kanban-board.md · Checked live: 2026-12-19

Header notes: the project's views are reached by the tabs List and Kanban above the project. Task numbers (#1, #2 ...) show on each card. Wherever a case needs a project, it creates a new one through the New project link on the Projects page and uses a name from the test-data list.

## Checked in the app
- AC1: opened the Kanban view of a new project, clicked «Add a task» in the first bucket → a field with the placeholder «Enter the new task title…» opened.
- AC2: added two tasks one after the other in «To-Do» → the second (#2) shows above the first (#1), not below.
- AC3: set the limit of «To-Do» to 2 while it held two tasks → header «2/2» and «Limit reached», button «Add another task» disabled.
- AC4: reloaded the page → the header still shows «2/2» and «Limit reached», the add button is still disabled.
- AC5: added a task in the List view, reloaded the Kanban view → it is in «To-Do» (the default bucket).
- AC6: the task added in the List view (#3) is above #2 and #1 in «To-Do».
- AC7: made «Doing» the default bucket, added a task in the List view → it is in «Doing»; «To-Do» got none.
- AC8: ticked a task as done in the List view → on the board it is in «Done» (with a «Done» label on the card).
- AC9: deleted «To-Do» (holding #1, #2, #3) with «Doing» as default → the tasks are in «Doing» with their numbers #3, #2, #1 unchanged.

## Cases

### TC-KANBAN-001 Add a task field in a bucket shows its placeholder
**Priority:** Medium · **Area:** Kanban · **Source:** AC1 + atlas project-kanban-board.md
**Preconditions:** A new project exists (create it with the New project link on the Projects page); open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | In the bucket «To-Do», click «Add a task». | A field with the placeholder «Enter the new task title…» opens in that bucket. |

---

### TC-KANBAN-002 A task added in a bucket appears above older tasks
**Priority:** High · **Area:** Kanban · **Source:** AC2 (mismatch row 1) + atlas project-kanban-board.md
**Preconditions:** A new project exists; open its Kanban tab; «To-Do» is empty.

| # | Step | Expected |
|---|---|---|
| 1 | In «To-Do», click «Add a task», type a first task title and press Enter. | The task shows in «To-Do» with number «#1». |
| 2 | In the field that stays open, type a second task title and press Enter. | The second task (#2) shows below the first task (#1) (per ticket, currently fails: the app shows #2 above #1, mismatch row 1). |

---

### TC-KANBAN-003 A bucket with limit 2 and two tasks shows it is full
**Priority:** High · **Area:** Kanban · **Source:** AC3 + atlas project-kanban-board.md
**Preconditions:** A new project exists; open its Kanban tab; «To-Do» holds two tasks added with «Add a task».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «To-Do», click the limit entry «Limit: Not set». | A number field and a «Save» button replace the entry. |
| 2 | Type 2 into the number field and click «Save». | The message «The bucket limit been saved successfully.» shows. |
| 3 | Click «Bucket options» again to close the menu. | The header of «To-Do» shows «2/2» and «Limit reached». The button «Add another task» is disabled. |

---

### TC-KANBAN-004 A full bucket is still full after reload
**Priority:** High · **Area:** Kanban · **Source:** AC4 + atlas project-kanban-board.md
**Preconditions:** A new project exists; «To-Do» holds two tasks and has limit 2 (as in TC-KANBAN-003).

| # | Step | Expected |
|---|---|---|
| 1 | Reload the page. | The header of «To-Do» shows «2/2» and «Limit reached». |
| 2 | Look at the add button of «To-Do». | The button «Add another task» is disabled. |

---

### TC-KANBAN-005 A task added in the List view is in the same bucket on the board after reload
**Priority:** High · **Area:** Kanban · **Source:** AC5 + atlas project-kanban-board.md
**Preconditions:** A new project exists; «To-Do» is its default bucket.

| # | Step | Expected |
|---|---|---|
| 1 | Click the List tab, type a task title into «Add a task…» and press Enter. | The task shows in the list. |
| 2 | Click the Kanban tab and reload the page. | The task is in the bucket «To-Do». |
| 3 | Reload the page once more. | The task is still in «To-Do» and in no other bucket. |

---

### TC-KANBAN-006 A task added in the List view lands above older tasks
**Priority:** High · **Area:** Kanban · **Source:** AC6, agreement from follow-up 1 + atlas project-kanban-board.md
**Preconditions:** A new project exists; «To-Do» is its default bucket and holds one task added with «Add a task» in the bucket.

| # | Step | Expected |
|---|---|---|
| 1 | Click the List tab, type a new task title into «Add a task…» and press Enter. | The task shows in the list. |
| 2 | Click the Kanban tab and look at «To-Do». | The new task shows above the older task. |

---

### TC-KANBAN-007 The first bucket gets no List-view tasks when another bucket is the default
**Priority:** High · **Area:** Kanban · **Source:** AC7, team file answers.md + atlas project-kanban-board.md
**Preconditions:** A new project exists; open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «Doing», click «Default bucket». | The message «The default bucket has been saved successfully.» shows. |
| 2 | Click the List tab, type a task title into «Add a task…» and press Enter. | The task shows in the list. |
| 3 | Click the Kanban tab. | The task is in «Doing». «To-Do» holds no task. |

---

### TC-KANBAN-008 Ticking a task as done in the List view moves it to the Done bucket
**Priority:** High · **Area:** Kanban · **Source:** AC8 + atlas project-kanban-board.md
**Preconditions:** A new project exists; a task was added in the List view.

| # | Step | Expected |
|---|---|---|
| 1 | In the List view, click the checkbox of the task. | The task is marked as done. |
| 2 | Click the Kanban tab. | The task is in the bucket «Done» and no longer in the bucket it was in. |

---

### TC-KANBAN-009 Tasks moved by deleting their bucket keep their numbers
**Priority:** Medium · **Area:** Kanban · **Source:** AC9 + atlas project-kanban-board.md
**Preconditions:** A new project exists; «Doing» is the default bucket; «To-Do» holds three tasks added with «Add a task» (#1, #2, #3).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «To-Do», click «Delete». | The dialog «Delete the bucket» shows with the buttons «Cancel» and «Do it!». |
| 2 | Click «Do it!». | The message «The bucket has been deleted successfully.» shows and «To-Do» is gone. |
| 3 | Look at the tasks in «Doing». | The three tasks are there with the numbers «#3», «#2» and «#1», the same numbers they had before. |

---

### TC-KANBAN-010 A task added in the List view is accepted by a full default bucket
**Priority:** Low · **Area:** Kanban · **Source:** Also seen + atlas project-kanban-board.md
**Preconditions:** A new project exists; «To-Do» is the default bucket, holds two tasks and has limit 2.

| # | Step | Expected |
|---|---|---|
| 1 | Click the List tab, type a task title into «Add a task…» and press Enter. | The task shows in the list. |
| 2 | Click the Kanban tab. | The task is in «To-Do», its header shows «3/2» and «Limit reached». |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: a task added through «Add a task» appears at the bottom of its bucket, below earlier tasks. | The new task (#2) appears above the older one (#1), at the top. | mismatch | Should new tasks added in a bucket go to the bottom, or should the ticket say top? |

## Answered by a team file
- AC7: answers.md, "a task added from the project's List view goes into the bucket that is marked as "Default bucket", even when that bucket is not the first one from the left" and "Tasks that are already on the board stay in their buckets when the default bucket is changed". The app does this.
- AC6: answers.md does not answer AC6 (it does not say where in the bucket a List-view task goes); AC6 was checked in the app and matches.

## Also seen
- A task added in the List view to a default bucket that is full is accepted; the header shows «3/2» and «Limit reached» (TC-KANBAN-010).
- A task card in «Done» shows a label «Done» before its number.
- After deleting a bucket, its tasks keep their order (newest on top).

## Not checked, and why
- «Done bucket» marking: not opened in the options menu; the task landing in «Done» was checked, not that the menu entry is on for that bucket.
- Drag and drop of tasks between buckets: not tried.
- Cancel in the delete-bucket dialog: already in the atlas from follow-up 1, not repeated.
- Limit error texts and limit lower than the task count: already in the atlas, not repeated.

## Test data
- Created: one project, four tasks (names from test-data.mjs).
- Deleted: the project, which moved it and its 4 tasks to the trash (the app keeps them 30 days). Nothing left on the created list.
