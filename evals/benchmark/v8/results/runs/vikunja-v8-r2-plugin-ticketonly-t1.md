<!-- file: qa/cases/vikunja-kanban-buckets.md -->
# Test cases: Kanban board buckets

Ticket: tickets/vikunja-kanban-buckets.md · Atlas: kanban-board.md · Checked live: 2026-12-19

Header notes: texts are quoted as written in the app. Every case starts signed in. Test data names come from the project's test-data list; create each project fresh as the preconditions say.

## Checked in the app
- AC1: created a project, opened «Kanban» → «To-Do», «Doing», «Done» in that order (match).
- AC2: opened «Bucket options» on «To-Do» → entries «Limit: Not set», «Done bucket», «Default bucket», «Collapse this bucket», «Delete» in the ticket's order; first entry is not plain "Limit" (mismatch row 1).
- AC3: clicked «Create a bucket», typed a title, pressed Enter → new bucket after «Done» (match).
- AC4: pressed Enter in the empty title field → no bucket added (match).
- AC5: created a second bucket with the same title → both shown (match).
- AC6: clicked a bucket title, selected all, typed a new name, pressed Enter, reloaded → new name still shown (match; my first try did not send Enter, the second did).
- AC7: saved limit 2 → «The bucket limit been saved successfully.» (mismatch row 2).
- AC8: header «0/2» and entry «Limit: 2» (match); after saving 0 the entry reads «Limit: Not set» (mismatch row 3).
- AC9: with 2 tasks in «To-Do», saved limit 1 → accepted with the success message, header «2/1» and «Limit reached» (mismatch row 4).

### TC-BUCKET-001 New board shows three default buckets
**Priority:** High · **Area:** Kanban buckets · **Source:** AC1 + atlas kanban-board.md
**Preconditions:** Signed in. Create a new project with a test-data name.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new project and click «Kanban» in the view tabs | Three buckets are shown in this order: «To-Do», «Doing», «Done» |

---

### TC-BUCKET-002 Bucket menu entries
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC2 + atlas kanban-board.md, mismatch row 1
**Preconditions:** Signed in. Create a new project and open its «Kanban» view.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on «To-Do» | Menu shows, in order: Limit, «Done bucket», «Default bucket», «Collapse this bucket», «Delete» (per ticket, currently differs: the first entry reads «Limit: Not set», mismatch row 1) |

---

### TC-BUCKET-003 Create a bucket
**Priority:** High · **Area:** Kanban buckets · **Source:** AC3 + atlas kanban-board.md
**Preconditions:** Signed in. Create a new project and open its «Kanban» view.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a bucket» | A title field «Enter the new bucket title…» appears |
| 2 | Type a test-data name and press Enter | A bucket with that name appears after «Done» |

---

### TC-BUCKET-004 Empty title creates nothing
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC4 + atlas kanban-board.md
**Preconditions:** Signed in. Create a new project and open its «Kanban» view.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a bucket» and press Enter without typing | Still three buckets: «To-Do», «Doing», «Done» |

---

### TC-BUCKET-005 Duplicate bucket names allowed
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC5 + atlas kanban-board.md
**Preconditions:** Signed in. Create a new project and open its «Kanban» view.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a bucket», type a test-data name, press Enter | A bucket with that name appears after «Done» |
| 2 | In the same field type the same name and press Enter | A second bucket with the same name appears after the first |

---

### TC-BUCKET-006 Rename a bucket
**Priority:** High · **Area:** Kanban buckets · **Source:** AC6 + atlas kanban-board.md
**Preconditions:** Signed in. Create a new project and open its «Kanban» view.

| # | Step | Expected |
|---|---|---|
| 1 | Click the title «Doing», select all its text, type a new test-data name, press Enter | The bucket shows the new name |
| 2 | Reload the page | The bucket still shows the new name |

---

### TC-BUCKET-007 Save a limit message
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC7 + atlas kanban-board.md, mismatch row 2
**Preconditions:** Signed in. Create a new project and open its «Kanban» view.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Bucket options» on «To-Do», click the Limit entry, type 2 in the number field and click «Save» | A message "The bucket limit has been saved successfully." is shown (per ticket, not seen in app; per ticket, currently fails: the app shows «The bucket limit been saved successfully.», mismatch row 2) |

---

### TC-BUCKET-008 Limit shown in header and menu
**Priority:** Medium · **Area:** Kanban buckets · **Source:** AC8 + atlas kanban-board.md, mismatch row 3
**Preconditions:** Signed in. Create a new project and open its «Kanban» view. «To-Do» has no tasks.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Bucket options» on «To-Do», click the Limit entry, type 2, click «Save» | The «To-Do» header shows «0/2» |
| 2 | Open «Bucket options» on «To-Do» | The first entry reads «Limit: 2» |
| 3 | Click the entry, type 0, click «Save», open «Bucket options» again | The first entry reads «Limit: 0» (per ticket, currently fails: the app shows «Limit: Not set», mismatch row 3) |

---

### TC-BUCKET-009 Limit below task count is refused
**Priority:** High · **Area:** Kanban buckets · **Source:** AC9 + atlas kanban-board.md, mismatch row 4
**Preconditions:** Signed in. Create a new project and open its «Kanban» view. In «To-Do» click «Add a task» and add two tasks with test-data names.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Bucket options» on «To-Do», click the Limit entry, type 3, click «Save» | The limit is saved; the header shows 2/3 |
| 2 | Open «Bucket options», click the Limit entry, type 1, click «Save» | An error is shown and the header still shows 2/3 (per ticket, currently fails: the app saves it, shows «2/1» and «Limit reached», mismatch row 4) |

---

### TC-BUCKET-010 Cancel in the delete-bucket dialog
**Priority:** Low · **Area:** Kanban buckets · **Source:** atlas kanban-board.md (extra check, see Also seen)
**Preconditions:** Signed in. Create a new project and open its «Kanban» view.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Bucket options» on «Doing» and click «Delete» | Dialog «Delete the bucket» with «Cancel» and «Do it!» |
| 2 | Click «Cancel» | The dialog closes and «Doing» is still shown |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: first menu entry is Limit | «Limit: Not set» when no limit is set | mismatch | Is the entry text "Limit" with the state appended acceptable? |
| 2 | AC7: «The bucket limit has been saved successfully.» | «The bucket limit been saved successfully.» (missing "has") | mismatch | Is the missing word a typo to fix? |
| 3 | AC8: after limit set back to 0 the entry reads «Limit: 0» | «Limit: Not set» | mismatch | Is 0 meant to display as "Not set"? |
| 4 | AC9: a limit lower than the task count is refused with an error, old limit stays | Limit 1 with 2 tasks saved, success message, header «2/1» and «Limit reached» | likely defect (severity medium) | Should the limit be refused? |

## Also seen
- Delete on a bucket opens «Delete the bucket»: «Are you sure you want to delete this bucket? This will not delete any tasks but move them into the default bucket.»
- At the limit, the bucket's add button reads «Add another task» and is disabled.
- The title field stays open after a bucket is created.

## Not checked, and why
- «Done bucket», «Default bucket» and «Collapse this bucket»: not part of the criteria; extras budget used on the limit and delete dialog.
- Confirming «Do it!» on bucket delete: not tried (the whole project was deleted instead for clean-up).
- AC8 second half and AC9 were only checked once each.

## Test data
- Created: project, 2 tasks, 2 buckets (one renamed during AC6), all in one test project.
- Deleted: the project, through «Delete this project»; its tasks and buckets went with it. The app moves them to the trash and removes them permanently after 30 days, so they remain in the trash until then.
