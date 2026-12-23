# Manual test cases: Activity completion, books and courses

- Ticket: `tickets/l5-completion.md`
- App: http://127.0.0.1:8081, checked on 22 December 2026
- Accounts: **Tess Teacher** (first browser), **Sam Student** (second browser)

Text in quotes was read from the app. Expected results follow the ticket's intent. Where the app differs today, the case says **Fails today**.

## Ticket and app disagreements

| AC | Ticket says | App does | Cases |
|----|-------------|----------|-------|
| 2 | The Book changes to "Done: View" when the student has opened every chapter they are able to see. | It changes to "Done: View" when the last chapter is opened, even if a middle chapter was never opened. With 3 chapters, opening 1 and then 3 was enough. | TC03 |
| 2 | Same. | If the last chapter is hidden, opening every visible chapter leaves "To do: View", including after reopening. It changed to "Done: View" only after the teacher showed the last chapter and the student opened it. | TC04 |
| 4 | A course with completion tracking switched off shows students no completion or progress information. | In "Kitchen basics" ("Enable completion tracking" is "No"), the student's course page shows "Progress: 0 / 0" under "Topic 1". | TC07 |

AC 1, 3 and 5 matched the app in what was checked.

## Common setup

Cases that need a new activity use these steps. Each case creates its own data.

**New Book or Page** (Tess Teacher, course "Gardening for beginners"):
1. Turn on "Edit mode". Under "Topic 2", choose "Add an activity or resource" and pick Book or Page.
2. Enter the name given in the case. For a Page, also enter some page content.
3. Under "Activity completion", set "Completion tracking" to "Show activity as complete when conditions are met" and tick "Require view". The default for a new Book was not this setting (it showed "Mark as done").
4. Choose "Save and return to course".

**New chapter** (Tess Teacher, inside the Book): a new Book opens the chapter form. Fill in "Chapter title" and "Content", then choose "Save changes". For later chapters, use the control `Add new chapter after "<previous chapter>"` in the "Table of contents". Tick "Subchapter" only where the case says so.

**Cleanup after each case:** delete the activity you created, then delete it from the course "Recycle bin".

## Test cases

### TC01: Unread Book shows "To do: View" (AC 1)
**Preconditions:** Book `qa-tc01-book` with chapters `qa-ch1`, `qa-ch2`. Sam has never opened it.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Sam, open the course "Gardening for beginners". | `qa-tc01-book` shows "To do: View". |

### TC02: Book is done after every chapter is opened in order (AC 2)
**Preconditions:** Book `qa-tc02-book` with chapters `qa-ch1`, `qa-ch2`, `qa-ch3`, none hidden. Sam has never opened it.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Sam, open the Book. | `qa-ch1` is shown with "To do: View". |
| 2 | Choose "Next". | `qa-ch2` is shown with "To do: View". |
| 3 | Choose "Next". | `qa-ch3` is shown with "Done: View". |
| 4 | Go back to the course page. | The Book shows "Done: View". |

Note: steps 1 and 4 were seen on other books. The full three-chapter walk in order was not run.

### TC03: Skipping a middle chapter does not complete the Book (AC 2). **Fails today**
**Preconditions:** Book `qa-tc03-book` with chapters `qa-ch1`, `qa-ch2`, `qa-ch3`, none hidden. Sam has never opened it.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Sam, open the Book. | "To do: View". |
| 2 | Open the block drawer ("Open block drawer") if it is closed. In "Table of contents", choose `qa-ch3`. Do not open `qa-ch2`. | "To do: View". |
| 3 | Go back to the course page. | The Book shows "To do: View". |

**Actual:** "Done: View" at step 2, still there after reload and on the course page.

### TC04: Hidden last chapter is not needed for completion (AC 2). **Fails today**
**Preconditions:** Book `qa-tc04-book` with chapters `qa-l1`, `qa-l2`, `qa-l3`. As Tess, choose `Hide chapter "qa-l3"`. Sam has never opened it.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Sam, open the Book. | "Table of contents" lists only `qa-l1` and `qa-l2`. Status is "To do: View". |
| 2 | Choose "Next". | `qa-l2` is shown with "Done: View". |
| 3 | Go back to the course page. | The Book shows "Done: View". |

**Actual:** "To do: View" at steps 2 and 3, and after opening both chapters again.

### TC05: Hidden middle chapter and its subchapter are not needed (AC 2, AC 3)
**Preconditions:** Book `qa-tc05-book` with chapters in this order: `qa-h1`, `qa-h2`, `qa-h2-sub` ("Subchapter" ticked), `qa-h3`. As Tess, choose `Hide chapter "qa-h2"`. Sam has never opened it.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Tess, look at the "Table of contents" controls. | `qa-h2` and `qa-h2-sub` both offer `Show chapter "..."`. |
| 2 | As Sam, open the Book. | "Table of contents" shows "1. qa-h1" and "2. qa-h3" only. Status is "To do: View". |
| 3 | Choose "Next". | "2. qa-h3" is shown with "Done: View". |
| 4 | Go back to the course page. | The Book shows "Done: View". |

### TC06: A hidden chapter cannot be opened by its address (AC 3)
**Preconditions:** Book `qa-tc06-book` with chapters `qa-h1`, `qa-h2`, `qa-h3`. As Tess, open `qa-h2`, copy the page address (it contains `chapterid=`), then choose `Hide chapter "qa-h2"`. Sam has never opened it.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Sam, open the copied address. | "Error reading chapter of book." with a "Continue" button or link. The chapter text is not shown. |
| 2 | Open the Book from the course page. | "To do: View". "Table of contents" does not list `qa-h2`. |

### TC07: Course with completion tracking off shows no progress (AC 4). **Fails today**
**Preconditions:** Existing course "Kitchen basics" with "Enable completion tracking" set to "No" (Tess can confirm this in the course "Settings"; do not save any change). No new data.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Sam, open the course "Kitchen basics". | No completion or progress information anywhere on the page. |
| 2 | Choose "Topic 1", then open "Kitchen safety". | No "To do: View" or "Done: View". |
| 3 | Open "My courses". | The "Kitchen basics" card shows no "Course progress:". |

**Actual:** step 1 fails, "Topic 1" shows "Page: 1" and "Progress: 0 / 0". Steps 2 and 3 passed.

### TC08: Page is done as soon as it is opened (AC 5)
**Preconditions:** Page `qa-tc08-page` with content `qa page text`. Sam has never opened it.

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | As Sam, open the course page. | `qa-tc08-page` shows "To do: View". |
| 2 | Open the Page. | The content is shown with "Done: View". |
| 3 | Go back to the course page. | The Page shows "Done: View". |

## Not checked

| Item | Reason |
|------|--------|
| The activity picker after "Add an activity or resource" | Activities were created by going straight to the add form's address, so the picker's labels were not read. |
| Typing content in the rich text editor | The editor did not load in the test browser. Content was filled in by script. |
| TC02 as one continuous run with three chapters | Only parts of it were seen, on other books. |
| Opening the last chapter by direct link as the very first visit | Sam had already landed on chapter 1 in each Book where the last chapter was opened. |
| Books with all chapters hidden, or with a hidden first chapter | Not covered by the runs. |
| Hiding or showing a chapter after the student already has "Done: View" | The ticket does not say what should happen, and it was not tried. |
| Students Mia, Leo and Ana | No sign-in was available for them. |
| Teacher reports on completion | Outside the acceptance criteria. |
| "Grades" and "Competencies" in "Kitchen basics" (AC 4) | Not opened. |

## Test data

Created in "Gardening for beginners", "Topic 2": Books `qa-book-order`, `qa-book-hidden`, `qa-book-lasthidden` and Page `qa-page-view`.

All four were deleted and then removed from the course "Recycle bin", which then showed "There are no items in the recycle bin." **Nothing was left that could not be removed.** Sam's activity logs still record the visits made during testing. "Edit mode" was turned off again.
