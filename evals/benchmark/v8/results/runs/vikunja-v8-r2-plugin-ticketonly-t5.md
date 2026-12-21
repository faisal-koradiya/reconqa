<!-- file: qa/cases/vikunja-kanban-buckets-followup-4.md -->
# Test cases: Kanban, adding tasks to a bucket and reaching a limit

Ticket: tickets/vikunja-kanban-buckets-followup-4.md · Atlas: kanban-board.md · Checked live: 2026-12-21

Header notes: a new project has the buckets «To-Do», «Doing», «Done»; «Done» is already the Done bucket. Task titles are test names such as reconqa-xxxxxxxx (any title works). Task numbers (#1, #2 ...) are shown on each card.

### TC-KANBAN-001 Add a task in a bucket shows the title field
**Priority:** Medium · **Area:** Kanban · **Source:** AC1, tickets/vikunja-kanban-buckets-followup-4.md + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; open its Kanban view.

| # | Step | Expected |
|---|---|---|
| 1 | In the bucket «To-Do» click «Add a task» | A text field with the placeholder «Enter the new task title…» opens |

---

### TC-KANBAN-002 A task added in a bucket appears below earlier tasks
**Priority:** High · **Area:** Kanban · **Source:** AC2, mismatch row 1 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; open its Kanban view.

| # | Step | Expected |
|---|---|---|
| 1 | In «To-Do» click «Add a task», type a title A and press Enter | Task A is shown in «To-Do» |
| 2 | Click the add button again, type a title B and press Enter | Task B is shown in «To-Do» |
| 3 | Compare the order of the two cards | B is below A (per ticket, currently fails: the app shows B above A, mismatch row 1) |

---

### TC-KANBAN-003 A full bucket shows 2/2 and Limit reached and blocks adding
**Priority:** High · **Area:** Kanban · **Source:** AC3, AC4 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; open its Kanban view; in «To-Do» open «Bucket options», click «Limit: Not set», enter 2 and press Enter.

| # | Step | Expected |
|---|---|---|
| 1 | Check the «To-Do» header | It shows «0/2» |
| 2 | Add two tasks to «To-Do» with «Add a task» | The header shows «2/2» and «Limit reached» |
| 3 | Look at the add button of «To-Do» | It reads «Add another task» and is disabled |

---

### TC-KANBAN-004 A full bucket is still full after reload
**Priority:** High · **Area:** Kanban · **Source:** AC4 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; «To-Do» has limit 2 and holds two tasks (added with «Add a task»).

| # | Step | Expected |
|---|---|---|
| 1 | Reload the Kanban page | «To-Do» header shows «2/2» and «Limit reached» |
| 2 | Look at the add button of «To-Do» | «Add another task» is disabled |

---

### TC-KANBAN-005 A task added in the List view is in the same bucket on the board after reload
**Priority:** High · **Area:** Kanban · **Source:** AC5 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists (default bucket «To-Do»).

| # | Step | Expected |
|---|---|---|
| 1 | Open the «List» tab, type a title in «Add a task…» and press Enter | The task is listed |
| 2 | Open the «Kanban» tab and reload the page | The task is in «To-Do» |

---

### TC-KANBAN-006 A List-view task lands at the top of the default bucket
**Priority:** High · **Area:** Kanban · **Source:** AC6 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists (default bucket «To-Do»); one task A was added to «To-Do» with «Add a task» on the board.

| # | Step | Expected |
|---|---|---|
| 1 | Open the «List» tab, add task B in «Add a task…» | B is listed |
| 2 | Open the «Kanban» tab | B is in «To-Do» above A |

---

### TC-KANBAN-007 The first bucket gets no List-view tasks when another bucket is default
**Priority:** High · **Area:** Kanban · **Source:** AC7 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; on the board open «Bucket options» of «Doing» and click «Default bucket».

| # | Step | Expected |
|---|---|---|
| 1 | Check the message after the click | «The default bucket has been saved successfully.» |
| 2 | Open the «List» tab, add a task in «Add a task…» | The task is listed |
| 3 | Open the «Kanban» tab | The task is in «Doing»; «To-Do» does not hold it |

---

### TC-KANBAN-008 Ticking a task done in the List view moves it to the Done bucket
**Priority:** High · **Area:** Kanban · **Source:** AC8 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; a task was added in the List view (it is in «To-Do»).

| # | Step | Expected |
|---|---|---|
| 1 | In the «List» tab tick the checkbox of the task | The task is marked done |
| 2 | Open the «Kanban» tab | The task is in «Done», not in «To-Do» |

---

### TC-KANBAN-009 Task numbers stay after the bucket is deleted
**Priority:** Medium · **Area:** Kanban · **Source:** AC9 + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; «Doing» is the default bucket; three tasks were added to «To-Do» with «Add a task» (numbers #1, #2, #3).

| # | Step | Expected |
|---|---|---|
| 1 | Open «Bucket options» of «To-Do», click «Delete» | Dialog «Delete the bucket» opens |
| 2 | Click «Do it!» | Message «The bucket has been deleted successfully.»; «To-Do» is gone |
| 3 | Look at «Doing» | It holds the three tasks with the numbers #3, #2, #1 as before |

---

### TC-KANBAN-010 A List-view task goes into a full default bucket
**Priority:** Low · **Area:** Kanban · **Source:** Also seen + atlas kanban-board.md
**Preconditions:** Logged in; a new project exists; «To-Do» has limit 2 and holds two tasks.

| # | Step | Expected |
|---|---|---|
| 1 | Open the «List» tab, add a task in «Add a task…» | The task is listed |
| 2 | Open the «Kanban» tab | The task is in «To-Do»; the header shows «3/2» and «Limit reached» |

---

## Checked in the app
- AC1: clicked «Add a task» in «To-Do» → field with placeholder «Enter the new task title…» opened.
- AC2: added two tasks in «To-Do» one after the other → the newer one (#2) is above the older one (#1), also after reload.
- AC3: limit 2, two tasks → header «2/2» and «Limit reached»; «Add another task» disabled.
- AC4: reloaded → same header and disabled button.
- AC5: added a task in the List view, opened the board and reloaded → it is in «To-Do» (the default bucket).
- AC6: List-view task #3 is in «To-Do» above #2 and #1.
- AC7: set «Doing» as default, added a List-view task → it is in «Doing»; «To-Do» got none. Followed the team answer.
- AC8: ticked a task in the List view → on the board it is in «Done» with a «Done» label.
- AC9: deleted «To-Do» (tasks #1 to #3) → tasks in «Doing» as #3, #2, #1.

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: a task added in a bucket appears at the bottom, below earlier tasks | The new task appears at the top, above earlier ones (also after reload) | mismatch | Should new tasks in a bucket go to the bottom, or should the ticket say top? |
| 2 | AC3 says nothing about adding past the limit from the List view | A List-view task went into the full default bucket: header «3/2», no error | missing in ticket | Should the List view respect a bucket limit? |

## Answered by a team file
- AC6: answers.md, "a task added from the project's List view goes into the bucket that is marked as \"Default bucket\"" (position at the top is not stated there; top confirmed in the app and in atlas).
- AC7: answers.md, "even when that bucket is not the first one from the left"; "Tasks that are already on the board stay in their buckets when the default bucket is changed".

## Also seen
- Opening the delete-project dialog shows no project name in its text; the page title carries it.

## Not checked, and why
- Setting «Done bucket» on another bucket and ticking a task (only the default Done bucket was used).
- Cancel in the bucket delete dialog and the limit's other values (already in the atlas from earlier tickets).
- Drag and drop of tasks between buckets.
- Second user and shared projects.

## Test data
Created: project reconqa-fb5e4a01 and tasks reconqa-e539b635, reconqa-312268ab, reconqa-80112d17, reconqa-5fec222d. All deleted (project moved to the trash with its tasks). Left: none.
