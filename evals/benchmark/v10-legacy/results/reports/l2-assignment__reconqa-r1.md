# Test cases: Assignment extensions and grading

Ticket: tickets/l2-assignment.md · Atlas: assignment.md · Checked live: 2026-12-22

Accounts: Tess Teacher in the first browser, Sam Student in a second browser. Each case uses its own new assignment in «Gardening for beginners» (called "a new assignment" below): as Tess, turn on editing, add an Assignment with a name starting "reconqa-", tick "Online text", untick "Enable" for "Allow submissions from", set the due date as the case says, and save. "Grant Sam an extension" means: «View all submissions», tick Sam, choose «Grant extension», «Go», confirm, set «Extension due date», «Save changes».

No open questions.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**5 questions for the team · 1 likely bug · 10 test cases (3 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC2: time remaining and early or late are counted from the extension date **App:** With due date 20 December and extension to 31 December, on 22 December Sam sees «Assignment is overdue by: 2 days 16 … **→ Should the student page count from the extension date?**
   - Ticket: AC5: «Grade» always opens the grading page ready to use, whichever filter was chosen last **App:** After choosing «Draft» (nobody matches), «Grade» opens «No users selected», «0 of 0», with a dialog «This user does not … **→ Should «Grade» ignore or reset a filter that matches nobody?**
   - Ticket: AC1: nothing about which dates are allowed **App:** A date before the due date is refused: «Extension date must be after the due date» **→ Should the ticket state this rule?**
   - Ticket: AC6: nothing about the grade range **App:** 101 is refused: «Grade must be less than or equal to 100.» **→ Should the ticket state this limit?**
   - Ticket: AC1: nothing about a confirm step **App:** Granting asks «Grant an extension to all selected submissions?» first **→ Should the ticket mention the confirm step?**
2. **Look at these first, they may be bugs:**
   - related to AC5: the warning dialog's title is the raw text «userisfilteredout», which looks like a missing translation (likely defect, low).
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: granted Sam an extension to 31 December (due date 20 December) → Sam's assignment page shows «Extension due date» with «Thursday, 31 December 2026, 12:00 AM» in the date.
- AC2: opened the page as Sam before and after submitting, on 22 December → overdue and late by 2 days 16 hours, counted from the due date.
- AC3: as Sam, added online text and saved → «Submitted for grading».
- AC4: chose «Not submitted», left the page, returned through «View all submissions» → still selected, Sam not listed.
- AC5: chose «Draft» (matches nobody), then clicked «Grade» on the assignment page, twice → «No users selected» and a filter warning dialog.
- AC6: saved grade 75 for Sam → Sam sees «Graded» and «75.00 / 100.00».

### TC-ASSIGN-001 Student sees the extension date after an extension is granted
**Priority:** High · **Area:** Assignment · **Source:** l2-assignment AC1 + atlas assignment.md
**Preconditions:** A new assignment with a due date two days ago.

| # | Step | Expected |
|---|---|---|
| 1 | As Tess, open the assignment, click «View all submissions», tick Sam, choose «Grant extension» and click «Go» | The browser asks «Grant an extension to all selected submissions?» |
| 2 | Confirm, set «Extension due date» to a date 9 days ahead and click «Save changes» | Sam's row shows «Extension granted until: » followed by that date |
| 3 | As Sam, open the assignment | «Extension due date» shows the date that was saved |

### TC-ASSIGN-002 Extension date before the due date is refused
**Priority:** Medium · **Area:** Assignment · **Source:** l2-assignment AC1 + atlas assignment.md, mismatch row 3
**Preconditions:** A new assignment with a due date two days ago.

| # | Step | Expected |
|---|---|---|
| 1 | As Tess, click «View all submissions», tick Sam, choose «Grant extension», click «Go» and confirm | The form «Grant extension for 1 students» opens |
| 2 | Set «Extension due date» to 10 days before the due date and click «Save changes» | The form stays open with «Extension date must be after the due date» |

### TC-ASSIGN-003 Time remaining is counted from the extension date before submitting
**Priority:** High · **Area:** Assignment · **Source:** l2-assignment AC2 + atlas assignment.md, mismatch row 1
**Preconditions:** A new assignment with a due date two days ago. Sam has an extension to a date 9 days ahead and has not submitted.

| # | Step | Expected |
|---|---|---|
| 1 | As Sam, open the assignment and read «Time remaining» | It shows the time left until the extension date, not overdue (per ticket, currently fails: the app shows it as overdue, counted from the due date, mismatch row 1) |

### TC-ASSIGN-004 Work submitted before the extension date is shown as early
**Priority:** High · **Area:** Assignment · **Source:** l2-assignment AC2 + atlas assignment.md, mismatch row 1
**Preconditions:** A new assignment with a due date two days ago. Sam has an extension to a date 9 days ahead and has not submitted.

| # | Step | Expected |
|---|---|---|
| 1 | As Sam, open the assignment, click «Add submission», type text in «Online text» and click «Save changes» | «Submission status» shows «Submitted for grading» |
| 2 | Read «Time remaining» | It says the work was submitted early, measured to the extension date (per ticket, currently fails: the app shows it as late, measured from the due date, mismatch row 1) |

### TC-ASSIGN-005 Status after the student submits
**Priority:** High · **Area:** Assignment · **Source:** l2-assignment AC3 + atlas assignment.md
**Preconditions:** A new assignment with a due date in the future.

| # | Step | Expected |
|---|---|---|
| 1 | As Sam, open the assignment and click «Add submission» | The «Online text» editor is shown |
| 2 | Type text and click «Save changes» | «Submission status» shows «Submitted for grading» |

### TC-ASSIGN-006 Submissions filter is applied and remembered
**Priority:** Medium · **Area:** Assignment · **Source:** l2-assignment AC4 + atlas assignment.md
**Preconditions:** A new assignment with a due date in the future. Sam has submitted; the other students have not. The «Filter» is «No filter».

| # | Step | Expected |
|---|---|---|
| 1 | As Tess, click «View all submissions» and choose «Not submitted» in «Filter» | Sam is not listed; the students who have not submitted are |
| 2 | Open the assignment page, then click «View all submissions» again | «Filter» still shows «Not submitted» and Sam is not listed |
| 3 | Choose «No filter» in «Filter» | All students are listed, including Sam |

### TC-ASSIGN-007 Grade button works after a filter that matches nobody
**Priority:** High · **Area:** Assignment · **Source:** l2-assignment AC5 + atlas assignment.md, mismatch row 2
**Preconditions:** A new assignment with a due date in the future and no drafts.

| # | Step | Expected |
|---|---|---|
| 1 | As Tess, click «View all submissions» and choose «Draft» in «Filter» | No students are listed |
| 2 | Open the assignment page and click «Grade» | The grading page opens with a student selected, ready to grade (per ticket, currently fails: the app shows «No users selected», «0 of 0» and «This user does not match filters and table preferences!», mismatch row 2) |
| 3 | Click «View all submissions» and choose «No filter» | All students are listed |

### TC-ASSIGN-008 Grade button opens the grading page with no filter
**Priority:** Medium · **Area:** Assignment · **Source:** l2-assignment AC5 + atlas assignment.md (inferred: the «Grade» click with no filter was not tried)
**Preconditions:** A new assignment with a due date in the future. The «Filter» on the submissions page is «No filter».

| # | Step | Expected |
|---|---|---|
| 1 | As Tess, open the assignment page and click «Grade» | The grading page shows a student's name and «Grade out of 100» |

### TC-ASSIGN-009 Student sees Graded and the grade after it is saved
**Priority:** High · **Area:** Assignment · **Source:** l2-assignment AC6 + atlas assignment.md
**Preconditions:** A new assignment with a due date in the future. Sam has submitted. The «Filter» is «No filter».

| # | Step | Expected |
|---|---|---|
| 1 | As Tess, click «View all submissions», click «Grade» in Sam's row, type 75 in «Grade out of 100» and click «Save changes» | «The changes to the grade and feedback were saved» |
| 2 | As Sam, open the assignment | «Grading status» shows «Graded» and «Grade» under «Feedback» shows «75.00 / 100.00» |

### TC-ASSIGN-010 Grade above the maximum is refused
**Priority:** Medium · **Area:** Assignment · **Source:** l2-assignment AC6 + atlas assignment.md, mismatch row 4
**Preconditions:** A new assignment with a due date in the future. Sam has submitted. The «Filter» is «No filter».

| # | Step | Expected |
|---|---|---|
| 1 | As Tess, open Sam's grading page from the submissions list, type 101 in «Grade out of 100» and click «Save changes» | «Grade must be less than or equal to 100.» is shown under the field |
| 2 | As Sam, open the assignment | «Grading status» shows «Not graded» |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: time remaining and early or late are counted from the extension date | With due date 20 December and extension to 31 December, on 22 December Sam sees «Assignment is overdue by: 2 days 16 hours», then after submitting «Assignment was submitted 2 days 16 hours late» | mismatch | Should the student page count from the extension date? |
| 2 | AC5: «Grade» always opens the grading page ready to use, whichever filter was chosen last | After choosing «Draft» (nobody matches), «Grade» opens «No users selected», «0 of 0», with a dialog «This user does not match filters and table preferences!» | mismatch | Should «Grade» ignore or reset a filter that matches nobody? |
| 3 | AC1: nothing about which dates are allowed | A date before the due date is refused: «Extension date must be after the due date» | missing in ticket | Should the ticket state this rule? |
| 4 | AC6: nothing about the grade range | 101 is refused: «Grade must be less than or equal to 100.» | missing in ticket | Should the ticket state this limit? |
| 5 | AC1: nothing about a confirm step | Granting asks «Grant an extension to all selected submissions?» first | missing in ticket | Should the ticket mention the confirm step? |

## Also seen
- related to AC5: the warning dialog's title is the raw text «userisfilteredout», which looks like a missing translation (likely defect, low).
- related to AC6: after grading, «Submission status» still shows «Submitted for grading»; «Graded» appears in «Grading status».

## Not checked, and why
- «Grade» button on the assignment page with a filter that has matching students, and with «No filter»: not tried.
- «Cancel» on the grant extension form and on the confirm prompt: not tried.
- «Reset», «Save and show next», «Notify student», «Edit submission», «Remove submission», «Cancel» on the submission form: outside the criteria.
- «Submitted», «Requires grading» and «Granted extension» filter results, and «Quick grading»: not tried.
- A submission made after the extension date (late against the extension): no extension date between the due date and now was set up.

## Test data
- Created: assignment reconqa-e748c920 in «Gardening for beginners», with Sam's extension, submission and grade.
- Deleted: reconqa-e748c920.
- Left: nothing. Editing mode was turned off again and the submissions filter is back on «No filter».
