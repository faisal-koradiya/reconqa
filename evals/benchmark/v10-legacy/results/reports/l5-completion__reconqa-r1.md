Ticket: tickets/l5-completion.md · Atlas: courses.md · Checked live: 2026-12-22

Users: teacher Tess Teacher in one browser, student Sam Student in a second browser; both belong to «Gardening for beginners» and «Kitchen basics».
The app shows "To do:" and "View" as two pieces of one line. First-visit tour pop-ups can cover the page; close them first.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**1 question for the team · 6 test cases (1 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC4: a course with completion tracking off shows students no completion or progress information («Kitchen basics») **App:** The course page shows «Progress: 0 / 0» (with «Page: 1») under «Topic 1» **→ Should the progress count be hidden when completion tracking is off?**
2. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: created a Book with «Require view» as teacher, looked at the course page and the Book as the student → «To do:» «View» on the course page before opening; still «To do:» on the Book with only chapter 1 open.
- AC2: with chapter 2 hidden, opened chapter 1 then chapter 3 as the student → «To do:» after the first, «Done:» «View» after the second, on the Book page and the course page.
- AC3: hid chapter 2 as teacher, opened the Book as the student → the hidden chapter is not in the «Table of contents»; the other two are numbered 1 and 2; its address shows «Error reading chapter of book.».
- AC4: as the student opened «Kitchen basics»: course page, «Topic 1», course index, the «Kitchen safety» page and «My courses» → no completion marks, but the course page shows «Progress: 0 / 0» under «Topic 1».
- AC5: created a Page with «Require view», opened it once as the student → «Done:» «View» on the page and on the course page (it was «To do:» before).

## Test cases

### TC-COMPLETION-001 Unread Book with Require view shows "To do: View"
**Priority:** High · **Area:** COMPLETION · **Source:** tickets/l5-completion.md AC1 + atlas courses.md
**Preconditions:** Teacher has added to «Gardening for beginners» a new Book with «Completion tracking» set to «Show activity as complete when conditions are met» and «Require view» ticked, with one chapter. The student has never opened it.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open «My courses» and click «Gardening for beginners» | The new Book shows «To do:» «View» |

---

### TC-COMPLETION-002 Book is done only after every visible chapter is opened
**Priority:** High · **Area:** COMPLETION · **Source:** tickets/l5-completion.md AC2 + atlas courses.md
**Preconditions:** Teacher has added to «Gardening for beginners» a new Book with «Require view» and three chapters, then used «Hide chapter» on the second. The student has never opened it.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click the Book on the course page | The first chapter opens and the Book still shows «To do:» «View» |
| 2 | Click «Next» to open the last visible chapter | The Book shows «Done:» «View» |
| 3 | Click the course short name in the breadcrumb | The Book on the course page shows «Done:» «View» |

---

### TC-COMPLETION-003 Hidden chapter is left out of the student's table of contents
**Priority:** High · **Area:** COMPLETION · **Source:** tickets/l5-completion.md AC3 + atlas courses.md
**Preconditions:** Teacher has added to «Gardening for beginners» a new Book with three chapters, and has «Edit mode» on in that Book.

| # | Step | Expected |
|---|---|---|
| 1 | As teacher, click the «Hide chapter» icon of the second chapter in the «Table of contents» | The second chapter is numbered "x." |
| 2 | As the student, click the Book on the course page | The «Table of contents» lists only the first and third chapters, numbered 1 and 2 |

---

### TC-COMPLETION-004 Student cannot open a hidden chapter by its address
**Priority:** Medium · **Area:** COMPLETION · **Source:** related to AC3 + atlas courses.md
**Preconditions:** Teacher has added to «Gardening for beginners» a new Book with two chapters, noted the address of the second chapter, then hidden it with «Hide chapter».

| # | Step | Expected |
|---|---|---|
| 1 | As the student, paste the noted chapter address into the browser and press Enter | The message «Error reading chapter of book.» shows and the chapter text does not |

---

### TC-COMPLETION-005 Course with completion tracking off shows no completion or progress
**Priority:** High · **Area:** COMPLETION · **Source:** tickets/l5-completion.md AC4, mismatch row 1 + atlas courses.md
**Preconditions:** «Kitchen basics» has completion tracking switched off and holds the Page «Kitchen safety» in «Topic 1».

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open «My courses» | The «Kitchen basics» card shows no course progress |
| 2 | Click «Kitchen basics» | No completion or progress information shows (per ticket, currently fails: the app shows «Progress: 0 / 0» under «Topic 1», mismatch row 1) |
| 3 | Click «Topic 1», then «Kitchen safety» | No completion marks show on the topic or on the page |

---

### TC-COMPLETION-006 Page with Require view is done as soon as it is opened
**Priority:** High · **Area:** COMPLETION · **Source:** tickets/l5-completion.md AC5 + atlas courses.md
**Preconditions:** Teacher has added to «Gardening for beginners» a new Page with «Require view» ticked. The student has never opened it.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open the course page | The Page shows «To do:» «View» |
| 2 | Click the Page name | The Page shows «Done:» «View» |
| 3 | Click the course short name in the breadcrumb | The Page on the course page shows «Done:» «View» |

---

## Mismatches / questions

| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: a course with completion tracking off shows students no completion or progress information («Kitchen basics») | The course page shows «Progress: 0 / 0» (with «Page: 1») under «Topic 1» | mismatch | Should the progress count be hidden when completion tracking is off? |

## Also seen
- related to AC3: a student who types a hidden chapter's address gets «Error reading chapter of book.» (TC-COMPLETION-004).
- «My courses» shows «Course progress:» «100% complete» for «Gardening for beginners» once both test activities were done, and no progress for «Kitchen basics».

## Not checked, and why
- Hiding a chapter or adding one after a student already has «Done:»: not in the ticket.
- Subchapters, showing a hidden chapter again, a Book whose chapters are all hidden but one: not tried.
- «Students can manually mark the activity as completed»: not in the ticket.
- «Kitchen basics»: «Participants», «Grades», «Competencies», «Topic 2», «Topic 3» and the Dashboard not opened.
- The «Table of contents» and «Previous» link were used only as needed; chapter move, edit and delete icons not tried.

## Test data
- Created in «Gardening for beginners»: Book reconqa-91431b4d (chapters reconqa-c666d818, reconqa-c429fca3 hidden, reconqa-8ef511d4) and Page reconqa-56bb2d26.
- Deleted: both (the chapters went with the Book). Left: none. Sam's first-visit tour was closed with «Got it» and Tess's skipped with «Skip tour».
