<!-- file: cases.md -->
# Test cases: kanban-buckets-followup-4

Run against http://127.0.0.1:3456 (Vikunja). Project "QA t5" (id 2), kanban view 8, buckets To-Do(4) / Doing(5) / Done(6). Most steps ran through the REST API, which is what the UI calls. The UI was checked only for the placeholder and the bucket header.

## Test cases

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| 1 | 1 | Click the add button in a bucket | Field with placeholder "Enter the new task title…" | Placeholder matches. The button reads "Add another task", not "Add a task". | PASS (label differs from the ticket text, minor) |
| 2 | 2 | Add A, then B, to To-Do with `bucket_id=4` | Order A, B (B at the bottom) | Order is B (pos 32768), A (pos 65536). B is on top. | **FAIL** |
| 3 | 3 | Set the To-Do limit to 2 and add 2 tasks. Then try a 3rd. | Header "2/2", "Limit reached", add disabled | API refuses the 3rd task with error 10004. The header and disabled button were seen only at 5/2 (see 4). | PASS (partial) |
| 4 | 4 | Reload the board with the full bucket | Still shows full | After reload the header shows "Limit reached" and the add button is disabled. | PASS |
| 5 | 5 | Add a task without `bucket_id` (List view), then read the board | Task is in a bucket, and the same one after reload | L1 and L2 report `bucket_id: 0` on create. They show up in To-Do (the default bucket) on the board. | PASS on the board, but see note 1 |
| 6 | 6 | Add L1 and then L2 from the List view | L2 above L1, at the top of the bucket | To-Do shows L2, L1, B, A. | PASS |
| 7 | 7 | Set the default bucket to Doing, then add L3 and L4 from the List view | They go to Doing, and To-Do (the first bucket) gets none | Doing shows L4, L3. To-Do is unchanged. | PASS |
| 8 | 8 | Mark L3 as done | L3 moves to the Done bucket | The response has `bucket_id: 0`. L3 is in Done on the board. | PASS |
| 9 | 9 | Delete the Doing bucket, which holds L4#6 | L4 keeps #6 and moves to another bucket | L4 stays #6 and moves to To-Do. All other indexes are unchanged. | PASS |

## Mismatches

1. **AC2 fails.** A task added to a bucket is placed at the top, above earlier tasks, not at the bottom. Cases 2 and 6 show this. List-view adds also land on top, which matches AC6. Because of that, I can't tell the two behaviors apart.
2. **Limit is not enforced on every path (related to AC3/4).** After the deletion in case 9, the To-Do bucket holds 5 tasks with a limit of 2. The header reads "5/2 Limit reached". The API blocked the 3rd add with a `bucket_id`, but adds without a `bucket_id` (L1, L2, L4's move) went over the limit. The "2/2" in the ticket can't be reached this way.
3. **Add button label.** It reads "Add another task" on a bucket that already has tasks. The ticket says "Add a task". I didn't check an empty bucket. This is low severity.

## Not covered
- The full UI flow: typing a title in the bucket field and pressing Enter.
- A "2/2" header seen in the UI. The 5/2 header was the nearest case.
- A UI List-view add. I used the same API call with no `bucket_id`.
