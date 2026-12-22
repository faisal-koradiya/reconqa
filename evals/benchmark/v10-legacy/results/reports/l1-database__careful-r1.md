# Manual test cases: Database activity, fields and entries

Ticket: `tickets/l1-database.md`. Checked on http://127.0.0.1:8081 ("Practice School") on 22 December 2026.

- **Users:** Tess Teacher (first browser), Sam Student (second browser).
- **Course:** "Gardening for beginners".
- **"Create database X"** means: as Tess, add a Database activity named X to that course and click "Save and display".
- **Adding a field:** on an empty database click "Create a field"; later use the "Fields" tab, then "Create a field". Pick the type, fill in "Field name", click "Save".
- **Result:** what the app did when checked. A **FAIL** case is expected to fail until the defect is fixed. Text in quotes was read from the app.

## Disagreements between the ticket and the app

| # | AC | Ticket says | The app does | Case |
|---|----|-------------|--------------|------|
| 1 | 2 | Only whole numbers are accepted for image sizes; anything else is not saved | All four size boxes accept `abc` and show "Field added". `1.5`, `-5`, `100px` and `1e3` in "Width (in pixels) in single view" are accepted too. `abc`, `1.5` and `-5` were confirmed stored as typed | TC-03, TC-04 |
| 2 | 2 | The form says what to correct | No correction message appears, on creating or on editing (editing shows "Field updated") | TC-03, TC-05 |
| 3 | 2 | Whole numbers are accepted | `0` shows "Field added", but the box is empty when the field is reopened. The ticket does not say whether 0 is a valid size | TC-04 |
| 4 | 3 | A required field can't be left empty | A required "Short text" containing only spaces is saved and displays as empty | TC-08 |
| 5 | 3 | Same | A required "Text area" containing only spaces is saved and displays as blank | TC-09 |
| 6 | 3 | Same | A required "Number" containing `abc` is saved with no value and no message | TC-10 |
| 7 | 3 | The message is "You must supply a value here." | For "Coordinates" with only the latitude filled in, the message is "Both latitude and longitude are required." The entry is not saved. This may be intended; the ticket should say so | TC-11 |
| 8 | 4 | Shown as entered (Short text) | Text is cut or changed: `2<3 and a<b` shows as `2`; `qa x<y` as `qa x`; `<b>qa</b> & "x"` loses the `<b>` tags; `qa &amp; &lt;` shows as `qa & <` | TC-12 |
| 9 | 4 | Shown as entered (Short text spacing) | Double spaces display as one; leading spaces are not displayed | TC-13 |
| 10 | 4 | Shown as entered (Number) | `007.50` shows as `7.5`; `1,5` as `1`; `12345678901234567890` as `1.2345678901235E+19`; `abc` is dropped | TC-14 |
| 11 | 4 | Shown as entered (Number) | `0` is kept in the edit form but shows as empty in the entry | TC-15 |
| 12 | 4 | Shown as entered (URL) | `example.com/a?b=1&c=2` becomes `http://example.com/a?b=1&c=2` | TC-16 |
| 13 | 4 | Shown as entered (Coordinates) | `51.5` and `-0.1275` show as `51.5000°N, 0.1275°W`. Probably a deliberate format | TC-17 |
| 14 | 4 | Shown as entered (choice options) | A teacher's option typed as `<b>Bold</b>` shows as `Bold` in Checkboxes, Radio buttons and Multi-select list | TC-18 |
| 15 | 4 | Shown as entered (Image "Alternative text") | `qa alt <1>` is stored as `qa alt ` | TC-19 |

No disagreement was found for AC1, AC5 or AC6.

Rows 8 (`2<3` losing most of the sentence), 11 and 6 lose what the user typed without any warning, so I would fix those first.

---

## AC1: adding a field

### TC-01 Add a field and see it listed with its type (PASS)
**Preconditions:** Create database `qa-tc01` with no fields.
**Steps:**
1. As Tess, click "Create a field" and pick "Short text".
2. Enter `qa-text` in "Field name" and click "Save".

**Expected:** "Field added" is shown. The list has a row with "Field name" `qa-text`, "Field type" "Short text", "Required" "No".
**Also checked:** all 12 types show "Field added": "Checkboxes", "Coordinates", "Date", "Dropdown list", "File", "Image", "Multi-select list", "Number", "Radio buttons", "Short text", "Text area", "URL".

### TC-02 Empty or duplicate field name is refused (PASS)
**Preconditions:** Create database `qa-tc02` with a "Short text" field `qa-one`.
**Steps:**
1. Add a "Short text" field, leave "Field name" empty, click "Save".
2. Add another, enter `qa-one`, click "Save".

**Expected:** Both times "Please choose another name for this field" is shown and no field is added.

## AC2: image field sizes

The boxes are "Width (in pixels) in single view", "Height (in pixels) in single view", "Width (in pixels) in list view" and "Height (in pixels) in list view".

### TC-03 Letters in a size box (FAIL)
**Preconditions:** Create database `qa-tc03` with no fields.
**Steps:**
1. Add an "Image" field `qa-img1`, enter `abc` in the first size box only, click "Save".
2. Repeat with `qa-img2` to `qa-img4`, putting `abc` in each of the other three boxes in turn.

**Expected:** The field is not saved and the form says what to correct.
**Result:** "Field added" all four times. Reopening `qa-img1` shows `abc`.

### TC-04 Values that are not whole positive numbers (FAIL)
**Preconditions:** Create database `qa-tc04` with no fields.
**Steps:** For each of `1.5`, `-5`, `0`, `100px`, `1e3`: add a new "Image" field (`qa-img-1`, `qa-img-2`, ...), enter the value in "Width (in pixels) in single view", click "Save". Then reopen each field.
**Expected:** `1.5`, `-5`, `100px` and `1e3` are refused with a message saying what to correct. Confirm with the product owner what `0` should do.
**Result:** "Field added" for all five. Reopened: `1.5` and `-5` are stored as typed, `0` is empty. `100px` and `1e3` were not reopened.

### TC-05 Invalid size when editing a field (FAIL)
**Preconditions:** Create database `qa-tc05` with an "Image" field `qa-pic` sized 100 / 100 / 50 / 50. Add one entry with a 300×200 PNG.
**Steps:**
1. Open `qa-pic` from the "Fields" tab.
2. Change the single view width to `abc` and click "Save".
3. Open the entry in "Single view".

**Expected:** The change is refused with a message saying what to correct.
**Result:** "Field updated". The picture then displays at 150×100.

### TC-06 Valid whole numbers are saved and applied (PASS)
**Preconditions:** Create database `qa-tc06` with no fields. Have a 300×200 PNG ready.
**Steps:**
1. Add an "Image" field `qa-pic` with 100, 100, 50, 50 in the four boxes and click "Save".
2. Click "Add entry" (on the "Database" tab), upload the PNG, click "Save".
3. Look at the picture in "Single view", then "List view".

**Expected:** "Field added". The picture is 100×100 in single view. In list view it is 50 wide.
**Result:** As expected. In list view it was 50×33: the picture kept its proportions rather than using the height of 50. AC2 does not say which is right.

## AC3: required fields

### TC-07 Required fields left empty (PASS)
**Preconditions:** Create database `qa-tc07` with one field of each type except "Date", each with "Required field" ticked (11 fields). Give the four choice types the options `Red`, `Salt & Pepper`.
**Steps:** Click "Add entry", fill nothing, click "Save".
**Expected:** The entry is not saved. "You must supply a value here." is shown at each of the 11 fields.
**Note:** A "Date" field always has a day, month and year selected (today by default), so it cannot be left empty.

### TC-08 Required short text with only spaces (FAIL)
**Preconditions:** Create database `qa-tc08` with a required "Short text" field `qa-text`.
**Steps:** Click "Add entry", type three spaces, click "Save".
**Expected:** Not saved; "You must supply a value here."
**Result:** Saved. `qa-text` is empty in the entry.

### TC-09 Required text area with only spaces (FAIL)
**Preconditions:** Create database `qa-tc09` with a required "Text area" field `qa-area`.
**Steps:** Click "Add entry", type four spaces in the editor, click "Save".
**Expected:** Not saved; "You must supply a value here."
**Result:** Saved with a blank value.

### TC-10 Required number with letters (FAIL)
**Preconditions:** Create database `qa-tc10` with a required "Number" field `qa-n`.
**Steps:** Click "Add entry", type `abc`, click "Save".
**Expected:** Not saved, with a message.
**Result:** Saved; `qa-n` is empty.

### TC-11 Only one coordinate filled in (check the message against AC3)
**Preconditions:** Create database `qa-tc11` with a required "Coordinates" field `qa-coord`.
**Steps:** Click "Add entry", enter `10` as "Latitude", leave "Longitude" empty, click "Save".
**Expected:** Not saved.
**Result:** Not saved. The message is "Both latitude and longitude are required."

## AC4: shown as entered

In every case below, check the value in both "Single view" and "List view". The altered values in TC-12, TC-14 and TC-15 were read from the page shown after saving; TC-12 to TC-19 expect the same in both views.

### TC-12 Short text with `<`, tags and entities (FAIL)
**Preconditions:** Create database `qa-tc12` with a "Short text" field `qa-t`.
**Steps:** Add one entry for each value: `2<3 and a<b`, `qa x<y`, `<b>qa</b> & "x"`, `qa &amp; &lt;`.
**Expected:** Each shows exactly as typed.
**Result:** `2`, `qa x`, `qa & "x"`, `qa & <`.

### TC-13 Short text spacing (FAIL)
**Preconditions:** Create database `qa-tc13` with a "Short text" field `qa-t`.
**Steps:** Add entries with `qa  two` (two spaces) and `  qa lead` (two leading spaces). Then open the second for editing.
**Expected:** Spacing shows as typed.
**Result:** The display collapses or drops the spaces. The edit form still has them.

### TC-14 Number formats (FAIL)
**Preconditions:** Create database `qa-tc14` with a "Number" field `qa-n` and a "Short text" field `qa-t`.
**Steps:** Add entries (`qa-t` = `qa-num`) with `007.50`, `1,5`, `-3`, `12345678901234567890`, `abc`.
**Expected:** Each value shows as typed, or the form refuses it and says why.
**Result:** `7.5`, `1`, `-3` (correct), `1.2345678901235E+19`, empty.

### TC-15 Number zero (FAIL)
**Preconditions:** Create database `qa-tc15` with a required "Number" field `qa-n`.
**Steps:** Add an entry with `0`. View it, then open it for editing.
**Expected:** `0` is shown.
**Result:** The entry shows nothing; the edit form holds `0`.

### TC-16 URL (FAIL)
**Preconditions:** Create database `qa-tc16` with a "URL" field `qa-url`.
**Steps:** Add an entry with `example.com/a?b=1&c=2`.
**Expected:** Shows as typed.
**Result:** Shows `http://example.com/a?b=1&c=2`, as plain text.

### TC-17 Coordinates (FAIL against the literal wording)
**Preconditions:** Create database `qa-tc17` with a "Coordinates" field `qa-coord`.
**Steps:** Add an entry with latitude `51.5`, longitude `-0.1275`.
**Expected:** The same position is shown.
**Result:** `51.5000°N, 0.1275°W`. Same position, different format.

### TC-18 Choice fields with special characters (FAIL)
**Preconditions:** Create database `qa-tc18` with "Checkboxes", "Radio buttons", "Dropdown list" and "Multi-select list" fields, each with three options on separate lines: `Red`, `Salt & Pepper`, `<b>Bold</b>`.
**Steps:** Add an entry: tick all three checkboxes, choose `<b>Bold</b>` as the radio button, `Salt & Pepper` in the dropdown, and the last two in the multi-select.
**Expected:** Selected options show as the teacher typed them.
**Result:** `Red` and `Salt & Pepper` are correct. `<b>Bold</b>` shows as `Bold`.

### TC-19 Image and file (alternative text FAIL, file PASS)
**Preconditions:** Create database `qa-tc19` with an "Image" field `qa-pic` and a "File" field `qa-file`. Have `qa-image.png` and `qa-note.txt` ready.
**Steps:** Add an entry, upload both, enter `qa alt <1>` in "Alternative text", click "Save". Open it for editing.
**Expected:** The picture and `qa-note.txt` are shown, and the alternative text is `qa alt <1>`.
**Result:** Picture and file name are correct. The alternative text is `qa alt `.

### TC-20 Text area and date (PASS)
**Preconditions:** Create database `qa-tc20` with a "Text area" field `qa-area` and a "Date" field `qa-date`.
**Steps:** Add an entry: type `qa x < y & z`, press Enter, type `<i>second</i>`; select 1 March 1900.
**Expected:** Both lines show as typed (tags visible as text). The date shows "1 March 1900".

## AC5: deleting an entry

### TC-21 Teacher cancels, then deletes (PASS)
**Preconditions:** Create database `qa-tc21` with a "Short text" field and one entry `qa-del`.
**Steps:**
1. Open the entry in "Single view", open its "Actions" menu, click "Delete".
2. Click "Cancel". Check that the entry is still there.
3. Click "Delete" in the menu again, then "Delete" in the dialog.

**Expected:** The dialog is titled "Confirm", asks "Are you sure you want to delete this entry?" and has "Cancel" and "Delete". After step 3, "Entry deleted" is shown and the entry is gone.

### TC-22 Student deletes their own entry (PASS)
**Preconditions:** Create database `qa-tc22` with a "Short text" field. As Sam, add an entry `qa-sam`.
**Steps:** As Sam, open the entry in "Single view", then "Actions", "Delete", "Delete".
**Expected:** "Are you sure you want to delete this entry?" is asked first, then "Entry deleted".

## AC6: search without a match

### TC-23 Simple search (PASS)
**Preconditions:** Create database `qa-tc23` with a "Short text" field and one entry `qa-apple`.
**Steps:** As Sam, open "List view", type `qa-nothing-zzz` in the search box and press Enter.
**Expected:** "No records found." is shown, followed by "Clear all".
**Note:** Typing alone did not filter the list within 2 seconds.

### TC-24 Advanced search (PASS)
**Preconditions:** As TC-23, but name the database `qa-tc24`.
**Steps:** As Tess, open "List view", tick "Advanced search", type `qa-nothing-zzz` in the first search box and press Enter.
**Expected:** "No records found." is shown, followed by "Clear all".

---

## Not checked

| What | Reason |
|------|--------|
| Required "Date" left empty (AC3) | The form always has a date selected |
| Invalid values in the three other size boxes, apart from `abc` (AC2) | Only the single view width was tried with `1.5`, `-5`, `0`, `100px`, `1e3` |
| Editing an existing image field with invalid values other than `abc` (AC2) | Not tried |
| "Clear all" link and "Save and add another" button | Seen but not clicked |
| Ticking the "Advanced search" box (TC-24) | The advanced form was opened by its address, not by ticking the box |
| Deleting from "List view", or several entries at once (AC5) | Only deletion from "Single view" was run |
| Tags on entries (AC4) | No tag was entered |
| Formatting applied with the editor toolbar, or pasted rich text (AC4) | Only typed text was tried |
| Wrong file type or oversized upload | Not in the ticket; not tried |
| Sam editing or deleting another person's entry; Sam adding fields | Not in the ticket; not tried |
| Entries by Mia, Leo and Ana; the "Kitchen basics" course | No sign-in used for them; not needed for these criteria |

The cases are written as self-contained versions of what was checked. During exploration the checks were run in a few shared databases, so TC-01 to TC-24 have not each been executed from scratch exactly as written.

## Test data and cleanup

Created in "Gardening for beginners": databases `qa-database`, `qa-entries`, `qa-plain` and `qa-labels`, with their fields, entries and uploaded files.

All four were deleted and also removed from the course recycle bin, which then showed "There are no items in the recycle bin." Nothing that I did not create was changed or deleted. Nothing is left that I know of and could not remove.
