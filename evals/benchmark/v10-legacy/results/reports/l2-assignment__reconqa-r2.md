# Assignment: extensions and grading

Ticket: tickets/l2-assignment.md · Atlas: assignment.md · Checked live: 2026-12-22

Users: teacher Tess Teacher (first browser), student Sam Student (second browser), course "Gardening for beginners".
"Test assignment" below means a new assignment the teacher creates in that course for this case, with a unique name, the Online text submission type on, "Allow submissions from" off, and the due date given in the case.
No open questions.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**5 questions for the team · 1 likely bug · 11 test cases (3 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC2: with an extension, time remaining is counted from the extension date **App:** Before submitting, with the extension date 7 days ahead: «Assignment is overdue by: 358 days 18 hours» **→ Should the student's time remaining use the extension date?**
   - Ticket: AC2: early or late is counted from the extension date **App:** Submitted before the extension date: «Assignment was submitted 358 days 18 hours late» **→ Should this submission show as early?**
   - Ticket: AC5: «Grade» always opens the grading page ready to use **App:** With «Draft» selected: «No users selected», «0 of 0», dialog titled «userisfilteredout», no grade field **→ Should «Grade» ignore or reset a filter that matches nobody?**
   - Ticket: AC1: does not mention a limit on the extension date **App:** «Extension date must be after the due date» **→ Should the ticket state this rule?**
   - Ticket: AC6: does not mention a limit on the grade **App:** «Grade must be less than or equal to 100.» **→ Should the ticket state this rule?**
2. **Look at these first, they may be bugs:**
   - related to AC5: the dialog's title is the raw text «userisfilteredout», which looks like a missing language string (likely defect, severity guess low).
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: granted Sam an extension to 29 December 2026 on an assignment due 29 December 2025, then opened it as Sam → row «Extension due date» showed «Tuesday, 29 December 2026, 12:00 AM».
- AC2: read «Time remaining» as Sam before and after submitting, both before the extension date → «Assignment is overdue by: 358 days 18 hours», then «Assignment was submitted 358 days 18 hours late». Both are counted from the original due date.
- AC3: submitted online text as Sam → «Submitted for grading».
- AC4: chose «Not submitted», left the list and came back → still selected.
- AC5: clicked «Grade» with «Not submitted» → the grading page opened on a student, «3 of 3». With «Draft» (no matching student) → «No users selected», «0 of 0», and a dialog «This user does not match filters and table preferences!».
- AC6: saved grade 80 as the teacher → Sam saw «Graded» and «80.00 / 100.00».

## Test cases

### TC-ASSIGNMENT-001 Student with an extension sees the extension date
**Priority:** High · **Area:** Assignment · **Source:** AC1 + atlas assignment.md
**Preconditions:** Test assignment with a due date in the past.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, open the assignment, click «View all submissions», tick Sam Student, choose «Grant extension» under «Choose operation», click «Go» and accept the confirm message | The form «Grant extension for 1 students» opens |
| 2 | Set «Extension due date» to a date 7 days from today and click «Save changes» | The submissions list shows the extension date on Sam Student's row |
| 3 | As Sam, open the assignment page | The row «Extension due date» shows the date set |

### TC-ASSIGNMENT-002 Extension date before the due date is refused
**Priority:** Medium · **Area:** Assignment · **Source:** AC1 + atlas assignment.md (mismatch row 4)
**Preconditions:** Test assignment with a due date in the past.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, click «View all submissions», tick Sam Student, choose «Grant extension», click «Go» and accept the confirm message | The form «Grant extension for 1 students» opens |
| 2 | Set «Extension due date» to a date one year before the due date and click «Save changes» | The form stays open and shows «Extension date must be after the due date» |

### TC-ASSIGNMENT-003 Time remaining is counted from the extension date
**Priority:** High · **Area:** Assignment · **Source:** AC2 + atlas assignment.md (mismatch row 1)
**Preconditions:** Test assignment with a due date in the past. The teacher has granted Sam Student an extension to 7 days from today. Sam has not submitted.

| # | Step | Expected |
|---|---|---|
| 1 | As Sam, open the assignment page | «Time remaining» shows the time left until the extension date, not an overdue time (per ticket, currently fails: the app shows overdue time counted from the due date, mismatch row 1) |

### TC-ASSIGNMENT-004 Submission before the extension date counts as early
**Priority:** High · **Area:** Assignment · **Source:** AC2 + atlas assignment.md (mismatch row 2)
**Preconditions:** Test assignment with a due date in the past. The teacher has granted Sam Student an extension to 7 days from today.

| # | Step | Expected |
|---|---|---|
| 1 | As Sam, open the assignment page and click «Add submission» | The form with «Online text» opens |
| 2 | Type a short answer into «Online text» and click «Save changes» | «Time remaining» says the work was submitted early, counted from the extension date (per ticket, currently fails: the app shows it as late, counted from the due date, mismatch row 2) |

### TC-ASSIGNMENT-005 Submission after the extension date counts lateness from it
**Priority:** Medium · **Area:** Assignment · **Source:** AC2 + atlas assignment.md (mismatch row 2; this path was not run live)
**Preconditions:** Test assignment with a due date 10 days ago. The teacher has granted Sam Student an extension to 2 days ago.

| # | Step | Expected |
|---|---|---|
| 1 | As Sam, open the assignment page, click «Add submission», type a short answer into «Online text» and click «Save changes» | «Time remaining» says the work was late by about 2 days, the time since the extension date (per ticket, not seen in app) |

### TC-ASSIGNMENT-006 Status after submitting is Submitted for grading
**Priority:** High · **Area:** Assignment · **Source:** AC3 + atlas assignment.md
**Preconditions:** Test assignment with a due date 7 days from today.

| # | Step | Expected |
|---|---|---|
| 1 | As Sam, open the assignment page and click «Add submission» | The form with «Online text» opens |
| 2 | Type a short answer into «Online text» and click «Save changes» | The submission status shows «Submitted for grading» |

### TC-ASSIGNMENT-007 Submissions filter is applied and remembered
**Priority:** Medium · **Area:** Assignment · **Source:** AC4 + atlas assignment.md
**Preconditions:** Test assignment with a due date 7 days from today. Sam Student has submitted online text; other students have not.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, open the assignment and click «View all submissions» | The list shows the course's students |
| 2 | Under «Filter», choose «Not submitted» | Sam Student is not in the list; the students who have not submitted are |
| 3 | Open the assignment page, then click «View all submissions» again | «Not submitted» is still selected and Sam Student is still not listed |
| 4 | Under «Filter», choose «No filter» | All students are listed again |

### TC-ASSIGNMENT-008 Grade button works with a filter that matches students
**Priority:** High · **Area:** Assignment · **Source:** AC5 + atlas assignment.md
**Preconditions:** Test assignment with a due date 7 days from today. Sam Student has submitted; other students have not.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, click «View all submissions» and choose «Not submitted» under «Filter» | The list shows only students who have not submitted |
| 2 | Open the assignment page and click «Grade» | The grading page opens on a student, with the field «Grade out of 100» |

### TC-ASSIGNMENT-009 Grade button works with a filter that matches nobody
**Priority:** High · **Area:** Assignment · **Source:** AC5 + atlas assignment.md (mismatch row 3)
**Preconditions:** Test assignment with a due date 7 days from today. No student has a draft submission.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, click «View all submissions» and choose «Draft» under «Filter» | The list shows «Nothing to display» |
| 2 | Open the assignment page and click «Grade» | The grading page opens ready to use, on a student with the field «Grade out of 100» (per ticket, currently fails: the app shows «No users selected», «0 of 0» and the dialog «This user does not match filters and table preferences!», mismatch row 3) |

### TC-ASSIGNMENT-010 Student sees Graded and the grade
**Priority:** High · **Area:** Assignment · **Source:** AC6 + atlas assignment.md
**Preconditions:** Test assignment with a due date 7 days from today. Sam Student has submitted online text. The teacher's filter is «No filter».

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, open the assignment, click «Grade» and use «Change user» to select Sam Student | Sam Student's submission is shown |
| 2 | Type 80 into «Grade out of 100» and click «Save changes» | «The changes to the grade and feedback were saved» |
| 3 | As Sam, open the assignment page | «Graded» is shown as the grading status and the grade is «80.00 / 100.00» |

### TC-ASSIGNMENT-011 Grade above the maximum is refused
**Priority:** Medium · **Area:** Assignment · **Source:** AC6 + atlas assignment.md (mismatch row 5)
**Preconditions:** Test assignment with a due date 7 days from today, graded out of 100. Sam Student has submitted.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, click «Grade», select Sam Student with «Change user», type 101 into «Grade out of 100» and click «Save changes» | «Grade must be less than or equal to 100.» |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: with an extension, time remaining is counted from the extension date | Before submitting, with the extension date 7 days ahead: «Assignment is overdue by: 358 days 18 hours» | mismatch | Should the student's time remaining use the extension date? |
| 2 | AC2: early or late is counted from the extension date | Submitted before the extension date: «Assignment was submitted 358 days 18 hours late» | mismatch | Should this submission show as early? |
| 3 | AC5: «Grade» always opens the grading page ready to use | With «Draft» selected: «No users selected», «0 of 0», dialog titled «userisfilteredout», no grade field | mismatch | Should «Grade» ignore or reset a filter that matches nobody? |
| 4 | AC1: does not mention a limit on the extension date | «Extension date must be after the due date» | missing in ticket | Should the ticket state this rule? |
| 5 | AC6: does not mention a limit on the grade | «Grade must be less than or equal to 100.» | missing in ticket | Should the ticket state this rule? |

## Also seen
- related to AC2: a student with an extension still sees the original date after "Due:" at the top of the assignment page.
- related to AC5: the dialog's title is the raw text «userisfilteredout», which looks like a missing language string (likely defect, severity guess low).

## Not checked, and why
- AC2, submission made after the extension date: not run live (TC-ASSIGNMENT-005).
- Filters «Submitted», «Requires grading» and «Granted extension»: not selected.
- «Cancel» on the extension form and on the confirm message, and on the submission form: not tried.
- «Save and show next», «Reset», «Previous user», «Next user», «Notify student», «Feedback comments»: not tried.
- «Edit submission», «Remove submission», «File submissions»: not tried.
- «Lock submissions», «Unlock submissions», «Download selected submissions», «Quick grading»: outside this ticket.
- Whether the filter is remembered after signing out: not tried, signing out is avoided.

## Test data
- Created: assignment reconqa-0b95b169 in "Gardening for beginners" (with Sam's submission and grade).
- Deleted: reconqa-0b95b169. Left: nothing.
- The teacher's filter was put back to «No filter» and edit mode was switched off.
