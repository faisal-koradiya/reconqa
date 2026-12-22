<!-- file: cases.md -->
# Test cases: vikunja-kanban-buckets-followup-4

App: http://127.0.0.1:3456 (user `labuser`). Test project: "QA kanban" (id 2, Kanban view 8). Most cases were run through the REST API from the logged-in browser session. AC1–AC4 were also checked in the UI.

## Summary

| AC | Result |
|----|--------|
| 1 | PASS |
| 2 | **FAIL** |
| 3 | PASS |
| 4 | PASS |
| 5 | PASS |
| 6 | PASS |
| 7 | PASS |
| 8 | PASS |
| 9 | PASS |

## Mismatches

### M1 (AC2): a task added in a bucket lands at the TOP, not the bottom
- Steps: in the Kanban view, click the add button in the "Extra" bucket (which already held L4, L2, L1, T3, T2, T1), type "UI-added", press Enter.
- Expected: "UI-added" appears at the bottom, below the earlier tasks.
- Actual: "UI-added" (#10) appears first in the bucket, above L4 (#9), and stays there after the API is re-read. The API gives the same result: tasks created with `bucket_id` 5 (K1, then K2) come back as K2, K1, and T1, T2, T3 in bucket 4 come back as T3, T2, T1. Newest is always first.
- Note: this is the same ordering the ticket expects only for tasks added in the List view (AC6). Bucket adds and List adds currently behave identically.

### Minor wording difference (AC1, not a failure)
- The ticket calls the button "Add a task". The UI labels it "Add another task". The placeholder text is correct.

## Test cases

### TC1 (AC1): the add field and its placeholder
1. Open the board and click the add button in a bucket that is not full.
2. Expect an input with placeholder "Enter the new task title…".
- Result: PASS.

### TC2 (AC2): order of tasks added in a bucket
1. In a bucket that already holds several tasks, add a new one through the add button.
2. Expect the new task at the bottom.
- Result: **FAIL** (see M1).

### TC3 (AC3): a bucket at its limit
1. Set the limit of "Doing" to 2 and add two tasks to it.
2. Expect the header to show "2/2" and "Limit reached", and the add button to be disabled.
3. Try to add a third task through the API.
- Result: PASS. The header showed "2/2 Limit reached" and the button was disabled. The third task was rejected with HTTP 412 ("…already exceeded the limit of tasks it can hold").

### TC4 (AC4): the full state survives a reload
1. With "Doing" full, reload the board (`/projects/2/8`).
2. Expect "2/2", "Limit reached" and a disabled add button.
- Result: PASS.

### TC5 (AC5): a List-view task is in the same bucket after a reload
1. Add tasks L1 and L2 in the List view.
2. Reload and open the board.
3. Expect them in the default bucket, the same one in each load.
- Result: PASS. L1 and L2 were in "To-Do" (the default bucket) on every load.
- Note: the List view API returns `bucket_id: 0` for these tasks. Only the Kanban view endpoint shows the real bucket.

### TC6 (AC6): a List-view task goes to the top of its bucket
1. Add L1 and L2 in the List view while "To-Do" holds T1–T3.
2. Expect L2, L1, T3, T2, T1.
- Result: PASS.

### TC7 (AC7): another bucket is the default
1. Create the bucket "Extra" and make it the default bucket of the Kanban view.
2. Add L3 and L4 in the List view.
3. Expect the first bucket ("To-Do") to get neither.
- Result: PASS. Both landed in "Extra" and "To-Do" stayed unchanged.

### TC8 (AC8): ticking a task as done in the List view
1. Tick L3 as done.
2. Expect it in the bucket marked as Done bucket.
- Result: PASS. L3 moved to "Done" (done_bucket_id 6).

### TC9 (AC9): task numbers after a bucket is deleted
1. Delete the bucket "To-Do", which holds #3 to #7.
2. Expect its tasks to move to another bucket and keep their numbers.
- Result: PASS. The tasks moved to "Extra" with #3, #4, #5, #6 and #7 unchanged.

## Not covered
- Drag and drop between buckets.
- The List-view UI input itself; List adds were made through the API.
- Whether the bucket-delete move lands in the default bucket by design (the ticket does not say).
- The test project is left in place: project "QA kanban" (id 2).
