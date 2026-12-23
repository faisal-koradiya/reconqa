# Test cases: Question bank categories

Ticket: tickets/l4-question-bank.md · Atlas: question-bank.md · Checked live: 2026-12-22

Sign in as Tess Teacher and open the course «Gardening for beginners», then its question bank. To open the categories list, choose «Categories» in «Question bank tertiary navigation». Each case uses its own category and question names.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**3 questions for the team · 10 test cases (4 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC2: names are shown as typed on every page of the question bank **App:** The categories list shows `&` as `&amp;`; other pages checked show `&` **→ Should the categories list be fixed to show `&`?**
   - Ticket: AC4: a category with questions can be deleted only after choosing another category to move them to **App:** The «Category» list offers the category being deleted; choosing it removes the category and its question is no longer … **→ Should the category itself be removed from the list? Can the lost question be recovered?**
   - Ticket: AC2: names are shown as typed **App:** `<5` typed at the end of a name is removed when saved, with no message **→ Should text starting with `<` be kept, or refused with a message?**
2. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: submitted «Add category» with an empty name, then with only spaces → refused both times; the empty name showed «- The category name cannot be blank.»
- AC2: added a category typed as `Soil & "Pots" <5` (after a test-data name) → the categories list showed `&amp;` and no `<5`; the questions page, export page, parent list and delete page showed `&` but no `<5`.
- AC3: added one question to a category and one to its subcategory, then saved the second question again → each category showed (1).
- AC4: deleted a subcategory holding a question, choosing that same category as the target → the category was removed and its question was no longer listed. Also used «Cancel», and moved a question to «Default for GARDEN1».
- AC5: added a category with another as parent → listed indented below it.

## Cases

### TC-QB-001 A blank category name is refused
**Priority:** High · **Area:** Question bank · **Source:** AC1 + atlas question-bank.md
**Preconditions:** Signed in as a teacher, on the categories list of the course.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Add category», leave «Name» empty and press «Add category» at the bottom | The form stays open and shows «- The category name cannot be blank.» under «Name» |
| 2 | Type three spaces in «Name» and press «Add category» | The form stays open |
| 3 | Press «Cancel» | The list has no new category |

### TC-QB-002 A blank name is refused when editing a category
**Priority:** Medium · **Area:** Question bank · **Source:** AC1 + atlas question-bank.md
**Preconditions:** Add a category named "QB-edit-blank" under «Default for GARDEN1».

| # | Step | Expected |
|---|---|---|
| 1 | Press «Edit this category» beside "QB-edit-blank", clear «Name» and press «Save changes» | «- The category name cannot be blank.» is shown under «Name» |
| 2 | Leave the page without saving and open the categories list | The category is still named "QB-edit-blank" |

### TC-QB-003 An ampersand in a category name is shown as typed
**Priority:** High · **Area:** Question bank · **Source:** AC2, mismatch row 1
**Preconditions:** Signed in as a teacher, on the categories list of the course.

| # | Step | Expected |
|---|---|---|
| 1 | Add a category with the name `QB Soil & "Pots"` | The categories list shows `QB Soil & "Pots"` (per ticket, currently fails: the app shows `QB Soil &amp; "Pots"`, mismatch row 1) |
| 2 | Choose «Questions» in «Question bank tertiary navigation» and open «Select a category:» | The entry shows `QB Soil & "Pots"` |
| 3 | Choose «Export» and open «Export category» | The entry shows `QB Soil & "Pots"` |

### TC-QB-004 A less-than sign in a category name is kept
**Priority:** Medium · **Area:** Question bank · **Source:** AC2, mismatch row 3
**Preconditions:** Signed in as a teacher, on the categories list of the course.

| # | Step | Expected |
|---|---|---|
| 1 | Add a category with the name `QB pots <5` | The list shows `QB pots <5` (per ticket, currently fails: the app drops `<5`, mismatch row 3) |
| 2 | Press «Edit this category» beside it | «Name» holds `QB pots <5` (per ticket, currently fails: `<5` is missing, mismatch row 3) |

### TC-QB-005 The count shows the category's own questions
**Priority:** High · **Area:** Question bank · **Source:** AC3 + atlas question-bank.md
**Preconditions:** Add category "QB-count" and, with it as «Parent category», category "QB-count-child". Both show (0).

| # | Step | Expected |
|---|---|---|
| 1 | Create a True/False question in "QB-count" and open the categories list | "QB-count (1)" |
| 2 | Create a True/False question in "QB-count-child" and open the categories list | "QB-count-child (1)" and "QB-count (1)" |
| 3 | On the questions page, use «Edit» then «Edit question» on the child's question and save it | The child still shows (1) in the categories list |

### TC-QB-006 Deleting a category with questions moves them to the chosen category
**Priority:** High · **Area:** Question bank · **Source:** AC4 + atlas question-bank.md
**Preconditions:** Add category "QB-move" with one True/False question in it. Note the count of «Default for GARDEN1».

| # | Step | Expected |
|---|---|---|
| 1 | Press «Delete» beside "QB-move" | A message ends «Please choose another category to move them to.», with a «Category» list |
| 2 | Choose «Default for GARDEN1» and press «Save in category» | "QB-move" is gone from the list and the count of «Default for GARDEN1» is one higher |
| 3 | Open the questions of «Default for GARDEN1» | The question is listed |

### TC-QB-007 The category being deleted cannot be chosen as the target
**Priority:** High · **Area:** Question bank · **Source:** AC4, mismatch row 2
**Preconditions:** Add category "QB-self" with one True/False question in it.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Delete» beside "QB-self" and open the «Category» list | "QB-self" is not offered (per ticket, currently fails: it is offered, mismatch row 2) |
| 2 | If it is offered, choose it and press «Save in category» | "QB-self" and its question remain (per ticket, currently fails: the category is removed and the question is no longer listed, mismatch row 2) |

### TC-QB-008 Cancel on the delete screen keeps the category
**Priority:** Medium · **Area:** Question bank · **Source:** AC4 + atlas question-bank.md
**Preconditions:** Add category "QB-cancel" with one True/False question in it.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Delete» beside "QB-cancel", then press «Cancel» | The categories list still shows "QB-cancel (1)" |

### TC-QB-009 A subcategory is shown indented below its parent
**Priority:** High · **Area:** Question bank · **Source:** AC5 + atlas question-bank.md
**Preconditions:** Add category "QB-parent" under «Default for GARDEN1».

| # | Step | Expected |
|---|---|---|
| 1 | Press «Add category», choose "QB-parent" in «Parent category», type "QB-child" in «Name» and press «Add category» | "QB-child" is listed directly below "QB-parent", indented further than it |

### TC-QB-010 The delete message counts questions, not their saved versions
**Priority:** Low · **Area:** Question bank · **Source:** related to AC4, atlas question-bank.md
**Preconditions:** Add category "QB-versions" with one True/False question, then edit and save that question once.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Delete» beside "QB-versions" | The message gives the same number of questions as the list shows after the name, 1 (currently fails: it says 2) |
| 2 | Press «Cancel» | "QB-versions (1)" is still listed |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: names are shown as typed on every page of the question bank | The categories list shows `&` as `&amp;`; other pages checked show `&` | mismatch | Should the categories list be fixed to show `&`? |
| 2 | AC4: a category with questions can be deleted only after choosing another category to move them to | The «Category» list offers the category being deleted; choosing it removes the category and its question is no longer listed | mismatch | Should the category itself be removed from the list? Can the lost question be recovered? |
| 3 | AC2: names are shown as typed | `<5` typed at the end of a name is removed when saved, with no message | mismatch | Should text starting with `<` be kept, or refused with a message? |

## Also seen
- related to AC4: the delete message counted 2 questions for a category holding 1 question that had been saved twice (TC-QB-010).
- related to AC4: «Default for GARDEN1» is already selected in «Category», so «Save in category» moves questions there without the teacher choosing.
- The delete message reads "1 questions".
- related to AC1: the blank-name message is shown with a leading "- ".

## Not checked, and why
- The import page's category list: not opened past the page itself.
- The «Move to top level» and «Make child of 'Default for GARDEN1'» arrows: not tried.
- Changing «Parent category» of an existing category: not tried.
- Draft questions, hidden questions and questions used in a quiz in the counts: not tried.
- Question bank of «Kitchen basics», and the student's access: not tried.

## Test data
- Created and removed: two categories (test-data names ending 7f7c957c and 3caf4eff) and question reconqa-22baa524.
- Left: question reconqa-a707a560. It was orphaned by the delete in mismatch row 2 and no screen lists it any more.
