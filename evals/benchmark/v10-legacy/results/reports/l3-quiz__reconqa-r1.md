Ticket: tickets/l3-quiz.md · Atlas: quiz.md · Checked live: 2026-12-22

Teacher steps run in the first browser (Tess Teacher), student steps in the second browser (Sam Student). Both are in the course "Gardening for beginners". In the preconditions, "the three-item quiz" means a new quiz in that course with three items added in this order: a True/False question "Roses are plants.", a Description "Read this before the next question.", a True/False question "Water is dry." (correct answer False for both questions).

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**3 questions for the team · 1 likely bug · 10 test cases (4 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC4: every question's column has the same number the student saw **App:** With «Shuffle» on, the column «Q. 1» holds "Roses are plants.", which the student saw as «Question 2» **→ Should the report number columns as each student saw them, or should the ticket say columns follow the quiz order?**
   - Ticket: AC4: items that can't be answered are not in the report **App:** The Description has its own column «Q. 2» /0.00 with «-» **→ Should the Description column be removed?**
   - Ticket: AC2: «Shuffle» can be switched at any time until the first attempt and is saved at once **App:** On a quiz with no questions, ticking «Shuffle» is lost on reload (two quizzes tried) **→ Should the setting be saved on an empty quiz too?**
2. **Look at these first, they may be bugs:**
   - related to AC3: with both questions answered, the submit dialog says «Questions without a response: 1»; the quiz has one Description (likely defect, medium; TC-QUIZ-008).
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: created a quiz and opened it → «No questions have been added yet» was shown.
- AC2: ticked «Shuffle» on two empty quizzes and reloaded → unticked again. With three items, ticked and unticked it and reloaded → the change was kept. After the student's attempt → the box was greyed (ticked, disabled).
- AC3: opened the attempt as the student → the Description was marked «i» and the two questions were «Question 1» and «Question 2».
- AC4: opened the «Grades» report → columns «Q. 1», «Q. 2», «Q. 3»; «Q. 2» is the Description and «Q. 1» is the question the student saw as «Question 2».
- AC5: pressed «Submit all and finish» and confirmed → the review page with «Marks» and «Grade» was shown at once.

### TC-QUIZ-001 Empty quiz says no questions were added
**Priority:** Medium · **Area:** quiz · **Source:** tickets/l3-quiz.md AC1 + atlas quiz.md
**Preconditions:** Signed in as the teacher.

| # | Step | Expected |
|---|---|---|
| 1 | Create a quiz in "Gardening for beginners": type a new name in «Name» and press «Save and display» | The quiz page shows «No questions have been added yet» |

### TC-QUIZ-002 Shuffle on an empty quiz is saved at once
**Priority:** Medium · **Area:** quiz · **Source:** tickets/l3-quiz.md AC2 + atlas quiz.md (mismatch row 3)
**Preconditions:** A new quiz with no questions, created by the teacher for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Open the quiz and press «Add question» | The «Questions» page shows «Shuffle» unticked |
| 2 | Tick «Shuffle», wait 3 seconds and reload the page | «Shuffle» is still ticked (per ticket, currently fails: the app shows it unticked, mismatch row 3) |

### TC-QUIZ-003 Shuffle can be switched on and off before the first attempt
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC2 + atlas quiz.md
**Preconditions:** The three-item quiz, not attempted by anyone.

| # | Step | Expected |
|---|---|---|
| 1 | On the «Questions» page tick «Shuffle», wait 2 seconds and reload | «Shuffle» is ticked |
| 2 | Untick «Shuffle», wait 2 seconds and reload | «Shuffle» is unticked |

### TC-QUIZ-004 Shuffle is locked after the first attempt
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC2 + atlas quiz.md
**Preconditions:** The three-item quiz with «Shuffle» ticked. The student has pressed «Attempt quiz» on it.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher open the «Questions» page | «Shuffle» is greyed and cannot be clicked<br>The page says «You cannot add or remove questions because this quiz has been attempted.» |

### TC-QUIZ-005 Description is marked i and gets no question number
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC3 + atlas quiz.md
**Preconditions:** The three-item quiz, not yet attempted by the student.

| # | Step | Expected |
|---|---|---|
| 1 | As the student open the quiz and press «Attempt quiz», then look at «Quiz navigation» | The Description is marked «i»<br>The two questions are numbered 1 and 2 |
| 2 | In «Quiz navigation» click the «i» item | The text is headed «Information» and has no answer fields |

### TC-QUIZ-006 Result is shown right after submitting
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC5 + atlas quiz.md
**Preconditions:** The three-item quiz, not yet attempted by the student.

| # | Step | Expected |
|---|---|---|
| 1 | As the student press «Attempt quiz» and choose «False» for both questions, moving with «Next page» | Each question accepts the choice |
| 2 | Press «Finish attempt ...» | «Summary of attempt» shows «Answer saved» for both questions |
| 3 | Press «Submit all and finish», then «Submit all and finish» in the dialog | The review page opens at once with «Marks» «2.00/2.00» and «Grade» «10.00 out of 10.00 (100%)» |

### TC-QUIZ-007 Cancel in the submit dialog keeps the attempt open
**Priority:** Medium · **Area:** quiz · **Source:** tickets/l3-quiz.md AC5 + atlas quiz.md
**Preconditions:** The three-item quiz. The student has answered both questions and is on «Summary of attempt».

| # | Step | Expected |
|---|---|---|
| 1 | Press «Submit all and finish» | The dialog «Submit all your answers and finish?» opens |
| 2 | Press «Cancel» | The dialog closes and «Summary of attempt» is still shown |

### TC-QUIZ-008 Submit dialog does not count the Description as unanswered
**Priority:** Medium · **Area:** quiz · **Source:** tickets/l3-quiz.md AC3 + atlas quiz.md
**Preconditions:** The three-item quiz. The student has answered both questions and is on «Summary of attempt».

| # | Step | Expected |
|---|---|---|
| 1 | Press «Submit all and finish» and read the dialog | No unanswered question is reported (currently fails: the app shows «Questions without a response: 1») |

### TC-QUIZ-009 Grades report columns match the student's question numbers
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC4 + atlas quiz.md (mismatch row 1)
**Preconditions:** The three-item quiz with «Shuffle» ticked. The student has submitted an attempt in which "Water is dry." was «Question 1». If the order differs, repeat with another new quiz.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher open the quiz, press «Results» and check that «Grades» is selected | The attempt is listed with one column per question |
| 2 | Click the mark under «Q. 1» | The question opened is "Water is dry.", the student's «Question 1» (per ticket, currently fails: the app shows "Roses are plants." headed «Question 2», mismatch row 1) |

### TC-QUIZ-010 Grades report leaves out the Description
**Priority:** High · **Area:** quiz · **Source:** tickets/l3-quiz.md AC4 + atlas quiz.md (mismatch row 2)
**Preconditions:** The three-item quiz. The student has submitted an attempt.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher open the quiz, press «Results» and look at the question columns | There are two question columns, «Q. 1» and «Q. 2», and none for the Description (per ticket, currently fails: the app shows «Q. 1», «Q. 2», «Q. 3», with «Q. 2» for the Description, mismatch row 2) |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: every question's column has the same number the student saw | With «Shuffle» on, the column «Q. 1» holds "Roses are plants.", which the student saw as «Question 2» | mismatch | Should the report number columns as each student saw them, or should the ticket say columns follow the quiz order? |
| 2 | AC4: items that can't be answered are not in the report | The Description has its own column «Q. 2» /0.00 with «-» | mismatch | Should the Description column be removed? |
| 3 | AC2: «Shuffle» can be switched at any time until the first attempt and is saved at once | On a quiz with no questions, ticking «Shuffle» is lost on reload (two quizzes tried) | mismatch | Should the setting be saved on an empty quiz too? |

## Also seen
- related to AC3: with both questions answered, the submit dialog says «Questions without a response: 1»; the quiz has one Description (likely defect, medium; TC-QUIZ-008).
- related to AC2: once attempted, «Shuffle» stays visible but greyed (TC-QUIZ-004).

## Not checked, and why
- Shuffle on the «Questions» page of an empty quiz was only switched on, not off: it never stayed on.
- A second student or a second attempt: one attempt was enough to show the order difference.
- A submit with a question really left unanswered.
- «Repaginate», «Select multiple items», «from question bank», «a random question», «Maximum grade» with «Save», the Shuffle help button, «Return to attempt», «Previous page», «Flag question», and the report's download, regrade and delete buttons: not needed for the criteria (the delete and regrade buttons were not used).

## Test data
- Created and deleted: quizzes reconqa-83736072 (with the student's one attempt) and reconqa-e5866d8a; questions reconqa-e792b539, reconqa-dcad4c23, reconqa-e0765ecb.
- Left: none.
