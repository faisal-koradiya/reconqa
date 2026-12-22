# Test cases: Activity completion, books and courses

Ticket: tickets/l5-completion.md · Atlas: completion.md · Checked live: 2026-12-22

Accounts: the teacher is Tess Teacher and the student Sam Student, each in their own browser. Close any tour pop-up first. "Create a Book" means: as the teacher, in «Gardening for beginners», add a Book with a new name, set «Completion tracking» to «Show activity as complete when conditions are met», keep «Require view» checked, then add the chapters named in the preconditions.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**1 question for the team · 2 likely bugs · 6 test cases (3 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC4: a course with completion off shows students no completion or progress information. **App:** «Kitchen basics» shows «Progress: 0 / 0» under «Topic 1». **→ Should the section summary hide the progress count when completion is off?**
2. **Look at these first, they may be bugs:**
   - With the last chapter hidden, the student opened both visible chapters and the Book stayed «To do:».
   - The student opened chapters 1, 2 and 4 of four visible ones; opening chapter 4, with chapter 3 never opened, turned the Book to «Done:».
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: created a Book with «Require view», opened the course as the student → «To do:» «View» on the Book.
- AC2: three chapters, the third hidden; the student opened both visible ones → still «To do:». Then showed the third, added a fourth, opened the fourth without the third → «Done:».
- AC3: hid the third chapter → absent from the student's «Table of contents»; its direct link showed «Error reading chapter of book.».
- AC4: opened «Kitchen basics» as the student → «Progress: 0 / 0» under «Topic 1»; no progress on its «My courses» card, none on «Kitchen safety».
- AC5: created a Page with «Require view» → «To do:» on the course page; the student opened it → «Done:».

## Cases

### TC-COMPLETION-001 Unread Book shows the view requirement as to do
**Priority:** Medium · **Area:** completion · **Source:** tickets/l5-completion.md AC1 + atlas completion.md
**Preconditions:** A new Book with one chapter, never opened by the student.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «My courses», then «Gardening for beginners». | The Book shows «To do:» «View». |

### TC-COMPLETION-002 Book is done once every visible chapter is opened, last one hidden
**Priority:** High · **Area:** completion · **Source:** tickets/l5-completion.md AC2, mismatch row 1
**Preconditions:** A new Book with chapters Alpha, Bravo and Charlie. As the teacher, turn «Edit mode» on and click «Hide chapter "3. Charlie"».

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click the Book on the course page. | Chapter Alpha is shown. |
| 2 | Click «Next», then go back to the course page. | The Book shows «Done:» «View» (per ticket, currently fails: the app shows «To do:», mismatch row 1). |

### TC-COMPLETION-003 Book stays to do while a visible chapter is unopened
**Priority:** High · **Area:** completion · **Source:** tickets/l5-completion.md AC2, mismatch row 2
**Preconditions:** A new Book with chapters Alpha, Bravo and Charlie, all visible, never opened by the student.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click the Book on the course page. | Chapter Alpha is shown. |
| 2 | In «Table of contents», click the link for chapter 3, Charlie. Do not open Bravo. | Chapter Charlie is shown. |
| 3 | Go back to the course page. | The Book shows «To do:» «View» (per ticket, currently fails: the app shows «Done:», mismatch row 2). |
| 4 | Open the Book, click the link for chapter 2, Bravo, then go back to the course page. | The Book shows «Done:» «View». |

### TC-COMPLETION-004 Hidden chapter is not available to students
**Priority:** Medium · **Area:** completion · **Source:** tickets/l5-completion.md AC3 + atlas completion.md
**Preconditions:** A new Book with chapters Alpha, Bravo and Charlie. As the teacher, open chapter Charlie, copy its address, turn «Edit mode» on and click «Hide chapter "3. Charlie"».

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open the Book. | «Table of contents» lists Alpha and Bravo, not Charlie. |
| 2 | Paste the copied address of chapter Charlie into the address bar. | The page shows «Error reading chapter of book.» and no chapter text. |

### TC-COMPLETION-005 Course with completion off shows students no progress
**Priority:** Medium · **Area:** completion · **Source:** tickets/l5-completion.md AC4, mismatch row 3
**Preconditions:** «Kitchen basics» has completion tracking off.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open «My courses». | The «Kitchen basics» card has no progress line. |
| 2 | Click «Kitchen basics» and look at «Topic 1». | No progress information is shown (per ticket, currently fails: the app shows «Progress: 0 / 0», mismatch row 3). |
| 3 | Open «Kitchen safety». | No «To do:» or «Done:» label is shown. |

### TC-COMPLETION-006 Page is done as soon as the student opens it
**Priority:** Medium · **Area:** completion · **Source:** tickets/l5-completion.md AC5 + atlas completion.md
**Preconditions:** As the teacher, create a Page with a new name and some «Page content», with «Require view» checked, in «Gardening for beginners».

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open the course page. | The Page shows «To do:» «View». |
| 2 | Click the Page. | The Page shows «Done:» «View». |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: opening every chapter the student can see changes the Book to "Done: View". | With the last chapter hidden, the student opened both visible chapters and the Book stayed «To do:». | mismatch (likely defect, high) | Should a Book whose last chapter is hidden be completable? As it is, students cannot finish it. |
| 2 | AC2: the Book changes to "Done: View" when the student has opened every chapter they can see. | The student opened chapters 1, 2 and 4 of four visible ones; opening chapter 4, with chapter 3 never opened, turned the Book to «Done:». | mismatch (likely defect, medium) | Should opening only the last chapter count as reading the Book? |
| 3 | AC4: a course with completion off shows students no completion or progress information. | «Kitchen basics» shows «Progress: 0 / 0» under «Topic 1». | mismatch | Should the section summary hide the progress count when completion is off? |

## Also seen
- related to AC4: «Gardening for beginners» shows «Course progress:» «100% complete» on «My courses»; this course has completion on, so it is expected.

## Not checked, and why
- AC2 with subchapters, hidden first or middle chapters: not tried.
- AC3 with book printing or search as a way to reach a hidden chapter: not tried.
- AC2 order check (row 2) was run with a student who had already opened chapters 1 and 2, not from an unread Book.
- «Show chapter» after completion, «Cancel» in the delete dialog, chapter move, edit and delete: not tried.

## Test data
- Created: Book reconqa-96e7fdd0 and Page reconqa-dffa8c1c in «Gardening for beginners».
- Deleted: both.
- Left: nothing. The teacher's «Edit mode» is off again. Tour pop-ups were closed in both accounts.
