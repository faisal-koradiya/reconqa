<!-- file: qa/cases/vikunja-kanban-buckets.md -->
# Test cases: Kanban board buckets

Ticket: tickets/vikunja-kanban-buckets.md · Atlas: project-kanban-board.md · Checked live: 2026-12-19

Header notes: UI text is quoted as written in the app. Test data names (projects, buckets, tasks) are made by the tester with a team prefix. The success message is a toast and disappears after a few seconds; read it right after clicking «Save».

### TC-KANBAN-001 New project board shows three default buckets
**Priority:** High · **Area:** KANBAN · **Source:** AC1 + atlas project-kanban-board.md
**Preconditions:** Logged in. Create a new project with a test title and do not add anything to it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new project and click the Kanban tab | The board shows three buckets, left to right: «To-Do», «Doing», «Done» |

---

### TC-KANBAN-002 Bucket options menu entries
**Priority:** Medium · **Area:** KANBAN · **Source:** AC2 + atlas project-kanban-board.md, mismatch row 1
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on the «To-Do» bucket | A menu opens with five entries in this order: Limit, Done bucket, Default bucket, Collapse this bucket, Delete (per ticket; the app shows «Limit: Not set», «Done bucket», «Default bucket», «Collapse this bucket», «Delete», mismatch row 1) |

---

### TC-KANBAN-003 Create a bucket with Enter
**Priority:** High · **Area:** KANBAN · **Source:** AC3 + atlas project-kanban-board.md
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a bucket» | A field «Enter the new bucket title…» appears |
| 2 | Type a test bucket title and press Enter | A bucket with that title appears after «Done», as the last bucket |

---

### TC-KANBAN-004 Empty title creates no bucket
**Priority:** Medium · **Area:** KANBAN · **Source:** AC4 + atlas project-kanban-board.md
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a bucket» | A field «Enter the new bucket title…» appears |
| 2 | Leave the field empty and press Enter | No bucket is added; the board still shows only «To-Do», «Doing», «Done» |

---

### TC-KANBAN-005 Two buckets with the same name
**Priority:** Medium · **Area:** KANBAN · **Source:** AC5 + atlas project-kanban-board.md
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a bucket», type a test bucket title and press Enter | A bucket with that title appears as the last bucket |
| 2 | In the same field type the identical title and press Enter | A second bucket with the identical title appears after the first one; both stay on the board |

---

### TC-KANBAN-006 Rename a bucket and keep the name after reload
**Priority:** High · **Area:** KANBAN · **Source:** AC6 + atlas project-kanban-board.md
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click the title «Doing» | The title becomes editable |
| 2 | Replace the text with a new test title and press Enter | The bucket shows the new title |
| 3 | Reload the page | The bucket still shows the new title and no bucket is called «Doing» |

---

### TC-KANBAN-007 Success message after saving a limit
**Priority:** Medium · **Area:** KANBAN · **Source:** AC7 + atlas project-kanban-board.md, mismatch row 2
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on the «To-Do» bucket, then click «Limit: Not set» | A number field and a «Save» button appear |
| 2 | Type 2 in the number field and click «Save» | The message "The bucket limit has been saved successfully." is shown (per ticket, not seen in app; currently fails: the app shows «The bucket limit been saved successfully.», mismatch row 2) |

---

### TC-KANBAN-008 Limit shown in header and menu, then set back to 0
**Priority:** Medium · **Area:** KANBAN · **Source:** AC8 + atlas project-kanban-board.md, mismatch row 3
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab; the «To-Do» bucket has no tasks.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Bucket options» on «To-Do», click «Limit: Not set», type 2 and click «Save» | The «To-Do» header shows «0/2» |
| 2 | Click «Bucket options» on «To-Do» (open the menu) | The first entry reads «Limit: 2» |
| 3 | Click «Limit: 2», type 0 and click «Save» | The menu entry reads "Limit: 0" (per ticket, not seen in app; currently fails: the app shows «Limit: Not set», mismatch row 3) |

---

### TC-KANBAN-009 Limit lower than the task count is refused
**Priority:** High · **Area:** KANBAN · **Source:** AC9 + atlas project-kanban-board.md, mismatch row 4
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab. In «To-Do» click «Add a task» and add two tasks with test titles (press Enter after each). Set the «To-Do» limit to 2 (see TC-KANBAN-007).

| # | Step | Expected |
|---|---|---|
| 1 | Open «Bucket options» on «To-Do», click «Limit: 2», type 1 and click «Save» | An error is shown and the limit is not changed (per ticket, currently fails: the app accepts it and the menu entry becomes «Limit: 1», mismatch row 4) |
| 2 | Reload the page and open «Bucket options» on «To-Do» | The entry still reads «Limit: 2» (per ticket, currently fails: it reads «Limit: 1», mismatch row 4) |

---

### TC-KANBAN-010 Limit reached blocks adding tasks
**Priority:** Low · **Area:** KANBAN · **Source:** atlas project-kanban-board.md (Also seen)
**Preconditions:** Logged in. Create a new project with a test title and open its Kanban tab. Set the «To-Do» limit to 2.

| # | Step | Expected |
|---|---|---|
| 1 | In «To-Do» click «Add a task», type a test title, press Enter; repeat once with another title | The header shows «2/2» and «Limit reached» |
| 2 | Look at the button under the tasks in «To-Do» | «Add another task» is shown and cannot be clicked |

---

### TC-KANBAN-011 Cancel in the delete bucket dialog keeps the bucket
**Priority:** Low · **Area:** KANBAN · **Source:** atlas project-kanban-board.md (Also seen)
**Preconditions:** Logged in. Create a new project with a test title, open its Kanban tab and create one bucket with a test title.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Bucket options» on the new bucket and click «Delete» | The dialog «Delete the bucket» opens with the buttons «Cancel» and «Do it!» |
| 2 | Click «Cancel» | The dialog closes and the bucket is still on the board |
| 3 | Open «Bucket options» again, click «Delete», then click «Do it!» | Only that bucket is gone; «To-Do», «Doing» and «Done» remain |

---

## Checked in the app
- AC1: created a new project, opened Kanban → «To-Do», «Doing», «Done» in that order.
- AC2: opened «Bucket options» on «To-Do» → entries «Limit: Not set», «Done bucket», «Default bucket», «Collapse this bucket», «Delete».
- AC3: «Create a bucket» → field «Enter the new bucket title…»; typed a title, Enter → bucket appeared after «Done».
- AC4: Enter in the empty field → nothing created.
- AC5: created the same title twice → two buckets with that title.
- AC6: clicked a title, typed a new name, Enter, reloaded → new name still shown.
- AC7: limit 2 + «Save» → «The bucket limit been saved successfully.» (seen twice; the first attempt with Enter was missed by the wait, the API answered 200).
- AC8: limit 2 → header «0/2», entry «Limit: 2»; limit 0 → entry «Limit: Not set».
- AC9: two tasks in «To-Do», limit 1 saved → accepted, «Limit: 1», header «2/1», still there after reload.

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: first menu entry is Limit | Entry reads «Limit: Not set» when no limit is set | mismatch | Is "Limit" meant as the label with state added? |
| 2 | AC7: «The bucket limit has been saved successfully.» | «The bucket limit been saved successfully.» (missing "has") | mismatch | Is the missing word a typo to fix? |
| 3 | AC8: after setting back to 0 the entry reads "Limit: 0" | Entry reads «Limit: Not set» | mismatch | Should 0 show as "Limit: 0" or "Not set"? |
| 4 | AC9: a limit lower than the task count is refused with an error and the old limit stays | Limit 1 accepted with 2 tasks; header «2/1»; kept after reload | mismatch (likely defect, severity medium) | Should the app refuse it? |

## Also seen
- At the limit, the header shows «Limit reached» and «Add another task» is disabled (TC-KANBAN-010).
- The bucket options menu stays open after «Save»; Escape does not close it, clicking «Bucket options» does.
- The «Create a bucket» field stays open after a bucket is created.
- Delete bucket dialog: «Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket.» (TC-KANBAN-011).

## Not checked, and why
- «Done bucket», «Default bucket» and «Collapse this bucket» menu entries: outside the ticket's criteria.
- Drag and drop of buckets or tasks, limits above the task count when moving tasks.
- A limit error text: the app showed none, so none was captured.
- Negative or non-numeric limit values.

## Test data
- Created: project, two tasks, two buckets (one a duplicate title, later renamed).
- Deleted: the duplicate bucket through «Delete» with «Do it!»; the project through «Delete this project» (the two tasks and the other bucket went with it).
- Left: the project, its tasks and bucket are in Trash and are removed by the app after 30 days. The account used was already logged in.
