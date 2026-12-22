# Manual test cases: Quiz (tickets/l3-quiz.md)

App: http://127.0.0.1:8081, checked 22 December 2026.
Users: **Tess Teacher** (first browser) and **Sam Student** (second browser). Course: **Gardening for beginners**.
Text in quotes or `code` was copied from the app.

## Disagreements between ticket and app

| AC | Ticket says | App does | Case |
|----|-------------|----------|------|
| 2 | "Shuffle" can be switched "at any time until the first attempt" | A freshly loaded "Questions" page locks the checkbox after a student starts an attempt. A page opened **before** the attempt stays active: clicking "Shuffle" there is **saved** after the attempt has started. No message is shown. | TC-05 |
| 4 | Every question column has the same number the student saw | The report numbers columns by position in the quiz, counting Descriptions. A Description before a question moves that question's column number up (student "Question 1" is column `Q. 2`). | TC-07 |
| 4 | Same, with Shuffle on | Columns keep the editing order, not the order the student saw (student "Question 2", the essay, is column `Q. 4`). | TC-08 |
| 4 | Items that can't be answered are not in the report | A Description has its own column, `/0.00`, with `-` as its value. | TC-07, TC-08 |

AC 1, 3 and 5 matched the app in what was checked.

## Common setup

**Create a quiz (Tess):** in "Gardening for beginners" add a Quiz activity, enter the name given in the case, click "Save and display". Leave other settings at their defaults.

**Add a question (Tess):** open the quiz's "Questions" tab, click "Add" > "a new question", choose the type, click "Add". Fill in "Question name" and "Question text" (use the name given, and the name followed by ` text`), then click "Save changes".

- "True/False": keep the default correct answer (the app's default is False).
- "Short answer": "Answer 1" = `rose`, its "Grade" = `100%`.
- "Essay" and "Description": name and text only.

**Cleanup after each case:** delete the quiz, then its `qa-` questions in the "Question bank", then the quiz in the course "Recycle bin".

---

## TC-01: Empty quiz message (AC 1)
**Preconditions:** Tess creates quiz `qa-tc01`. Add no questions.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Tess: view the quiz's main page after saving | "No questions have been added yet" is shown, with an "Add question" button |
| 2 | Sam: open `qa-tc01` | "No questions have been added yet" is shown. There is no "Attempt quiz" button |
| 3 | Tess: open the "Questions" tab | "Questions: 0 \| This quiz is open" and "Total of marks: 0.00". The empty-quiz message is not on this page |

## TC-02: Shuffle is saved at once (AC 2)
**Preconditions:** Tess creates quiz `qa-tc02` and adds True/False `qa-tc02-q1`. No attempts.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Tess: open the "Questions" tab | "Shuffle" checkbox is unticked and active |
| 2 | Tick "Shuffle", then reload the page without clicking "Save" | "Shuffle" is still ticked |
| 3 | Untick "Shuffle", then reload | "Shuffle" is unticked |
| 4 | Tick "Shuffle" again, then reload | "Shuffle" is ticked |

## TC-03: A teacher preview does not lock Shuffle (AC 2)
**Preconditions:** Tess creates quiz `qa-tc03` and adds True/False `qa-tc03-q1`. No student attempts.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Tess: on the quiz page click "Preview quiz" | A preview attempt opens |
| 2 | Return to the "Questions" tab, change "Shuffle", reload | The checkbox is active and the new value is kept |

## TC-04: Shuffle is locked once an attempt starts (AC 2)
**Preconditions:** Tess creates quiz `qa-tc04` and adds True/False `qa-tc04-q1`. Leave "Shuffle" unticked. Then Sam opens the quiz and clicks "Attempt quiz" (do not submit).

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Tess: open the "Questions" tab (fresh load) | "You cannot add or remove questions because this quiz has been attempted. (Attempts: 1)" is shown |
| 2 | Look at "Shuffle" and try to click it | It is greyed out, unticked, and does not change |

## TC-05: Shuffle from a page opened before the first attempt (AC 2)
**Preconditions:** Tess creates quiz `qa-tc05`, adds True/False `qa-tc05-q1`, leaves "Shuffle" unticked and **keeps the "Questions" tab open**. Sam has not attempted it.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Sam: click "Attempt quiz" (do not submit) | The attempt starts |
| 2 | Tess: in the tab already open, without reloading, tick "Shuffle" | Per AC 2 the change should be refused |
| 3 | Tess: reload the page | Per AC 2 "Shuffle" should be unticked |

**Current result: FAILS.** After step 3 "Shuffle" is ticked (and greyed out). Only off-to-on was tried.

## TC-06: Description in the student's attempt (AC 3)
**Preconditions:** Tess creates quiz `qa-tc06` and adds, in this order: True/False `qa-tc06-q1`, Description `qa-tc06-desc`, Short answer `qa-tc06-q2`. "Shuffle" unticked.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Sam: click "Attempt quiz" and go to the second page | The item is headed "Information", with "Information text" and `qa-tc06-desc text`. No question number, no "Marked out of", no answer field |
| 2 | Open the side panel ("Open block drawer") and look at "Quiz navigation" | The second button reads "Information" / "i". The others are numbered 1 and 2 |
| 3 | Go to the third page | It is headed "Question 2" |

## TC-07: Grades report columns with a Description, Shuffle off (AC 4)
**Preconditions:** Tess creates quiz `qa-tc07` and adds, in this order: Description `qa-tc07-desc`, True/False `qa-tc07-q1`. "Shuffle" unticked. Sam attempts it, answers False and clicks "Submit all and finish" twice (page button, then the dialog button).

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Sam: look at the review page | The True/False is "Question 1"; the Description is "Information" |
| 2 | Tess: open the quiz > "Results" (the "Grades" report) | Per AC 4 there is one question column, `Q. 1`, and none for the Description |

**Current result: FAILS.** There are two columns: `Q. 1` `/0.00` (the Description, value `-`) and `Q. 2` `/10.00` (Sam's "Question 1", value `10.00`).

## TC-08: Grades report columns with Shuffle on (AC 4)
**Preconditions:** Tess creates quiz `qa-tc08` and adds, in this order: True/False `qa-tc08-q1`, Description `qa-tc08-desc`, Short answer `qa-tc08-q2`, Essay `qa-tc08-q3`. Tick "Shuffle". Sam attempts it, answers all three questions and submits. Note the number Sam sees for each question. The order is random: if it matches the editing order, repeat with a new quiz.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Tess: open "Results" | Per AC 4 each column number equals the number Sam saw for that question, and there is no Description column |
| 2 | Click each mark in Sam's row to see which question the column holds | The question opened matches the column number Sam saw |

**Current result: FAILS.** In the checked run Sam saw: Question 1 True/False, Question 2 Essay, Information, Question 3 Short answer. The report had `Q. 1` True/False, `Q. 2` Description (`/0.00`), `Q. 3` Short answer, `Q. 4` Essay (`Requires grading`).

## TC-09: Result right after submitting, all answered (AC 5)
**Preconditions:** Tess creates quiz `qa-tc09` and adds True/False `qa-tc09-q1`.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Sam: click "Attempt quiz", choose False, go on to "Summary of attempt" | Question 1 has status "Answer saved" |
| 2 | Click "Submit all and finish" | Dialog "Submit all your answers and finish?" with "Once you submit your answers, you won’t be able to change them." and buttons "Cancel", "Submit all and finish" |
| 3 | Click "Submit all and finish" in the dialog | The review page opens at once: "State Finished", "Marks 1.00/1.00", "Grade 10.00 out of 10.00 (100%)", "Question 1" "Correct" |

## TC-10: Submit with a question unanswered, and Cancel (AC 5)
**Preconditions:** Tess creates quiz `qa-tc10` and adds True/False `qa-tc10-q1`.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Sam: click "Attempt quiz", answer nothing, go to "Summary of attempt" | Status "Not yet answered" |
| 2 | Click "Submit all and finish" | The dialog also shows "Questions without a response: 1" |
| 3 | Click "Cancel" | Sam stays on "Summary of attempt" |
| 4 | Click "Submit all and finish", then the same button in the dialog | Review page: "State Finished", "Marks 0.00/1.00", "Grade 0.00 out of 10.00 (0%)", "Not answered", "The correct answer is 'False'." |

## TC-11: Result when an essay needs manual grading (AC 5)
**Preconditions:** Tess creates quiz `qa-tc11` and adds True/False `qa-tc11-q1` and Essay `qa-tc11-q2`.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Sam: attempt, answer True, type any essay text, submit and confirm | The review page opens at once with "Grade Not yet graded". True/False: "Incorrect", "Mark 0.00 out of 1.00". Essay: "Complete", "Marked out of 1.00" |
| 2 | Click "Finish review" | Under "Summary of your previous attempts": "Finished", "Not yet graded" |

---

## Not checked
- **AC 2:** switching Shuffle from on to off in a page opened before the attempt; switching it after an attempt has been *submitted* in such a stale page (only an in-progress attempt was tried).
- **AC 2:** whether the value saved in TC-05 changes the order for later attempts.
- **AC 4:** the "Responses" and "Statistics" reports (the criterion names only "Grades"), and report downloads.
- **AC 4:** unanswerable item types other than Description.
- **AC 5:** quizzes with changed review options, time limit or automatic submission. Only default settings were used.
- **Labels:** the button that moves to the next page of an attempt was clicked but its label was not recorded, so steps say "go on". The course-page controls for adding a quiz and deleting records were not used by label (direct addresses were used), so those setup and cleanup steps are worded generically.
- **Cases as written:** TC-01 to TC-11 were derived from the checks made with `qa-quiz-1` to `qa-quiz-4`; they were not each re-run from scratch. TC-11 combines fewer questions than the checked run. TC-03 step 1 and TC-01's missing "Attempt quiz" button were observed once.

## Test data and cleanup
Created: quizzes `qa-quiz-1` to `qa-quiz-4`, questions `qa-q1-tf`, `qa-desc`, `qa-q2-short`, `qa-q3-essay`, `qa-q-lock`, `qa-q-lock2`, `qa-desc-first`, `qa-q-after-desc`, and Sam's and Tess's attempts on those quizzes.

Removed: all four quizzes (and then from the course recycle bin, which held only these four) and all eight questions.

Could not be removed or not checked:
- Activity log entries for the actions above are likely to remain (logs were not opened or changed).
- The question bank category "Default for GARDEN1" is still there, now empty. It is the system's default category and was left alone.
