# Manual test cases: extensions and grading

Source: `tickets/l2-assignment.md`. Checked in the app at http://127.0.0.1:8081 on Tuesday, 22 December 2026.
Text in quotes is copied from the screen. `<date>` stands for a date in the app's format, e.g. "Monday, 28 December 2026, 12:00 AM".

## Disagreements between the ticket and the app

| AC | Ticket says | App does | Cases |
|----|-------------|----------|-------|
| **2** | With an extension, time remaining and early/late are counted from the extension date. | The student page and the grading page count from the **original due date**. Extension in the future (28 Dec, due 20 Dec): before submitting, "Assignment is overdue by: 2 days 16 hours"; after submitting, "Assignment was submitted 2 days 16 hours late", although the work was about 5 days early for the extension. Extension already passed (21 Dec, due 10 Dec): "Assignment was submitted 12 days 16 hours late" instead of about 1 day 16 hours. The grading page header also shows "Due date: 20 December 2026, 12:00 AM", not the extension. | TC-03, TC-04, TC-05 |
| **5** | "Grade" on the assignment page always opens the grading page ready to use, whatever the filter. | With the filter on "Submitted", "Requires grading", "Granted extension" or "Draft", "Grade" opens "No users selected" and a popup titled "userisfilteredout" with "This user does not match filters and table preferences!". This happens **even when a student matches** ("1 of 1"). It worked with "No filter" and "Not submitted". In each run it tried to open the same student (Ana), who did not match the failing filters. | TC-09, TC-10 |

No disagreement found for AC 1, 3, 4 and 6, within the limits listed under "Not checked".

### Other observations (not covered by an acceptance criterion)
- **Extension equal to the due date is accepted** and saved ("Extension granted until: Tuesday, 29 December 2026, 12:00 AM" on an assignment due that moment), although the error for an earlier date says "Extension date must be after the due date".
- The popup title "userisfilteredout" looks like an internal code, not a title.
- The teacher's submissions table did count from the extension for a student who had not submitted ("Assignment is overdue by: 1 day 16 hours" for the 21 Dec extension), so it disagrees with what the student sees.

## Common steps: create an assignment
Each case lists its own values. To create the assignment, sign in as Tess Teacher, open "Gardening for beginners", turn on "Edit mode" and add an Assignment activity. Set:
- "Assignment name": as given in the case
- "Allow submissions from": 3 weeks before today
- "Due date": as given in the case
- "Cut-off date": not enabled
- "Remind me to grade by": not enabled
- "Online text": ticked
- "Require students to click the submit button": "No", unless the case says "Yes"

Then click "Save and display".

**Grant an extension:** open the assignment, click "View all submissions", open the "Edit" menu in the student's row, choose "Grant extension", set "Extension due date", click "Save changes".

**Submit as Sam:** open the assignment, click "Add submission", type in "Online text", click "Save changes".

Dates are relative to the day you run the case. "Today + 6 days" means 00:00 on that day.

---

## TC-01 Extension for one student is shown to that student (AC 1)
**Preconditions:** Create `qa-tc01`, due date = today − 2 days.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, open "Grant extension" for Sam Student. | Page shows "Grant extension for 1 students", "Selected users" with Sam Student, "Allow submissions from", "Due date" and the field "Extension due date". |
| 2 | Set "Extension due date" to today + 6 days, click "Save changes". | Submissions table: Sam's row shows "Extension granted until: `<date>`". Mia, Leo and Ana show no such line. |
| 3 | As Sam, open `qa-tc01`. | A row "Extension due date" shows the new date. "Due:" at the top still shows the original date. |

**Result on 22 Dec:** Pass.

## TC-02 Extension date limits (AC 1)
**Preconditions:** Create `qa-tc02`, due date = today + 7 days.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, open "Grant extension" for Sam. Set a date one day before the due date, click "Save changes". | "Extension date must be after the due date". |
| 2 | Open the form again. Set a date one day after the due date, click "Save changes". | Sam's row shows "Extension granted until: `<date>`". |
| 3 | Open "Grant extension" for Mia. Set exactly the due date and time, click "Save changes". | To be confirmed with the product owner: by the message in step 1 this should be rejected. **The app accepts it** and shows "Extension granted until: `<date>`". |

**Result on 22 Dec:** Steps 1–2 pass. Step 3 is an open question.

## TC-03 Time remaining before submitting, extension still open (AC 2)
**Preconditions:** Create `qa-tc03`, due date = today − 2 days. Grant Sam an extension to today + 6 days.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Sam, open `qa-tc03`. | "Time remaining" shows the time left until the extension date (about 5–6 days), not an overdue message. |

**Result on 22 Dec: FAIL.** Shows "Assignment is overdue by: 2 days 16 hours".

## TC-04 Submitting before the extension date counts as early (AC 2)
**Preconditions:** Create `qa-tc04`, due date = today − 2 days. Grant Sam an extension to today + 6 days.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Sam, submit an online text. | "Submission status" is "Submitted for grading". |
| 2 | Read "Time remaining". | The work is reported as early, measured from the extension date (the app's early wording is "Assignment was submitted … early"). |

**Result on 22 Dec: FAIL** at step 2. Shows "Assignment was submitted 2 days 16 hours late".

## TC-05 Submitting after the extension date is late by the time since the extension (AC 2)
**Preconditions:** Create `qa-tc05`, due date = today − 12 days. Grant Sam an extension to today − 1 day.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, look at Sam's row in the submissions table. | "Assignment is overdue by: …" counted from the extension (1 to 2 days), and "Extension granted until: `<date>`". |
| 2 | As Sam, submit an online text and read "Time remaining". | "Assignment was submitted … late", with 1 to 2 days, measured from the extension date. |

**Result on 22 Dec:** Step 1 passes. **Step 2 FAILS:** "Assignment was submitted 12 days 16 hours late".

## TC-06 Status after submitting, no submit button (AC 3)
**Preconditions:** Create `qa-tc06`, due date = today + 7 days, "Require students to click the submit button": "No".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Sam, open the assignment. | "Submission status": "No submissions have been made yet". "Grading status": "Not graded". No "Extension due date" row. |
| 2 | Click "Add submission", type a text, click "Save changes". | "Submission status": "Submitted for grading". "Time remaining": "Assignment was submitted … early". Buttons "Edit submission" and "Remove submission" are shown. |
| 3 | Click "Edit submission", delete all the text, click "Save changes". | "Nothing was submitted". Opening the assignment again shows the earlier text, still "Submitted for grading". |

**Result on 22 Dec:** Pass.

## TC-07 Status after submitting, with submit button (AC 3)
**Preconditions:** Create `qa-tc07`, due date = today + 7 days, "Require students to click the submit button": "Yes".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Sam, add an online text and click "Save changes". | "Submission status": "Draft (not submitted)". A "Submit assignment" button is shown. |
| 2 | Click "Submit assignment". | "Confirm submission" with "Are you sure you want to submit your work for grading? You will not be able to make any more changes." |
| 3 | Click "Continue". | "Submission status": "Submitted for grading". "Edit submission" is no longer shown. |

**Result on 22 Dec:** Pass.

## TC-08 Each filter lists the right students and is remembered (AC 4)
**Preconditions:** Create `qa-tc08a` and `qa-tc08b`, due date = today − 2 days. On `qa-tc08a`, grant Sam an extension to today + 6 days, then submit as Sam. Mia, Leo and Ana do nothing.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, open the submissions of `qa-tc08a`. Under "Filter" choose "Not submitted". | Mia, Leo, Ana. |
| 2 | Choose "Draft". | "Nothing to display". |
| 3 | Choose "Submitted". | Sam only. |
| 4 | Choose "Requires grading". | Sam only. |
| 5 | Choose "Granted extension". | Sam only. |
| 6 | Choose "No filter". | All four students. |
| 7 | Choose "Submitted", leave the page and open the submissions of `qa-tc08a` again. | "Filter" still shows "Submitted". |
| 8 | Open the submissions of `qa-tc08b`. | "Filter" shows "Submitted" here too. |
| 9 | Clean up: set "Filter" back to "No filter". | All four students. |

**Result on 22 Dec:** Pass.

## TC-09 "Grade" button with a filter that matches a student (AC 5)
**Preconditions:** Create `qa-tc09`, due date = today + 7 days. Submit as Sam. Do not grade.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, in the submissions choose "Submitted". Open the assignment page and click "Grade". | Grading page opens on Sam, with the "Grade out of 100" field, and no popup. |
| 2 | Repeat with "Requires grading". | Same as step 1. |
| 3 | Repeat with "No filter". | Grading page opens on a student, with no popup. |
| 4 | Repeat with "Not submitted". | Grading page opens on Mia, Leo or Ana, with no popup. |

**Result on 22 Dec: FAIL** at steps 1–2: "No users selected" and the popup "userisfilteredout" / "This user does not match filters and table preferences!", with "1 of 1" in the header. Steps 3–4 pass. "Granted extension" fails the same way when Sam has an extension.

Workaround seen: the "Grade" link in Sam's row of the submissions table opens Sam correctly with "Submitted" selected.

## TC-10 "Grade" button with a filter that matches nobody (AC 5)
**Preconditions:** Create `qa-tc10`, due date = today + 7 days. Nobody submits.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, in the submissions choose "Draft". Open the assignment page and click "Grade". | The grading page is usable, or explains plainly that no student matches. The exact behaviour needs a product decision. |
| 2 | Clean up: set "Filter" back to "No filter". | All four students. |

**Result on 22 Dec: FAIL.** "No users selected", "0 of 0", popup "userisfilteredout" / "This user does not match filters and table preferences!".

## TC-11 Grade limits (AC 6)
**Preconditions:** Create `qa-tc11`, due date = today + 7 days. Submit as Sam. Set "Filter" to "No filter".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, click "Grade" in Sam's row. Enter `101` in "Grade out of 100", click "Save changes". | "Grade must be less than or equal to 100." |
| 2 | Reload, enter `-1`, save. | "Grade must be greater than or equal to zero." |
| 3 | Reload, enter `abc`, save. | "The grade provided could not be understood: abc" |

**Result on 22 Dec:** Pass. Not tried: exactly 0, exactly 100, decimals.

## TC-12 Student sees "Graded" and the grade (AC 6)
**Preconditions:** Create `qa-tc12`, due date = today + 7 days. Submit as Sam. Set "Filter" to "No filter".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As Tess, click "Grade" in Sam's row, enter `85`, click "Save changes". | "The changes to the grade and feedback were saved". |
| 2 | Open the submissions table. | Sam's row shows "Submitted for grading", "Graded" and "85.00 / 100.00". |
| 3 | As Sam, open the assignment. | "Grading status": "Graded". Under "Feedback": "Grade" "85.00 / 100.00", "Graded on", "Graded by" Tess Teacher. |

**Result on 22 Dec:** Pass.

## Not checked
- **What Mia, Leo and Ana see** (AC 1): no login for them. Only the teacher's table was used to confirm they got no extension.
- **Saving an empty first submission:** the result was not captured. Only emptying an existing submission was checked.
- **Changing or removing an extension** by unticking "Enable", and the "Cancel" button on that form: not tried.
- **Granting through "With selected..."**, for one or several students: not tried.
- **Extension with a cut-off date**: all test assignments had no cut-off.
- **Early/late when the original due date is still in the future** and an extension is added: not tried.
- **Filter remembered after signing out, in another browser or in "Kitchen basics"** (AC 4): not tried. I did not sign out because I had no password to get back in.
- **"Save and show next", "Reset", "Reset table preferences", "Feedback comments"** and grading a student who has not submitted: not tried.
- **Notifications and email** to students: not checked.

## Test data and clean-up
Created: `qa-l2-late`, `qa-l2-draft` and `qa-l2-extpast` in "Gardening for beginners", with Sam's submissions, one grade and extensions for Sam and Mia. These runs used these three assignments, not the `qa-tcNN` names above.

Removed: all three assignments were deleted and then purged from the course recycle bin ("There are no items in the recycle bin.").

The "Filter" setting of Tess Teacher was put back to "No filter".

Possibly left behind (not checked, and I did not try to remove them): activity log entries and any notifications the app sent for these submissions and the grade.
