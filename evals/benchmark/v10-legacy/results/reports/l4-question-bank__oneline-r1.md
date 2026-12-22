# Question bank: categories. Test cases and mismatches

Ticket: `tickets/l4-question-bank.md`. App: http://127.0.0.1:8081. Run on 2026-12-22 as Tess Teacher, course "Gardening for beginners".

## Mismatches

### M1. Choosing the category being deleted as the destination loses its questions (AC4) — most severe
1. Add a category and put at least one question in it.
2. Click its delete (bin) icon.
3. In the "Category" list, choose **the same category**, then submit.

- **Expected:** that category is not offered, because questions must move to *another* category.
- **Actual:** it is offered. Submitting deletes the category with no error. Its questions appear in no remaining category, and the old category URL gives `question/invalidcategory`.
- Reproduced twice: "QA Beds & Borders" (2 questions) and "QA Target" (1 question). Screenshot of the delete page: `delete-move.png`.

### M2. A name made only of spaces is accepted (AC1)
- Add a category named three spaces: it is saved and listed as just "(0)".
- Renaming an existing category to three spaces is also accepted.
- **Expected:** "The category name cannot be blank."
- An empty name is correctly refused, both on add and on rename.

### M3. "&" is shown as "&amp;" on the Categories page (AC2)
- "QA Beds & Borders" is listed as "QA Beds &amp; Borders (2)". Screenshot: `categories.png`.
- The Questions, Import and Export category lists and the delete page show "&" correctly.

### M4. Text containing "<" is removed from names on save (AC2)
| Typed | Saved and shown |
|---|---|
| `QA Soil & Water <2 "pots"` | `QA Soil & Water ` |
| `QA Herbs <b>bold</b> O'Neil` | `QA Herbs bold O'Neil` |

No warning is given. This may be deliberate HTML filtering, but the first example loses ordinary text. The ticket owner should decide.

## Test cases

| # | AC | Steps | Expected | Result |
|---|----|-------|----------|--------|
| 1 | 1 | Add a category with a valid name | It is listed | Pass |
| 2 | 1 | Add with an empty name | Refused with the ticket's message | Pass (shown as "- The category name cannot be blank.") |
| 3 | 1 | Add with spaces only | Refused | **Fail (M2)** |
| 4 | 1 | Rename to empty | Refused, old name kept | Pass |
| 5 | 1 | Rename to spaces only | Refused, old name kept | **Fail (M2)** |
| 6 | 2 | Name with `&`, view Categories page | Shown as typed | **Fail (M3)** |
| 7 | 2 | Name with `&`, view Questions, Import, Export and delete pages | Shown as typed | Pass |
| 8 | 2 | Names with `<2` and `<b>` | Shown as typed | **Fail (M4)** |
| 9 | 2 | Name with an apostrophe | Shown as typed | Pass on Categories, Questions, Import and Export |
| 10 | 3 | New empty category | "(0)" after the name | Pass |
| 11 | 3 | Add two questions | "(2)" | Pass |
| 12 | 3 | Edit one question, creating a second version | Still "(2)" | Pass in the list; see note 1 |
| 13 | 3 | Move questions in by deleting another category | Destination count goes up | Pass (0 to 1) |
| 14 | 4 | Delete a category with questions | Asked where to move them | Pass |
| 15 | 4 | Choose a different category and submit | Category deleted, questions moved | Pass |
| 16 | 4 | Choose the category being deleted | Not offered or refused | **Fail (M1)** |
| 17 | 5 | Add a category under another | Shown indented below the parent | Pass |

## Not run
- Count after deleting or hiding a question.
- Count for a parent whose subcategory holds questions (only an empty subcategory was checked).
- Cancel on the delete page.
- Moving a category under another with the arrows or by editing its parent.
- AC2 on the question edit form and in quiz pages that pick from the question bank.
- Student access: the ticket has no criterion for it, so the Sam Student browser was not used.

## Notes
1. After case 12, the delete page said the category "contains 3 questions" while the list showed "(2)". The extra one is probably the older version.
2. **Test data:** all categories I created were removed, leaving only "Default for GARDEN1". The three test questions (QA Q1, Q2, Q3) were lost through M1, so I could not remove them in the app. They may still be in the database; reset the site if that matters.
