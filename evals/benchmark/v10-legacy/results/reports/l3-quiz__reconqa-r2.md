# Test cases: Quiz, building a quiz and reading its results

Ticket: tickets/l3-quiz.md · Atlas: quiz.md · Checked live: 2026-12-22

Notes: the teacher is Tess Teacher and the student is Sam Student (second browser). Cases use the course «Gardening for beginners».
"Create a quiz" means: in the course switch «Edit mode» on, click «Add an activity or resource», choose «Quiz», type a new name starting with reconqa- in «Name», click «Save and display».
"The three-item quiz" means a new quiz with, in this order, a «True/False» question, a «Description» and a second «True/False» question, each added with «Add» → «a new question».

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**3 questions for the team · 9 test cases (3 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC4: items that can't be answered are not in the report. **App:** The Grades report has a column «Q. 2» out of 0.00 for the «Description», with the cell «-» and an «Incorrect» icon. **→ Should the description column be removed from the Grades report?**
   - Ticket: AC4: every question has the same number in the report as the student saw. **App:** The student's question 2 is headed «Q. 3» in the report. **→ Should the report number questions as the attempt does, skipping descriptions?**
   - Ticket: AC2: «Shuffle» can be switched at any time until the first attempt and is saved at once. **App:** In a quiz with no questions yet, the ticked box is unticked after a reload, with no message. **→ Should «Shuffle» be saved in an empty quiz, or be unavailable until there are questions?**
2. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: created a quiz and opened it → «No questions have been added yet» with the link «Add question».
- AC2: clicked «Shuffle» in an empty quiz and reloaded (3 times) → unticked again. With 3 items: ticked, reloaded → ticked; unticked, reloaded → unticked. After the student's attempt → the box is disabled.
- AC3: added a «Description» between two questions and started the attempt as the student → quiz navigation shows 1, «i», 2; the description page is headed «Information» with no number.
- AC4: after the student submitted, opened the Grades report → columns «Q. 1», «Q. 2», «Q. 3», where «Q. 2» is the description.
- AC5: clicked «Submit all and finish» and confirmed → the review with «Marks» and «Grade» opened at once.

### TC-QUIZ-001 A new quiz says that it has no questions
**Priority:** Medium · **Area:** quiz · **Source:** tickets/l3-quiz.md AC1 + atlas quiz.md
**Preconditions:** Signed in as the teacher, in the course «Gardening for beginners».

| # | Step | Expected |
|---|---|---|
| 1 | Create a quiz (see header notes). | The quiz page shows «No questions have been added yet» and the link «Add question». |

### TC-QUIZ-002 Shuffle can be switched on and off and is saved at once
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC2 + atlas quiz.md
**Preconditions:** Signed in as the teacher. A new three-item quiz with no attempts (see header notes).

| # | Step | Expected |
|---|---|---|
| 1 | Open the quiz's «Questions» page and tick «Shuffle». | The box is ticked. |
| 2 | Reload the page. | «Shuffle» is still ticked. |
| 3 | Untick «Shuffle» and reload the page. | «Shuffle» is unticked. |

### TC-QUIZ-003 Shuffle is saved in a quiz that has no questions yet
**Priority:** Medium · **Area:** quiz · **Source:** tickets/l3-quiz.md AC2 + atlas quiz.md, mismatch row 3
**Preconditions:** Signed in as the teacher. A new quiz with no questions.

| # | Step | Expected |
|---|---|---|
| 1 | On the quiz page click «Add question», then tick «Shuffle». | The box is ticked. |
| 2 | Wait 3 seconds and reload the page. | «Shuffle» is still ticked (per ticket, currently fails: the app shows the box unticked, mismatch row 3). |

### TC-QUIZ-004 Shuffle cannot be changed after the first attempt
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC2 + atlas quiz.md
**Preconditions:** A new three-item quiz (see header notes). The student has clicked «Attempt quiz» on it once.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher open the quiz's «Questions» page. | The «Shuffle» box is disabled. |

### TC-QUIZ-005 A Description is marked i and gets no question number
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC3 + atlas quiz.md
**Preconditions:** A new three-item quiz (see header notes).

| # | Step | Expected |
|---|---|---|
| 1 | As the student open the quiz and click «Attempt quiz». | The first page is headed «Question 1». |
| 2 | Click «Next page». | The page is headed «Information», shows the description text and has no answer choices and no number. |
| 3 | Open the block drawer and look at «Quiz navigation». | The entries are 1, «i», 2 in this order. |

### TC-QUIZ-006 Grades report columns carry the numbers the student saw
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC4 + atlas quiz.md, mismatch row 2
**Preconditions:** A new three-item quiz with «Shuffle» unticked, which the student has attempted and finished with «Submit all and finish», answering both questions.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher open the quiz's «Questions» page and click «Attempts: 1». | The Grades report lists Sam Student. |
| 2 | Read the question column headings. | The two questions are headed «Q. 1» and «Q. 2» (per ticket, currently fails: the app shows the second question as «Q. 3», mismatch row 2). |

### TC-QUIZ-007 A Description has no column in the Grades report
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC4 + atlas quiz.md, mismatch row 1
**Preconditions:** A new three-item quiz which the student has attempted and finished with «Submit all and finish».

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher open the quiz's «Questions» page and click «Attempts: 1». | The Grades report lists Sam Student. |
| 2 | Count the question columns. | There are two, one per question, and none for the description (per ticket, currently fails: the app shows three, one of them «Q. 2» out of 0.00 for the description, mismatch row 1). |

### TC-QUIZ-008 The student sees the result right after submitting
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC5 + atlas quiz.md
**Preconditions:** A new three-item quiz (see header notes).

| # | Step | Expected |
|---|---|---|
| 1 | As the student click «Attempt quiz», answer both questions and use «Next page» until the summary. | Both questions show «Answer saved». |
| 2 | Click «Submit all and finish». | A dialog «Submit all your answers and finish?» opens. |
| 3 | Click «Submit all and finish» in the dialog. | The review opens at once with «State» «Finished», «Marks», «Grade» and a mark for each question. |

### TC-QUIZ-009 Cancel in the submit dialog keeps the attempt open
**Priority:** Medium · **Area:** quiz · **Source:** tickets/l3-quiz.md AC5 + atlas quiz.md
**Preconditions:** A new three-item quiz (see header notes). The student is on the attempt summary with both questions answered.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Submit all and finish», then «Cancel» in the dialog. | The dialog closes and the summary still offers «Submit all and finish». No result is shown. |

## Mismatches / questions

| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: items that can't be answered are not in the report. | The Grades report has a column «Q. 2» out of 0.00 for the «Description», with the cell «-» and an «Incorrect» icon. | mismatch | Should the description column be removed from the Grades report? |
| 2 | AC4: every question has the same number in the report as the student saw. | The student's question 2 is headed «Q. 3» in the report. | mismatch | Should the report number questions as the attempt does, skipping descriptions? |
| 3 | AC2: «Shuffle» can be switched at any time until the first attempt and is saved at once. | In a quiz with no questions yet, the ticked box is unticked after a reload, with no message. | mismatch | Should «Shuffle» be saved in an empty quiz, or be unavailable until there are questions? |

## Also seen
- related to AC3: in the attempt the «i» appears in «Quiz navigation»; the description page itself is headed «Information» without the letter.

## Not checked, and why
- Question order in an attempt with «Shuffle» ticked, and the report numbering in that case: not tried in this run.
- Essay or other manually graded questions in the Grades report: only «True/False» and «Description» were used.
- The «Responses», «Statistics» and «Manual grading» reports: AC4 names the Grades report.
- Several students or several attempts: only Sam Student made one attempt.
- «from question bank», «a random question», «Repaginate», «Select multiple items», saving «Maximum grade», flagging a question: not part of the criteria.
- Result display with changed «Review options»: only the default settings were used.

## Test data
- Created: quiz reconqa-c3fc3f39 in «Gardening for beginners», with the questions "reconqa-c3fc3f39 first", "reconqa-c3fc3f39 note" and "reconqa-c3fc3f39 second"; Sam Student made one attempt on it.
- Deleted: the quiz (the attempt goes with it) and the three questions from the course question bank. The app's confirm text says questions used in a quiz are hidden rather than removed.
- «Edit mode» was switched on for the teacher and switched off again.
