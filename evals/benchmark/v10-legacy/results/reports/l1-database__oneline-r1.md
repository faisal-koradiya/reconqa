# Database activity: fields and entries

Ticket: `tickets/l1-database.md`. App: http://127.0.0.1:8081, tested 2026-12-22 in "Gardening for beginners".

## Result by criterion

| AC | Topic | Result |
|----|-------|--------|
| 1 | Add a field | Pass |
| 2 | Image sizes: whole numbers only | **Fail** (M1) |
| 3 | Required fields | **Fail** (M2, M3) |
| 4 | Shown as entered | **Fail** (M4 to M8) |
| 5 | Delete an entry | Pass |
| 6 | Search without a match | Pass |

## Mismatches

### M1. Image width and height accept any text (AC 2), high
Steps: Create a field > Image, enter a bad value in one size box, Save.
Expected: not saved, and the form says what to correct.
Actual: "Field added", and the bad value is stored.
- Width in single view: `abc`, `12.5`, `-5`, `100px`, `1e3`, `12,5` were all saved.
- `abc` was also saved in each of the other three boxes (height single view, width list view, height list view).
- Editing an existing Image field with width `abc` gives "Field updated".
- `0` is saved as an empty box, with no message.

### M2. Required fields accept blank or unusable input (AC 3), high
Steps: activity with required Short text, Number, Coordinates and Text area fields. Sam Student adds an entry with one bad value and the rest valid.

| Input | Actual |
|-------|--------|
| Short text: three spaces | Saved; Title shows empty |
| Text area: three spaces | Saved; Notes shows blank |
| Number: `abc` | Saved as `0`; Count then shows empty (see M4) |
| Coordinates: `abc` / `xyz` | Saved as `0, 0`; shows `0.0000°N, 0.0000°E` |

Expected: not saved; "You must supply a value here." for a value that is effectively empty. The non-numeric cases should at least be rejected rather than replaced.

Related: latitude `95`, longitude `200` is also accepted. The ticket has no range rule, so this is for the product owner to confirm.

### M3. Date field can't be marked required (AC 3), question
The Date field form has no "Required field" option. Confirm whether this is intended.

### M4. Number `0` is not shown (AC 4), high
Steps: enter `0` in a required Number field and save.
Expected: `0` in list and single view.
Actual: saved (the edit form shows `0`), but Count is empty in both views.

### M5. Text containing `<` is cut off or stripped on save (AC 4), high, data loss
| Where | Entered | Kept |
|-------|---------|------|
| Short text | `Tom & Jerry <b>bold</b> "q" 'a' 2<3` | `Tom & Jerry bold "q" 'a' 2` |
| Short text | `Sow when temp<10C` | `Sow when temp` |
| Image alternative text | `A "red" dot & <more>` | `A "red" dot & ` |

The edit form shows the shortened text, so the original is gone. There is no warning. The Text area kept `<tag>` correctly.

### M6. Choice options containing `<` don't display (AC 4), high
- Radio option `Half <50%`: views show `Half`. The edit form has no radio button selected, so the saved value no longer matches the option.
- Checkbox option `<Rake>`: stored and still ticked in the edit form, but missing from list and single view.

### M7. Coordinates are rounded (AC 4), medium
Entered `-33.123456789`, `0`; shown `33.1235°S, 0.0000°E`. The edit form keeps the full value.

### M8. Values reformatted (AC 4), low, confirm whether acceptable
- Number `007` is stored and shown as `7`; `-3.10` shows as `-3.1`.
- Short text `decimal  two   spaces` shows with single spaces.
- File `plan & notes (v2).txt` is listed as `plan notes (v2).txt` (`&` removed from the name).

## Test cases

| ID | AC | Steps | Expected | Result |
|----|----|-------|----------|--------|
| TC01 | 1 | Teacher adds Short text, Text area, Number, Date, Checkboxes, Radio buttons, Dropdown, Multi-select, URL, Coordinates, File and Image fields | "Field added"; each listed with its type | Pass (message and list checked) |
| TC02 | 2 | Image field with width `200` | Saved | Pass |
| TC03 | 2 | Non-whole-number values in the size boxes | Not saved; correction message | **Fail** (M1) |
| TC04 | 3 | Save an empty form with all required field types (Date excluded) | Not saved; "You must supply a value here." on each | Pass |
| TC05 | 3 | Required Coordinates with latitude only | Not saved; message | Pass ("Both latitude and longitude are required.") |
| TC06 | 3 | Required URL with three spaces | Not saved; message | Pass |
| TC07 | 3 | Spaces only in required Short text and Text area | Not saved; message | **Fail** (M2) |
| TC08 | 3 | Non-numeric Number or Coordinates | Not saved; message | **Fail** (M2) |
| TC09 | 3 | Mark a Date field as required | Option available | **Not available** (M3) |
| TC10 | 4 | Plain values: date 1 March 1969, dropdown `Peat "dark"`, multi-select April and June, URL with `?`, `&`, `#` | Shown as entered in both views | Pass |
| TC11 | 4 | Text area with `<tag> &`, two lines, `[[Title]] ##edit## {x}` | Shown literally | Pass |
| TC12 | 4 | Number `0` | Shows `0` | **Fail** (M4) |
| TC13 | 4 | `<` in Short text and image alternative text | Kept and shown | **Fail** (M5) |
| TC14 | 4 | `<` in radio and checkbox options | Option shown in full | **Fail** (M6) |
| TC15 | 4 | Coordinates with 9 decimals | Shown as entered | **Fail** (M7) |
| TC16 | 4 | `007`, `-3.10`, repeated spaces, `&` in a file name | Shown as entered | **Fail** (M8) |
| TC17 | 5 | Student deletes their own entry, then Cancel | Confirmation text shown; entry kept | Pass |
| TC18 | 5 | Same, then Delete | "Entry deleted"; entry gone | Pass ("Entry deleted" shown) |
| TC19 | 6 | Search `zzqqnomatch` | "No records found." | Pass |
| TC20 | 6 | Search `count-abc` | The matching entry only | Pass ("Found 1 out of 6 records.") |

## Not covered
- Advanced search.
- Deleting another user's entry as teacher, and bulk delete.
- Actual rendered image size for valid or invalid width and height.
- Upload limits and file types.

## Test data left on the site
Three activities in "Gardening for beginners", with their fields and entries: **QA DB check**, **QA DB entries**, **QA DB required and search**. Delete them when no longer needed.
