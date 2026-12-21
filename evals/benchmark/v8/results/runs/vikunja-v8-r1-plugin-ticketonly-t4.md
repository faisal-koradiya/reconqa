<!-- file: qa/cases/vikunja-kanban-buckets-followup-3.md -->
# Test cases: Kanban task counts and where new tasks go

Ticket: tickets/vikunja-kanban-buckets-followup-3.md · Atlas: user-settings-general.md, project-kanban-board.md · Checked live: 2026-12-19

Header notes: the app was logged in as an existing test user. In the List view of a new project, the field is «Add a task…». Each case creates its own project; project and task names come from the test-data list (reconqa-…). The Kanban view is the «Kanban» tab of the project. The new project's three buckets are «To-Do», «Doing», «Done»; the default bucket of a new project is «To-Do».

## Checked in the app
- AC1: opened Settings → General Settings → found the checkbox «Always show task count on Kanban buckets» under «Appearance & Behavior», unchecked by default → match.
- AC2: ticked the checkbox, clicked «Save» (twice, once on, once off) → message «The settings were successfully updated.» (title «Success») → match.
- AC3: setting on, board with To-Do (1 task), Doing (limit 2, 1 task), Done (empty) → To-Do header «1», Done header «0» → match.
- AC4: setting off, new project board → no number in any bucket header → match.
- AC5: Doing with limit 2: «0/2» (off, empty), «1/2» (off and on, one task) → match.
- AC6: setting on and saved, page reloaded → checkbox still checked → match.
- AC7: Doing (second bucket) set as «Default bucket», task added in List view → task shown in «Doing» → match (follows team file).
- AC8: «To-Do» (first bucket) set as «Default bucket», next task added in List view → shown in «To-Do», earlier task stays in «Doing» → match (follows team file).
- AC9: empty bucket button «Add a task»; bucket with a task «Add another task» → match.

### TC-KANBAN-001 The task-count checkbox is in Appearance & Behavior
**Priority:** Low · **Area:** KANBAN · **Source:** AC1 + atlas user-settings-general.md
**Preconditions:** Logged in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings and click «General Settings» | The page shows the section «Appearance & Behavior» |
| 2 | Look in «Appearance & Behavior» for «Always show task count on Kanban buckets» | The checkbox is shown in that section |

---

### TC-KANBAN-002 Saving the setting shows a success message
**Priority:** Medium · **Area:** KANBAN · **Source:** AC2 + atlas user-settings-general.md
**Preconditions:** Logged in as a test user; on «General Settings».

| # | Step | Expected |
|---|---|---|
| 1 | Click the checkbox «Always show task count on Kanban buckets» to change it | The checkbox changes state |
| 2 | Click «Save» | The message «The settings were successfully updated.» appears |

---

### TC-KANBAN-003 Setting on: buckets without a limit show their count, empty bucket shows 0
**Priority:** High · **Area:** KANBAN · **Source:** AC3 + atlas project-kanban-board.md
**Preconditions:** Create a project; open its List view and add one task (the task lands in «To-Do»). On «General Settings» the checkbox «Always show task count on Kanban buckets» is checked and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Open the project and click the «Kanban» tab | The «To-Do» header shows 1 |
| 2 | Look at the header of «Done», which has no tasks | The «Done» header shows 0 |

---

### TC-KANBAN-004 Setting off: bucket without a limit shows no count
**Priority:** High · **Area:** KANBAN · **Source:** AC4 + atlas project-kanban-board.md
**Preconditions:** Create a project (do not add tasks). On «General Settings» the checkbox «Always show task count on Kanban buckets» is unchecked and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Open the project and click the «Kanban» tab | The headers of «To-Do», «Doing» and «Done» show no number |

---

### TC-KANBAN-005 Bucket with a limit shows tasks/limit with the setting off
**Priority:** High · **Area:** KANBAN · **Source:** AC5 + atlas project-kanban-board.md
**Preconditions:** Create a project. On «General Settings» the checkbox «Always show task count on Kanban buckets» is unchecked and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Open the project, click the «Kanban» tab, click «Bucket options» of «Doing» | The menu opens with «Limit: Not set» |
| 2 | Click «Limit: Not set», type 2 in the number field, click «Save» | The message «The bucket limit been saved successfully.» appears; the «Doing» header shows 0/2 |
| 3 | In «Doing», add one task | The «Doing» header shows 1/2; the headers of «To-Do» and «Done» show no number |

---

### TC-KANBAN-006 Bucket with a limit shows tasks/limit with the setting on
**Priority:** High · **Area:** KANBAN · **Source:** AC5 + atlas project-kanban-board.md
**Preconditions:** Create a project; on the «Kanban» tab set the limit of «Doing» to 2 via «Bucket options» and add one task in «Doing». On «General Settings» the checkbox «Always show task count on Kanban buckets» is checked and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Open the project and click the «Kanban» tab | The «Doing» header shows 1/2 |
| 2 | Look at the header of «Done» | The «Done» header shows 0, without a limit |

---

### TC-KANBAN-007 The setting stays on after reloading the settings page
**Priority:** Medium · **Area:** KANBAN · **Source:** AC6 + atlas user-settings-general.md
**Preconditions:** Logged in as a test user; on «General Settings» with the checkbox «Always show task count on Kanban buckets» unchecked.

| # | Step | Expected |
|---|---|---|
| 1 | Check «Always show task count on Kanban buckets» and click «Save» | The message «The settings were successfully updated.» appears |
| 2 | Reload the page | The checkbox «Always show task count on Kanban buckets» is checked |

---

### TC-KANBAN-008 List-view task goes to a default bucket that is not the first
**Priority:** High · **Area:** KANBAN · **Source:** AC7 + team file answers.md + atlas project-kanban-board.md
**Preconditions:** Create a project. On the «Kanban» tab open «Bucket options» of «Doing» and click «Default bucket».

| # | Step | Expected |
|---|---|---|
| 1 | Check the message after clicking «Default bucket» | The message «The default bucket has been saved successfully.» appears |
| 2 | Click the «List» tab, type a task title in «Add a task…» and press Enter | The task is added to the list |
| 3 | Click the «Kanban» tab | The task is in «Doing»; «To-Do» and «Done» have no tasks |

---

### TC-KANBAN-009 Changing the default bucket moves only later tasks
**Priority:** High · **Area:** KANBAN · **Source:** AC8 + team file answers.md + atlas project-kanban-board.md
**Preconditions:** Create a project. Make «Doing» the default bucket (Kanban tab, «Bucket options» of «Doing», «Default bucket»). In the List view add task A; it is in «Doing» on the board.

| # | Step | Expected |
|---|---|---|
| 1 | On the «Kanban» tab open «Bucket options» of «To-Do» and click «Default bucket» | The message «The default bucket has been saved successfully.» appears |
| 2 | Click the «List» tab, add task B in «Add a task…» and press Enter | Task B is added to the list |
| 3 | Click the «Kanban» tab | Task B is in «To-Do»; task A is still in «Doing» |

---

### TC-KANBAN-010 Add button text depends on whether the bucket has tasks
**Priority:** Medium · **Area:** KANBAN · **Source:** AC9 + atlas project-kanban-board.md
**Preconditions:** Create a project (no tasks).

| # | Step | Expected |
|---|---|---|
| 1 | Open the project and click the «Kanban» tab | The buckets «To-Do», «Doing» and «Done» each have a button «Add a task» |
| 2 | In the List view add a task (it goes to the default bucket «To-Do»), then click the «Kanban» tab | «To-Do» shows the task and a button «Add another task»; «Doing» and «Done» still show «Add a task» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| – | No mismatches | – | – | – |

## Answered by a team file
- AC7: answers.md: «a task added from the project's List view goes into the bucket that is marked as "Default bucket", even when that bucket is not the first one from the left» (followed; the app matches).
- AC8: answers.md: «Tasks that are already on the board stay in their buckets when the default bucket is changed; only tasks added afterwards go to the new default bucket» (followed; the app matches).

## Also seen
- The bucket limit message reads «The bucket limit been saved successfully.» (lacks "has"; already in the atlas).
- Setting «Default bucket» shows the message «The default bucket has been saved successfully.»
- With the setting on and a limit set, the header shows «1/2», not a separate count.

## Not checked, and why
- answers.md: «The Done bucket is not used for new tasks unless it is also the default bucket»: not tried (the Done bucket was never made default, and no task was added while another default was set to check Done stays empty beyond the empty Done bucket seen).
- Setting on, a task in the first bucket made default, with a limit already reached in the default bucket: not tried.
- Cancel/second-choice dialogs and drag and drop on the board: not tried (outside the ticket's criteria).
- Other settings on General Settings: not tried.

## Test data
- Created: project reconqa-c8ec1fac; tasks reconqa-169d781e, reconqa-84242974 (all via the UI).
- Deleted: the project, via «Delete this project» → «Do it!»; its 2 tasks went to the trash with it (trash not emptied; they are deleted by the app after 30 days).
- Changed: the setting «Always show task count on Kanban buckets» was off at the start and is left on (saved).
