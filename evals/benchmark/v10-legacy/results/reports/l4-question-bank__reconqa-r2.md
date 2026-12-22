# Question bank: categories

Ticket: tickets/l4-question-bank.md · Atlas: question-bank.md · Checked live: 2026-12-22

Open the question bank from the course "Gardening for beginners": «More» → «Question bank», then pick «Categories» in «Question bank tertiary navigation». If a tour covers the page, press its "Skip tour" button. All cases run as the teacher Tess Teacher. Replace <random> with a fresh value each run.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**2 questions for the team · 1 likely bug · 10 test cases (4 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC1: a blank name is refused with "The category name cannot be blank." **App:** An empty name is refused. A name of only spaces is accepted, both when adding and editing, and the category has no name **→ Should a name of only spaces be refused with the same message?**
   - Ticket: AC2: names are shown as typed on every page of the question bank **App:** For a name with <Pots> and &: "<Pots>" is removed on save, the categories list shows "&amp;", dropdowns show "&" … **→ Must text in angle brackets and & be kept and shown exactly?**
2. **Look at these first, they may be bugs:**
   - The category itself is offered as the target; choosing it deletes the category, and its question is no longer listed anywhere
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: added a category with an empty name → «The category name cannot be blank.», nothing added. Added a name of only spaces → accepted, listed as "(0)" with no name. Renamed a category to only spaces → also accepted.
- AC2: added a name containing <Pots> and & → "<Pots>" was gone after saving; the categories list showed "&amp;" instead of "&"; dropdowns and the delete message showed "&" but not "<Pots>".
- AC3: added a question to a child category → the list showed "(1)" after its name and "(0)" after the others; the dropdown «Select a category:» showed "(1)" too.
- AC4: deleted a category holding a question → asked for another category. The list offered the category itself; choosing it removed the category and its question was no longer listed anywhere (done twice).
- AC5: added a category with another as «Parent category» → shown nested and indented below it.

## Cases

### TC-QBANK-001 Add a category
**Priority:** High · **Area:** Question bank · **Source:** AC1 + atlas question-bank.md
**Preconditions:** Signed in as Tess Teacher, on the categories page of "Gardening for beginners".

| # | Step | Expected |
|---|---|---|
| 1 | Press «Add category» | The add form shows «Parent category» and «Name» |
| 2 | Type reconqa-<random> in «Name» and press the «Add category» button | The list shows reconqa-<random> (0) |

### TC-QBANK-002 Empty category name is refused
**Priority:** High · **Area:** Question bank · **Source:** AC1 + atlas question-bank.md
**Preconditions:** Signed in as Tess Teacher, on the categories page.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Add category», leave «Name» empty and press the «Add category» button | «The category name cannot be blank.» is shown at the «Name» field |
| 2 | Press «Cancel» | No new category is in the list |

### TC-QBANK-003 A name of only spaces is refused when adding
**Priority:** High · **Area:** Question bank · **Source:** AC1, mismatch row 1
**Preconditions:** Signed in as Tess Teacher, on the categories page.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Add category», type three spaces in «Name» and press the «Add category» button | «The category name cannot be blank.» is shown (assumed: spaces count as blank) (per ticket, currently fails: the app accepts the name, mismatch row 1) |
| 2 | Open the categories page again | No category without a name is in the list (per ticket, currently fails: an entry showing only the count is listed, mismatch row 1) |

### TC-QBANK-004 A name cannot be changed to only spaces
**Priority:** Medium · **Area:** Question bank · **Source:** AC1, mismatch row 1
**Preconditions:** Signed in as Tess Teacher. Add a category named reconqa-<random> on the categories page.

| # | Step | Expected |
|---|---|---|
| 1 | Press the «Edit this category» icon of reconqa-<random> | The «Name» field holds reconqa-<random> |
| 2 | Replace the name with three spaces and press «Save changes» | «The category name cannot be blank.» is shown (per ticket, currently fails: the change is saved, mismatch row 1) |
| 3 | Open the categories page again | The category is still named reconqa-<random> (per ticket, currently fails: it has no name, mismatch row 1) |

### TC-QBANK-005 A name with & and angle brackets is shown as typed
**Priority:** High · **Area:** Question bank · **Source:** AC2, mismatch row 2
**Preconditions:** Signed in as Tess Teacher, on the categories page.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Add category», type reconqa-<random> <Pots> & Soil in «Name» and press the «Add category» button | The list shows the name exactly as typed, then (0) (per ticket, currently fails: the app shows reconqa-<random> &amp; Soil, mismatch row 2) |
| 2 | Press «Add category» and open «Parent category» | The new category is offered with the name exactly as typed (per ticket, currently fails: "<Pots>" is missing, mismatch row 2) |
| 3 | Press «Cancel», then press the «Edit this category» icon of the new category | «Name» holds the name exactly as typed (per ticket, currently fails: "<Pots>" is missing, mismatch row 2) |

### TC-QBANK-006 The count follows the questions in a category
**Priority:** Medium · **Area:** Question bank · **Source:** AC3 + atlas question-bank.md
**Preconditions:** Signed in as Tess Teacher. Add a category named reconqa-<random>.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the new category in the list | It reads reconqa-<random> (0) |
| 2 | Click that entry, press «Create a new question ...», choose «True/False» and press «Add» | The question form opens with «Category» set to reconqa-<random> |
| 3 | Fill «Question name» and «Question text» and press «Save changes» | «Select a category:» shows reconqa-<random> (1) |
| 4 | Return to the categories page | The entry reads reconqa-<random> (1) |

### TC-QBANK-007 A parent's count does not include its child's questions
**Priority:** Low · **Area:** Question bank · **Source:** AC3 + atlas question-bank.md
**Preconditions:** Signed in as Tess Teacher. Add category reconqa-parent-<random>, add reconqa-child-<random> under it, and create one True/False question in the child.

| # | Step | Expected |
|---|---|---|
| 1 | Open the categories page | The child reads reconqa-child-<random> (1) |
| 2 | Look at the parent entry | It reads reconqa-parent-<random> (0) (assumed: the count is the category's own questions) |

### TC-QBANK-008 Deleting a category moves its questions to the chosen category
**Priority:** High · **Area:** Question bank · **Source:** AC4 + atlas question-bank.md
**Preconditions:** Signed in as Tess Teacher. Add category reconqa-<random> with one True/False question named reconqa-q-<random>.

| # | Step | Expected |
|---|---|---|
| 1 | On the categories page, press the «Delete» icon of reconqa-<random> | The page asks «Please choose another category to move them to.» |
| 2 | Choose «Default for GARDEN1» in «Category» and press «Save in category» | reconqa-<random> is no longer in the list |
| 3 | Click «Default for GARDEN1» in the list | reconqa-q-<random> is listed in that category |

### TC-QBANK-009 The category being deleted cannot be chosen as the target
**Priority:** High · **Area:** Question bank · **Source:** AC4, mismatch row 3
**Preconditions:** Signed in as Tess Teacher. Add category reconqa-<random> with one True/False question named reconqa-q-<random>. The question is lost if the defect is still there.

| # | Step | Expected |
|---|---|---|
| 1 | On the categories page, press the «Delete» icon of reconqa-<random> and open «Category» | reconqa-<random> is not offered (per ticket, currently fails: it is offered, mismatch row 3) |
| 2 | If it is offered, choose it and press «Save in category» | The category and its question are kept (per ticket, currently fails: the category is removed, mismatch row 3) |
| 3 | Open the question list of «Default for GARDEN1» with «Also show questions from subcategories» ticked | reconqa-q-<random> can still be found (per ticket, currently fails: it is not listed, mismatch row 3) |

### TC-QBANK-010 A category placed under another is shown indented
**Priority:** Medium · **Area:** Question bank · **Source:** AC5 + atlas question-bank.md
**Preconditions:** Signed in as Tess Teacher. Add category reconqa-parent-<random>.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Add category», choose reconqa-parent-<random> in «Parent category», type reconqa-child-<random> in «Name» and press the «Add category» button | The child is listed directly below the parent |
| 2 | Compare the left edges of the two entries | The child is indented further than the parent |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: a blank name is refused with "The category name cannot be blank." | An empty name is refused. A name of only spaces is accepted, both when adding and editing, and the category has no name | mismatch | Should a name of only spaces be refused with the same message? |
| 2 | AC2: names are shown as typed on every page of the question bank | For a name with <Pots> and &: "<Pots>" is removed on save, the categories list shows "&amp;", dropdowns show "&" without "<Pots>" | mismatch | Must text in angle brackets and & be kept and shown exactly? |
| 3 | AC4: a category with questions can be deleted only after choosing another category | The category itself is offered as the target; choosing it deletes the category, and its question is no longer listed anywhere | likely defect | Severity high (questions lost): should the category itself be removed from the list of targets? |

## Assumptions
- A name of only spaces counts as blank (TC-QBANK-003, TC-QBANK-004).
- The count in brackets is the category's own questions, not those of its child categories (TC-QBANK-007).

## Also seen
- related to AC4: an empty category is deleted at once, with no confirm step.
- related to AC4: the message reads "contains 1 questions".
- related to AC1: the refusal message is shown with a leading "- ".

## Not checked, and why
- «Cancel» on the move-questions page: not tried.
- «Move to top level» and «Make child of 'Default for GARDEN1'» icons: not tried.
- Deleting a parent category that has child categories: not tried.
- Deleting a category with two or more questions: not tried.
- «Import», «Export», «Category info», «ID number»: outside the criteria.
- The student account (Sam Student): no criterion involves it.

## Test data
- Categories reconqa-751be7bd, reconqa-ac76111b and reconqa-8edb4845 (and one category with a blank name): created and deleted.
- Questions reconqa-b3a3758f and reconqa-74966e28: left behind. They are no longer listed anywhere after their categories were deleted (mismatch row 3), so they cannot be deleted in the UI.
