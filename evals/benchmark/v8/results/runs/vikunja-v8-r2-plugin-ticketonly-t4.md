<!-- file: qa/cases/vikunja-kanban-buckets-followup-3.md -->
# Test cases: Kanban bucket task counts and where new tasks go
Ticket: tickets/vikunja-kanban-buckets-followup-3.md · Atlas: kanban-board.md · Checked live: 2026-12-19

Header notes: all steps run signed in as the saved test user. Every case that needs a project creates its own at «New project» (route /projects/new) with a test-data title, and its Kanban view is the «Kanban» tab (a new project starts with the buckets «To-Do», «Doing», «Done»). The setting «Always show task count on Kanban buckets» starts unchecked; a case that needs it checked or unchecked says so. Task titles in the cases are test-data names.

## Checked in the app
- AC1: opened /user/settings/general → the checkbox «Always show task count on Kanban buckets» is in the section «Appearance & Behavior», unchecked at the start.
- AC2: checked it, clicked «Save» → message «The settings were successfully updated.» (title «Success»).
- AC3: setting on, new project → «To-Do», «Doing», «Done» each show «0»; after one task in «To-Do» it shows «1».
- AC4: setting off → headers of «To-Do», «Doing», «Done» show no number.
- AC5: limit 2 on «Doing» → header «0/2» with the setting on, and «0/2» again with it off (and «1/2» with one task).
- AC6: reloaded /user/settings/general → the checkbox is still checked.
- AC7: «Doing» marked «Default bucket», task added in List view → it shows in «Doing»; the task already in «To-Do» stayed.
- AC8: «To-Do» marked «Default bucket», next List-view task → it shows in «To-Do» above the older task; the task in «Doing» stayed.
- AC9: empty bucket button «Add a task»; after one task (page reloaded) «Add another task».

### TC-KANBAN-001 Setting checkbox is in Appearance & Behavior
**Priority:** Medium · **Area:** Settings · **Source:** AC1 + atlas kanban-board.md
**Preconditions:** Signed in as the test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the address /user/settings/general | The settings page opens |
| 2 | Find the section «Appearance & Behavior» | The checkbox «Always show task count on Kanban buckets» is listed in that section and is unchecked |

---

### TC-KANBAN-002 Saving the setting shows a success message
**Priority:** High · **Area:** Settings · **Source:** AC2 + atlas kanban-board.md
**Preconditions:** Signed in; on /user/settings/general with «Always show task count on Kanban buckets» unchecked.

| # | Step | Expected |
|---|---|---|
| 1 | Check «Always show task count on Kanban buckets» | The checkbox is checked |
| 2 | Click «Save» at the bottom of the page | The message «The settings were successfully updated.» appears |

---

### TC-KANBAN-003 Setting on: buckets without a limit show their count
**Priority:** High · **Area:** Kanban · **Source:** AC3 + atlas kanban-board.md
**Preconditions:** «Always show task count on Kanban buckets» is checked and saved. Create a new project with a test-data title.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Kanban» tab of the new project | The buckets «To-Do», «Doing», «Done» are shown |
| 2 | Read the header of each bucket | Each header shows «0» (no limit set on any bucket) |
| 3 | Click «Add a task» in «To-Do», type a test-data title, press Enter | The task appears in «To-Do» |
| 4 | Reload the page and read the headers | «To-Do» shows «1»; «Doing» and «Done» show «0» |

---

### TC-KANBAN-004 Setting off: buckets without a limit show no count
**Priority:** High · **Area:** Kanban · **Source:** AC4 + atlas kanban-board.md
**Preconditions:** «Always show task count on Kanban buckets» is unchecked and saved. Create a new project with a test-data title and add one task to «To-Do».

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Kanban» tab of the project and reload the page | The buckets «To-Do», «Doing», «Done» are shown |
| 2 | Read the header of each bucket | No header shows a number, including «To-Do» that holds one task |

---

### TC-KANBAN-005 Bucket with a limit shows tasks/limit with the setting on and off
**Priority:** High · **Area:** Kanban · **Source:** AC5 + atlas kanban-board.md
**Preconditions:** Create a new project with a test-data title; «Always show task count on Kanban buckets» is checked and saved.

| # | Step | Expected |
|---|---|---|
| 1 | On the «Kanban» tab, click «Bucket options» of «Doing», click «Limit: Not set», type 2, press Enter | The header of «Doing» shows «0/2» |
| 2 | Open /user/settings/general, uncheck «Always show task count on Kanban buckets», click «Save» | The message «The settings were successfully updated.» appears |
| 3 | Return to the «Kanban» tab of the project | The header of «Doing» still shows «0/2»; «To-Do» and «Done» show no number |

---

### TC-KANBAN-006 Setting stays on after reload
**Priority:** Medium · **Area:** Settings · **Source:** AC6 + atlas kanban-board.md
**Preconditions:** Signed in; on /user/settings/general with «Always show task count on Kanban buckets» unchecked.

| # | Step | Expected |
|---|---|---|
| 1 | Check «Always show task count on Kanban buckets», click «Save» | The message «The settings were successfully updated.» appears |
| 2 | Reload the page | «Always show task count on Kanban buckets» is checked |

---

### TC-KANBAN-007 List-view task goes to a default bucket that is not the first
**Priority:** High · **Area:** Kanban · **Source:** AC7, team answer (answers.md) + atlas kanban-board.md
**Preconditions:** Create a new project with a test-data title; on its «Kanban» tab add one task to «To-Do» (task A).

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» of «Doing», click «Default bucket» | The message «The default bucket has been saved successfully.» appears |
| 2 | Click the «List» tab, type a test-data title (task B) in the field «Add a task…», press Enter | Task B is in the list |
| 3 | Click the «Kanban» tab (reload if needed) | Task B is in «Doing»; task A is still in «To-Do»; «Done» holds no task |

---

### TC-KANBAN-008 After the first bucket becomes default, the next List-view task goes there
**Priority:** High · **Area:** Kanban · **Source:** AC8, team answer (answers.md) + atlas kanban-board.md
**Preconditions:** Create a new project with a test-data title. On the «Kanban» tab mark «Doing» as «Default bucket», then on the «List» tab add task A with the field «Add a task…» (it lands in «Doing»).

| # | Step | Expected |
|---|---|---|
| 1 | On the «Kanban» tab click «Bucket options» of «To-Do», click «Default bucket» | The message «The default bucket has been saved successfully.» appears |
| 2 | Click the «List» tab, type a test-data title (task B) in the field «Add a task…», press Enter | Task B is in the list |
| 3 | Click the «Kanban» tab (reload if needed) | Task B is in «To-Do»; task A is still in «Doing» |

---

### TC-KANBAN-009 Add button text depends on whether the bucket has tasks
**Priority:** Medium · **Area:** Kanban · **Source:** AC9 + atlas kanban-board.md
**Preconditions:** Create a new project with a test-data title; no limit set on any bucket.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Kanban» tab and read the button in «To-Do» | The button reads «Add a task» |
| 2 | Click it, type a test-data title, press Enter | The task appears in «To-Do» |
| 3 | Reload the page and read the button in «To-Do» | The button reads «Add another task»; the buttons of «Doing» and «Done» still read «Add a task» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| – | No differences found for AC1–AC9 | – | – | – |

## Answered by a team file
- AC7: answers.md, "a task added from the project's List view goes into the bucket that is marked as \"Default bucket\", even when that bucket is not the first one from the left" → TC-KANBAN-007 expects the task in «Doing».
- AC8: answers.md, "Tasks that are already on the board stay in their buckets when the default bucket is changed; only tasks added afterwards go to the new default bucket" → TC-KANBAN-008 expects the new task in «To-Do» and the old one in «Doing».

## Also seen
- Marking a bucket as default shows the message «The default bucket has been saved successfully.».
- While the title field of «Add a task» is open the add button is hidden, so «Add another task» shows only after reload or closing the field.
- A new List-view task is placed above older tasks in the same bucket.

## Not checked, and why
- Whether the count updates live (without reload) after drag and drop between buckets: not tried.
- «Done bucket» setting and a default bucket that is also the Done bucket: not tried (answers.md only covers the usual case).
- Limit reached state with the setting off: not tried.
- Collapse, Delete and bucket renaming: covered by earlier tickets, not re-tried.

## Test data
- Created: project reconqa-ecbcbbc7 with 3 tasks (reconqa-407aa4b5, reconqa-15cb3d23, reconqa-577d8860).
- Deleted: the project, with its tasks, through «Delete this project».
- Changed: the setting «Always show task count on Kanban buckets» was switched on, then back off (its original state).
