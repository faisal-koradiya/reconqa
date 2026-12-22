# Test cases: Activity completion, books and courses

Ticket: `tickets/l5-completion.md`
App: http://127.0.0.1:8081 ("Practice School"), run on 2026-12-22
Users: Tess Teacher (setup), Sam Student (checks)

## Mismatches

### M1. A Book shows "Done: View" although a chapter was never opened (criterion 2) - High
**Steps**
1. As Tess, create a Book with "Require view" and three visible chapters.
2. As Sam, open the Book (chapter 1 opens). The status is "To do: View".
3. Open chapter 3 from the table of contents, skipping chapter 2.

**Expected:** "To do: View", because chapter 2 is unread.
**Actual:** "Done: View". Seen on "QA Book A".

Opening **only** the last chapter by direct link also gives "Done: View", with two of three chapters never opened ("QA Book E").

### M2. A Book whose last chapter is hidden stays "To do: View" after all visible chapters are read (criterion 2) - High
**Steps**
1. As Tess, create a Book with "Require view" and chapters D1, D2, D3. Hide D3.
2. As Sam, open D1, then D2. The table of contents lists only these two.

**Expected:** "Done: View".
**Actual:** "To do: View", and it stayed so after reopening D1 and D2. There is no "Next" link on D2, so Sam has no way to finish the Book. Seen on "QA Book D".

**Likely cause of M1 and M2 (inferred from behaviour, code not inspected):** completion is triggered by opening the Book's final chapter, hidden or not, instead of by having opened every visible chapter.

### M3. "Kitchen basics" shows students progress information (criterion 4) - Medium
**Steps**
1. Confirm as Tess that completion tracking is off for Kitchen basics (course setting `enablecompletion = 0`).
2. As Sam, open the course main page and look at Topic 1.

**Expected:** no completion or progress information.
**Actual:** Topic 1 shows "Page: 1" and **"Progress: 0 / 0"**.

The Topic 1 section page and the "Kitchen safety" page showed no completion or progress information.

## Test cases

| ID | AC | Case (as Sam unless stated) | Expected | Actual | Result |
|----|----|------|----------|--------|--------|
| TC01 | 1 | Unread Books with "Require view" on the course page | "To do: View" | "To do: View" on Books A-D (E not checked before opening) | Pass |
| TC02 | 2 | Book A: open chapter 1 only | "To do: View" | "To do: View" | Pass |
| TC03 | 2 | Book A: then open chapter 3, skipping 2 | "To do: View" | "Done: View" | **Fail (M1)** |
| TC04 | 2 | Book A: then open chapter 2 (all now read) | "Done: View" | "Done: View" (already set at TC03) | Pass, not independent |
| TC05 | 2 | Book E: open only the last of three chapters by direct link | "To do: View" | "Done: View" | **Fail (M1)** |
| TC06 | 2, 3 | Book B (middle chapter hidden): open B1 only | "To do: View" | "To do: View" | Pass |
| TC07 | 2, 3 | Book B: then open B3 (all visible read) | "Done: View" | "Done: View" | Pass* |
| TC08 | 2, 3 | Book C (chapter C2 hidden, with subchapter C2.1): open C1, then C3 | "To do" after C1, "Done" after C3 | As expected | Pass* |
| TC09 | 2, 3 | Book D (last chapter hidden): open D1 and D2 | "Done: View" | "To do: View" | **Fail (M2)** |
| TC10 | 3 | Tess hides a middle chapter; Sam views the contents | Chapter not listed | B lists B1, B3 only | Pass |
| TC11 | 3 | Tess hides a chapter that has a subchapter | Both not listed | C lists C1, C3 only | Pass |
| TC12 | 3 | Tess hides the last chapter | Not listed | D lists D1, D2 only | Pass |
| TC13 | 3 | Open hidden chapter B2 by direct link | Content not shown | "Error reading chapter of book." | Pass (beyond ticket) |
| TC14 | 4 | Kitchen basics main course page | No completion or progress info | "Progress: 0 / 0" on Topic 1 | **Fail (M3)** |
| TC15 | 4 | Kitchen basics, Topic 1 section page | No completion or progress info | None shown | Pass |
| TC16 | 5 | QA Page with "Require view": open it | "To do: View" before, "Done: View" after | As expected | Pass |

\* TC07 and TC08 open the final chapter last, so they would also pass under the faulty behaviour in M1. Retest them after a fix, opening the final chapter first.

## Not run
- Hiding or unhiding a chapter, or adding one, after a Book is already "Done: View". The ticket does not say what should happen.
- A Book where the only unread chapters are subchapters.
- Other students (Mia, Leo, Ana).

## Data left in "Gardening for beginners" (Topic 2)
- "QA Page"
- "QA Book A", "QA Book B hidden middle", "QA Book C hidden parent", "QA Book D hidden last", "QA Book E last only"

Sam's completion state on these is now used up, so use fresh Books or another student to retest. Tess's edit mode was switched on during setup.
