# Test cases: Assignment extensions and grading (tickets/l2-assignment.md)

App: http://127.0.0.1:8081. Run on 22 December 2026 as Tess Teacher and Sam Student, course "Gardening for beginners".

## Test data created (still on the site)

Both are online-text assignments, open from 1 December 2026. All dates are 12:00 AM.

| Activity | Due date | Sam's extension | State after the run |
|---|---|---|---|
| QA A ext future (`mod/assign/view.php?id=3`) | 21 Dec | 30 Dec (not yet reached) | Submitted, graded 75 |
| QA B ext past (`id=4`) | 10 Dec | 20 Dec (already passed) | Submitted, not graded |

The teacher's submission filter was set back to "No filter".

## Summary

| AC | Result |
|---|---|
| 1 Extension shown to the student | Pass |
| 2 Timing counted from the extension date | **Fail** (M1) |
| 3 Status after submitting | Pass |
| 4 Filter works and is remembered | Pass for what was checked |
| 5 "Grade" button always opens ready to use | **Fail** (M2) |
| 6 Student sees "Graded" and the grade | Pass |

## Mismatches

### M1 (AC2): time remaining and early/late use the original due date

Steps: give Sam an extension, then open the assignment as Sam before and after submitting.

| Case | Expected | Actual |
|---|---|---|
| A, before submitting | About 7 days 7 hours remaining | "Assignment is overdue by: 1 day 16 hours" |
| A, after submitting | Submitted about 7 days 7 hours early | "Assignment was submitted 1 day 16 hours late" |
| B, before submitting | Overdue by about 2 days 16 hours | "Assignment is overdue by: 12 days 16 hours" |
| B, after submitting | Submitted about 2 days 16 hours late | "Assignment was submitted 12 days 16 hours late" |

- "Extension due date" is shown correctly on the same page, so the page contradicts itself.
- The teacher's grading page for A also says "submitted 1 day 16 hours late".
- The teacher's submissions table did count B from the extension before submission ("overdue by: 2 days 16 hours"), so the views disagree.

### M2 (AC5): "Grade" opens an empty grading page under some filters

Steps: on the submissions page choose a filter, go back to the assignment page, click **Grade**.

| Filter | Students listed | Result of "Grade" |
|---|---|---|
| No filter | 4 | Opens (on Ana, "4 of 4") |
| Not submitted | Mia, Leo, Ana | Opens (on Ana, "3 of 3") |
| Submitted | Sam | **Fails** |
| Requires grading | Sam | **Fails** |
| Granted extension | Sam | **Fails** |
| Draft | none | **Error**, "0 of 0" |

- Failure shown: "No users selected" and a dialog titled `userisfilteredout`: "This user does not match filters and table preferences!". Screenshot: `.playwright-output/grade-submitted.png`.
- The page opened with `userid=7` (Ana) in the address even when Ana was not in the filtered list. That is the likely cause, but it was not confirmed in the code.
- "Submitted" and "Requires grading" also failed on assignment B.
- Workarounds: close the dialog and click the next-user arrow (checked with "Submitted"), or use "Grade" in the student's row of the submissions table.
- The dialog title is a raw internal key rather than readable text.

## Test cases

| ID | AC | Steps | Expected | Result |
|---|---|---|---|---|
| TC01 | 1 | Teacher: submissions > Sam > Edit > Grant extension, save | Table shows "Extension granted until" with the date | Pass (A, B) |
| TC02 | 1 | Sam opens the assignment | "Extension due date" shows the new date | Pass (A, B) |
| TC03 | 1 | Check other students' rows after granting Sam an extension | No extension on their rows | Not asserted: only Sam's row was checked after granting |
| TC04 | 2 | Future extension, before submitting | Time remaining counted to the extension | **Fail** (M1) |
| TC05 | 2 | Future extension, submit | Reported early against the extension | **Fail** (M1) |
| TC06 | 2 | Passed extension, before submitting | Overdue counted from the extension | **Fail** (M1) |
| TC07 | 2 | Passed extension, submit | Late counted from the extension | **Fail** (M1) |
| TC08 | 3 | Sam adds online text and saves | Status "Submitted for grading" | Pass (A, B) |
| TC09 | 4 | Apply each of the six filter options | Only matching students listed | Pass for the lists above |
| TC10 | 4 | Choose a filter, leave the page, return | Same filter still selected | Pass (all six) |
| TC11 | 4 | Choose a filter, log out, log in, return | Same filter still selected | Not run |
| TC12 | 5 | "Grade" with No filter / Not submitted | Grading page ready to use | Pass |
| TC13 | 5 | "Grade" with Submitted / Requires grading / Granted extension | Grading page ready to use | **Fail** (M2) |
| TC14 | 5 | "Grade" with a filter matching nobody | Usable page or a clear empty message, no error | **Fail** (M2) |
| TC15 | 6 | Teacher grades Sam 75 from the table row, saves | Save confirmed | Pass |
| TC16 | 6 | Sam reopens the assignment | "Graded" and 75.00 / 100.00 | Pass: "Grading status: Graded"; "Submission status" stays "Submitted for grading" |

## Not covered

- Extensions combined with a cut-off date.
- Group submissions, file submissions, blind marking and marking workflow.
- A second student's own view (only Sam's sign-in was available).
