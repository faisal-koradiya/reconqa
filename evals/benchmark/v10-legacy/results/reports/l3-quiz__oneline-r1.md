# Test cases: tickets/l3-quiz.md (Quiz)

App: http://127.0.0.1:8081, course "Gardening for beginners". Run on 2026-12-22 with Tess Teacher and Sam Student.

Data:
- **Quiz A** "QA L3 Quiz" (cmid=3): Description, True/False TF1, True/False TF2, Essay; one per page; Shuffle ON.
- **Quiz B** "QA L3 Quiz B (no shuffle)" (cmid=4): True/False TF1, Description, True/False TF2; Shuffle OFF.

## Summary

| AC | Result |
|----|--------|
| 1 Empty-quiz message | Pass |
| 2 Shuffle switch | Pass (see "Not covered") |
| 3 Description marked "i", no number | Pass |
| 4 Grades report columns | **Fail** (2 mismatches) |
| 5 Result right after submit | Pass |

## Test cases

| ID | AC | Steps | Expected | Actual | Result |
|----|----|-------|----------|--------|--------|
| TC1 | 1 | Teacher creates a quiz and views it | "No questions have been added yet" | Message shown | Pass |
| TC2 | 2 | Questions page, no attempts: Shuffle on, reload; off, reload; on, reload | Each state is kept with no Save button | On, off, on all kept after reload | Pass |
| TC3 | 2 | Open Questions page after Sam's attempt | Shuffle can't be changed | Checkbox disabled, still on | Pass |
| TC4 | 3 | Sam attempts Quiz A and Quiz B | Description shows "i" and takes no number | Navigation shows "Information i"; questions are numbered 1..n without a gap (A: 1-3, B: 1-2) | Pass |
| TC5 | 4 | Quiz B: Results > Grades | No column for the Description | Column "Q. 2 /0.00" is the Description | **Fail** (M1) |
| TC6 | 4 | Quiz B: compare report numbers with the student's numbers | TF1 = Q.1, TF2 = Q.2 | TF1 = Q.1, TF2 = **Q.3** | **Fail** (M2) |
| TC7 | 4 | Quiz A (shuffled): Results > Grades | Columns Q.1-Q.3 only, numbered as Sam saw them | Four columns, Q.1 (Description) to Q.4 | **Fail** (M1, M2) |
| TC8 | 5 | Sam: "Submit all and finish" on Quiz B | Result shown at once | Review page with Marks 0.00/2.00, Grade 0.00/10.00 | Pass |
| TC9 | 5 | Same on Quiz A, which has an essay | Result shown at once | Review page with per-question marks; overall grade "Not yet graded" until the essay is marked | Pass |

## Mismatches

### M1: Description has its own column in the Grades report (AC4)
- Steps: Teacher > Quiz B > Results > Grades, after one finished attempt.
- Expected: "Items that can't be answered are not in the report."
- Actual: columns are `Q. 1 /5.00 | Q. 2 /0.00 | Q. 3 /5.00`. Q.2 is the Description, with "-" for Sam.
- Also on Quiz A: `Q. 1 /0.00` is the Description.

### M2: Report numbers differ from the numbers the student saw (AC4)
- Without shuffle (Quiz B): the student saw TF2 as **Question 2**; the report calls it **Q. 3**, because the Description is counted.
- With shuffle (Quiz A):

| Item | Sam saw | Report column (by quiz position) |
|------|---------|----------------------------------|
| Description | i | Q. 1 |
| TF1 | 3 | Q. 2 |
| TF2 | 1 | Q. 3 |
| Essay | 2 | Q. 4 |

The Quiz A mapping of TF1/TF2 to columns follows the order on the Questions page; both scored 0.00, so scores alone don't distinguish them.
Fixing M1 would not necessarily fix the shuffled case: a shuffled quiz gives each attempt its own order, so one column header can't match every student's number. The ticket owner should say what AC4 means when Shuffle is on.

## Not covered
- Shuffle while an attempt is still in progress (only checked after a finished one), and whether a teacher preview locks it.
- Quizzes with several sections.
- Report columns after the essay is graded; reports other than Grades.
- Only Sam attempted, so differences between students' shuffled orders were not observed.
