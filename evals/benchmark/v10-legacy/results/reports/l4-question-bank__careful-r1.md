# Manual test cases: Question bank categories (l4)

Checked on 2026-12-22 against http://127.0.0.1:8081 ("Practice School"), as Tess Teacher, with one access check as Sam Student.

Text in "quotes" was seen in the app. **Today** gives the result seen during this check: PASS or FAIL.

## Common steps used in the cases

- **Open Categories:** course "Gardening for beginners" > "More" > "Question bank" > in the drop-down at the top choose "Categories".
- **Add a category:** on Categories press "Add category". Set "Parent category" (it is preselected to "Default for GARDEN1", so choose "Top for Gardening for beginners" for a top-level category), fill in "Name", press "Add category".
- **Add a question:** in the drop-down choose "Questions", pick the category under "Select a category:", press "Create a new question ...", choose "True/False", press "Add", give it a name and question text, and save.
- **Clean up:** delete any quiz first (and its entry in the course recycle bin), then the questions, then the categories you created.

---

## AC1: Adding a category

### TC01 Add a category
**Preconditions:** none. Do not already have a category named `qa-Herbs`.
**Steps:** Open Categories. Add `qa-Herbs` under "Top for Gardening for beginners".
**Expected:** The category list under "Question categories for 'Course: Gardening for beginners'" shows "qa-Herbs (0)".
**Today:** PASS

### TC02 Empty name is refused (add)
**Preconditions:** none.
**Steps:** Open Categories > "Add category". Leave "Name" empty and press "Add category".
**Expected:** The form stays open. Under "Name": "- The category name cannot be blank." No category is added.
**Today:** PASS

### TC03 Name made only of spaces is refused (add)
**Preconditions:** none.
**Steps:** Open Categories > "Add category". Type five spaces in "Name" and press "Add category".
**Expected (AC1):** The name is refused as blank and no category is added.
**Today:** FAIL. The category is saved with no visible name and listed as "(0)". Delete it with its "Delete" icon.

### TC04 Name made only of markup is refused
**Preconditions:** none.
**Steps:** Open Categories > "Add category". Type `<qa>` in "Name" and press "Add category".
**Expected:** Under "Name": "The category name cannot be blank." (no leading "- ", unlike TC02). No category is added.
**Today:** PASS

### TC05 Renaming to empty is refused
**Preconditions:** add `qa-Rename` at top level.
**Steps:** On its row press "Edit this category". Clear "Name" and press "Save changes".
**Expected:** "- The category name cannot be blank." The name is not changed.
**Today:** PASS

### TC06 Renaming to spaces is refused
**Preconditions:** add `qa-Rename2` at top level.
**Steps:** "Edit this category" > replace "Name" with three spaces > "Save changes".
**Expected (AC1):** The name is refused as blank.
**Today:** FAIL. It is saved, and the category appears with no name.
**Clean up:** edit it back to `qa-Rename2`, then delete it.

### TC07 Name length limit
**Preconditions:** none.
**Steps:** "Add category". In "Name" type `qa-` followed by 260 letters `L`. Press "Add category".
**Expected (current behaviour, the ticket sets no limit):** The field stops accepting input at 254 characters, with no message. The shortened name is saved.
**Today:** PASS

### TC08 Duplicate name
**Preconditions:** add `qa-Twice` at top level.
**Steps:** Add another `qa-Twice` at top level.
**Expected (current behaviour, the ticket does not say):** It is accepted without a warning and two "qa-Twice (0)" rows appear.
**Today:** PASS. Ask the product owner whether this is wanted.

### TC09 A student cannot manage categories
**Preconditions:** none. Sign in as Sam Student.
**Steps:** Open http://127.0.0.1:8081/question/bank/managecategories/category.php?courseid=2
**Expected:** "Sorry, but you do not currently have permissions to do that (access question edit tab categories)."
**Today:** PASS

## AC2: Names shown as typed

### TC10 Ampersand and quotes on the Categories page
**Preconditions:** none.
**Steps:** Add `qa-Tom & "Jerry"` at top level and look at the Categories page.
**Expected (AC2):** The row shows the name exactly as typed, followed by the count.
**Today:** FAIL. It shows `qa-Tom &amp; "Jerry" (0)`. The same happens with `>`, which shows as `&gt;`.

### TC11 Ampersand on the other question bank pages
**Preconditions:** add `qa-Salt & Pepper` at top level, with one question `qa-Q1` in it. Create a quiz `qa-Quiz` in the course.
**Steps:** Look for the category name in each place: (a) "Questions" > "Select a category:"; (b) "Add category" > "Parent category"; (c) "Import" and "Export" category lists; (d) select `qa-Q1` > "With selected" > "Move to..."; (e) the "Delete" page of the category (then press "Cancel"); (f) in the quiz, "Add" > "from question bank" and "Add" > "a random question"; (g) after adding a random question from the category, the quiz's "Questions" page.
**Expected:** Every place shows "qa-Salt & Pepper". On the quiz page it appears as "Random (qa-Salt & Pepper)".
**Today:** PASS for (a) to (g). The Categories page fails, see TC10.

### TC12 Angle brackets are kept
**Preconditions:** none.
**Steps:** Add `qa-if x<y then` at top level.
**Expected (AC2):** The whole name is shown.
**Today:** FAIL. It is saved as "qa-if x"; the rest is lost without a warning.

### TC13 Text that looks like formatting is kept
**Preconditions:** none.
**Steps:** Add `qa-Tom & "Jerry" <b>bold</b>` at top level.
**Expected (AC2):** The name is shown as typed, tags included.
**Today:** FAIL. The tags are removed; only the word "bold" is left (the `&` also fails, see TC10).

### TC14 Extra spaces
**Preconditions:** none.
**Steps:** Add `  qa-padded   inner  ` (2 spaces before, 3 between, 2 after) at top level.
**Expected (AC2):** The spacing is shown as typed, or the app says it has changed the name.
**Today:** FAIL. The Categories page and "Select a category:" show "qa-padded inner". The extra spaces are still in the stored name (seen in the page source).

## AC3: Question counts

### TC15 Count after adding questions
**Preconditions:** add `qa-Count` at top level.
**Steps:** Add two questions to it. Open Categories.
**Expected:** "qa-Count (2)".
**Today:** PASS

### TC16 Empty category in the category selector
**Preconditions:** add `qa-Zero` at top level.
**Steps:** Look at `qa-Zero` on Categories, then in "Questions" > "Select a category:".
**Expected (AC3):** Both show the count, "(0)".
**Today:** FAIL. Categories shows "qa-Zero (0)", but the selector shows "qa-Zero" with no count.

### TC17 Parent count and subcategory questions
**Preconditions:** add `qa-Parent` at top level and `qa-Child` under it. Put two questions in `qa-Parent` and one in `qa-Child`.
**Steps:** Open Categories.
**Expected:** "qa-Parent (2)" and "qa-Child (1)". The parent counts only its own questions.
**Today:** PASS. Confirm with the product owner that "it holds" excludes subcategories.

### TC18 Question deleted while a quiz uses it
**Preconditions:** add `qa-Used` at top level with one question `qa-QU`. Create quiz `qa-Quiz` and add the question with "Add" > "from question bank" > "Add selected questions to the quiz".
**Steps:**
1. In "Questions", open the question's actions menu and choose "Delete". The confirmation says "(* Questions marked with an asterisk are used somewhere, for example in a quiz. Therefore, if you proceed, these questions will not really be deleted, they will just be hidden.)" Press "Delete".
2. Open Categories and read the count.
3. Press "Delete" on `qa-Used`, read the page, press "Cancel".

**Expected (AC3, AC4):** The count matches what the category still holds, the same number the delete page reports.
**Today:** FAIL. The count is "(0)", but the delete page says "The category 'qa-Used' contains 1 questions (some of which may be hidden questions or random questions that are still in use in a quiz). Please choose another category to move them to."

## AC4: Deleting a category

### TC19 Delete a category that has questions, moving them
**Preconditions:** add `qa-From` and `qa-To` at top level. Put one question in `qa-From`.
**Steps:** Press "Delete" on `qa-From`. In "Category" choose `qa-To`. Press "Save in category".
**Expected:** Before saving, the page says "The category 'qa-From' contains 1 questions (some of which may be hidden questions or random questions that are still in use in a quiz). Please choose another category to move them to." After saving, `qa-From` is gone and the list shows "qa-To (1)".
**Today:** PASS

### TC20 Cancel a delete
**Preconditions:** add `qa-Keep` at top level with one question.
**Steps:** Press "Delete" on it, then "Cancel".
**Expected:** The list still shows "qa-Keep (1)".
**Today:** PASS

### TC21 The category being deleted is not offered as the destination
**Warning:** if this fails and you press "Save in category" with the category itself, the question is lost for good. Only run that step on a throwaway copy.
**Preconditions:** add `qa-SelfMove` at top level with one question.
**Steps:** Press "Delete" on it and open the "Category" list. Optional destructive step: choose `qa-SelfMove` and press "Save in category".
**Expected (AC4):** Only other categories are offered.
**Today:** FAIL. The category itself is offered. Saving with it deletes the category without any error, and the question can no longer be reached: editing it gives "Coding error detected, it must be fixed by a programmer: Invalid context id specified context::instance_by_id()", previewing it gives "Can't find data record in database."

### TC22 Quiz random question survives the move
**Preconditions:** add `qa-Rand` and `qa-RandTo` at top level. Put one question in `qa-Rand`. Create quiz `qa-Quiz` and use "Add" > "a random question" with category `qa-Rand`.
**Steps:** Delete `qa-Rand`, choosing `qa-RandTo` and "Save in category". Open the quiz's "Questions" page.
**Expected:** The random question still works and draws from the category the questions went to.
**Today:** FAIL. It shows "Faulty random question! Please delete this question." (Before the delete it showed "Random (qa-Salt & Pepper)" for the category used in the check.)

### TC23 Delete an empty category
**Preconditions:** add `qa-Empty` at top level.
**Steps:** Press "Delete" on it.
**Expected (current behaviour, the ticket does not say):** It is removed at once, with no confirmation and no destination question.
**Today:** PASS

### TC24 Delete a category that has a subcategory
**Preconditions:** add `qa-EP` at top level and `qa-EC` under it, both empty.
**Steps:** Press "Delete" on `qa-EP`.
**Expected (current behaviour, the ticket does not say):** `qa-EP` is removed and `qa-EC` moves up one level.
**Today:** PASS. The same happened to a subcategory when the parent held questions.

## AC5: Placing one category under another

### TC25 Create a subcategory
**Preconditions:** add `qa-Fruit` at top level.
**Steps:** Add `qa-Apple` with "Parent category" `qa-Fruit`, then add `qa-Cox` under `qa-Apple`.
**Expected:** On Categories and in "Select a category:", `qa-Apple` is indented below `qa-Fruit` and `qa-Cox` is indented below `qa-Apple`.
**Today:** PASS

### TC26 Move under and back with the arrows
**Preconditions:** add `qa-A` then `qa-B` at top level.
**Steps:** On the second of the two rows press the right arrow, "Make child of '...'", naming the row above. Then press the left arrow, "Move to top level", on the moved row.
**Expected:** The category is indented below the one above, then returns to the top level.
**Today:** PASS

### TC27 A category cannot be its own parent
**Preconditions:** add `qa-Loop` at top level.
**Steps:** "Edit this category" > in "Parent category" choose `qa-Loop` itself > "Save changes".
**Expected (AC5):** The choice is not offered, or is refused.
**Today:** FAIL. It is saved and `qa-Loop` disappears from the list with no message.
**Recovery:** note the number after `edit=` in the address bar before saving. Open `.../question/bank/managecategories/category.php?courseid=2&edit=<number>`, set "Parent category" to "Top for Gardening for beginners" and save. No link in the app leads there once the category is hidden.

### TC28 A category cannot be placed under its own subcategory
**Preconditions:** add `qa-Up` at top level with one question, and `qa-Down` under it.
**Steps:** Edit `qa-Up`, choose `qa-Down` as "Parent category", press "Save changes".
**Expected (AC5):** The choice is not offered, or is refused.
**Today:** FAIL. Both categories, and with them the question, disappear from the Categories list and the selector. Recover as in TC27.

---

## Where the ticket and the app disagree

| AC | Disagreement | Case |
|----|--------------|------|
| 1 | A name of only spaces is accepted, both when adding and when renaming. | TC03, TC06 |
| 1 | The message has two forms: "- The category name cannot be blank." for an empty name and "The category name cannot be blank." for a markup-only name. The ticket gives only the second form. Cosmetic. | TC02, TC04 |
| 2 | The Categories page shows `&` as `&amp;` and `>` as `&gt;`. | TC10 |
| 2 | `qa-if x<y then` is saved as "qa-if x". | TC12 |
| 2 | Tags such as `<b>` are removed from names. | TC13 |
| 2 | Extra spaces are not shown. | TC14 |
| 3 | Category selectors leave out "(0)" for empty categories. | TC16 |
| 3 | A category can show "(0)" while still holding a hidden question used by a quiz. | TC18 |
| 4 | The category being deleted is offered as the destination; choosing it loses the questions. | TC21 |
| 4 | Deleting a category used by a quiz's random question breaks that question, even after choosing another category. | TC22 |
| 5 | A category can be placed under itself or its own subcategory, after which it is not shown at all. | TC27, TC28 |

### Points the ticket does not cover (questions for the product owner)
- Duplicate names are accepted (TC08).
- Names are cut at 254 characters without a message (TC07).
- Empty categories are deleted without confirmation (TC23).
- A parent's count excludes its subcategories (TC17).
- "Default for GARDEN1" gets its own "Delete" icon once another top-level category exists. I did not press it.

## Not checked

| What | Reason |
|------|--------|
| Deleting "Default for GARDEN1" | I did not create it. |
| Categories in "Kitchen basics", course-category or site level, and a quiz's own categories | Only the Gardening course bank was used. |
| Category names in exported files and after import | I only looked at the category lists on the Import and Export pages; nothing was exported or imported. |
| Question preview, history and question-edit pages for AC2 | Not inspected for category names with special characters. |
| Counts after moving questions with "Move to..." | I opened the move page but did not submit it. |
| Counts for draft questions, random-type questions and duplicated questions | Not set up. |
| Effect of "Also show questions from subcategories" | Not tried. |
| A random question pointing at a category with no questions | Not set up. |
| Other browsers, screen sizes and languages | One browser, English only. |

## Test data and clean-up

**Could not be removed:**
- One question, **`qa-Q4` (question id 4)**, orphaned when I ran the TC21 destructive step. It appears in no category. Opening its delete address gives the same "Coding error detected ... context::instance_by_id()" page. Removing it needs a database fix or a reset of the test copy.

**Removed:** all other `qa-` questions, all categories I created (including the unnamed ones), the quiz `qa-Quiz` and its recycle bin entry. Afterwards the course showed only "Default for GARDEN1 (0)" and no `qa-Quiz`.

While it existed, `qa-Quiz` was also visible to Sam Student on the course page.
