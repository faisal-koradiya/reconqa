Ticket: tickets/l1-database.md · Atlas: database.md · Checked live: 2026-12-22

Common setup: "teacher" is Tess Teacher, "student" is Sam Student (second browser). "A new database" means: as the teacher, add a Database activity with a new test name in "Gardening for beginners". Each case creates its own.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**7 questions for the team · 2 likely bugs · 15 test cases (8 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC2: only whole numbers are accepted for image sizes **App:** "12.5", "abc", "-20", "100px" are saved with «Field added» **→ Should all four boxes accept only positive whole numbers?**
   - Ticket: AC3: a required field can't be left empty **App:** A required Short text with only spaces is saved; the entry shows it empty **→ Should spaces only count as empty?**
   - Ticket: AC4: everything is shown as entered **App:** Short text "Tom's <b>basil</b> & "mint"" shows as "Tom's basil & "mint"" **→ Should typed tags show as text?**
   - Ticket: AC4: everything is shown as entered **App:** Number "0" shows as empty in list and single view **→ Is a blank for zero intended?**
   - Ticket: AC4: everything is shown as entered **App:** Checkbox option "Water <daily>" shows as "Water" on the form and in both views **→ Should option texts keep angle brackets?**
   - Ticket: AC4: everything is shown as entered **App:** 51.507351 / -0.127758 show as "51.5074°N, 0.1278°W" **→ Is rounding to four decimals intended?**
   - Ticket: AC4: every field type **App:** File and Image values not checked: upload was blocked in this run **→ May a test file be uploaded to check these two?**
2. **Look at these first, they may be bugs:**
   - A filled but invalid URL gets «You must supply a value here.»
   - Enter in «Field name» leaves the form without adding the field
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: added fields of 12 types from «Create a field» → «Field added» (seen on the Image field); each field listed with its type.
- AC2: saved an Image field with sizes "12.5", "abc", "-20", "100px" → «Field added», values kept on reopening.
- AC3: saved an entry with all required fields empty → «You must supply a value here.» under each; saved one with only spaces in a required Short text → entry saved.
- AC4: saved two entries as the student and read them in list and single view → Short text, Number 0, a checkbox option and coordinates differ from what was typed. File and Image not checked.
- AC5: «Delete» on an entry → confirm text as in the ticket; «Cancel» kept it; «Delete» → «Entry deleted».
- AC6: searched a word no entry holds → «No records found.»

## Cases

### TC-DB-001 A teacher adds a field and sees it listed with its type
**Priority:** High · **Area:** Database · **Source:** tickets/l1-database.md AC1 + atlas database.md
**Preconditions:** A new database with no fields.

| # | Step | Expected |
|---|---|---|
| 1 | Open the database as the teacher and click «Create a field», then «Short text» | The field form with «Field name» opens |
| 2 | Type "Plant" in «Field name» and click «Save» | «Field added» is shown. The list shows "Plant" with the type «Short text» |

### TC-DB-002 Image field sizes that are not whole numbers are refused
**Priority:** High · **Area:** Database · **Source:** tickets/l1-database.md AC2, mismatch row 1
**Preconditions:** A new database.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a field», then «Image», and type "Photo" in «Field name» | The image field form opens |
| 2 | Type "12.5" in «Width (in pixels) in single view» and "abc" in «Height (in pixels) in single view» | The values are in the boxes |
| 3 | Type "-20" in «Width (in pixels) in list view» and "100px" in «Height (in pixels) in list view» | The values are in the boxes |
| 4 | Click «Save» | The field is not saved and the form says what to correct (per ticket, currently fails: the app shows «Field added» and keeps the values, mismatch row 1) |

### TC-DB-003 Image field with whole-number sizes is saved
**Priority:** Medium · **Area:** Database · **Source:** tickets/l1-database.md AC2 + atlas database.md (whole numbers not tried live)
**Preconditions:** A new database.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a field», then «Image», and type "Photo" in «Field name» | The image field form opens |
| 2 | Type "300", "200", "100" and "80" in the four width and height boxes, then click «Save» | «Field added» is shown |
| 3 | Open «Actions» for "Photo" and click «Edit» | The four boxes show 300, 200, 100 and 80 |

### TC-DB-004 Required fields left empty stop the entry from being saved
**Priority:** High · **Area:** Database · **Source:** tickets/l1-database.md AC3 + atlas database.md
**Preconditions:** A new database with a «Short text», a «Number» and a «Checkboxes» field, each with «Required field» ticked.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open the database and click «Add entry» | The entry form opens |
| 2 | Leave every field empty and click «Save» | The entry is not saved. «You must supply a value here.» is shown under each of the three fields |

### TC-DB-005 A required text field with only spaces counts as empty
**Priority:** High · **Area:** Database · **Source:** tickets/l1-database.md AC3, mismatch row 2
**Preconditions:** A new database with a «Short text» field "Plant" with «Required field» ticked.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «Add entry» and type three spaces in "Plant" | The box holds only spaces |
| 2 | Click «Save» | The entry is not saved and «You must supply a value here.» is shown (per ticket, currently fails: the app saves an entry with an empty "Plant", mismatch row 2) (assumed: spaces count as empty) |

### TC-DB-006 Short text with tags and quotes is shown as typed
**Priority:** High · **Area:** Database · **Source:** tickets/l1-database.md AC4, mismatch row 3
**Preconditions:** A new database with a «Short text» field "Plant".

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «Add entry», type "Tom's <b>basil</b> & "mint"" in "Plant" and click «Save» | The entry is saved |
| 2 | Look at the entry in «Single view», then in «List view» | Both show the text exactly as typed, including "<b>" and "</b>" (per ticket, currently fails: the app shows "Tom's basil & "mint"", mismatch row 3) |

### TC-DB-007 The number zero is shown
**Priority:** High · **Area:** Database · **Source:** tickets/l1-database.md AC4, mismatch row 4
**Preconditions:** A new database with a «Number» field "Height".

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «Add entry», type "0" in "Height" and click «Save» | The entry is saved |
| 2 | Look at the entry in «Single view», then in «List view» | "Height" shows 0 in both (per ticket, currently fails: the app shows nothing, mismatch row 4) |

### TC-DB-008 A checkbox option with angle brackets is shown in full
**Priority:** Medium · **Area:** Database · **Source:** tickets/l1-database.md AC4, mismatch row 5
**Preconditions:** A new database.

| # | Step | Expected |
|---|---|---|
| 1 | As the teacher, create a «Checkboxes» field "Needs" with the option "Water <daily>" and click «Save» | «Field added» is shown |
| 2 | As the student, click «Add entry» | The option reads "Water <daily>" (per ticket, currently fails: the app shows "Water", mismatch row 5) |
| 3 | Tick the option and click «Save» | The entry shows "Water <daily>" (per ticket, currently fails: the app shows "Water", mismatch row 5) |

### TC-DB-009 Coordinates are shown with all entered decimals
**Priority:** Medium · **Area:** Database · **Source:** tickets/l1-database.md AC4, mismatch row 6
**Preconditions:** A new database with a «Coordinates» field "Spot".

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «Add entry», type "51.507351" in «Latitude» and "-0.127758" in «Longitude», then click «Save» | The entry is saved |
| 2 | Look at the entry in «Single view», then in «List view» | Both values keep all six decimals (per ticket, currently fails: the app shows "51.5074°N, 0.1278°W", mismatch row 6) (assumed: rounding is not "as entered") |

### TC-DB-010 Other field types are shown as entered
**Priority:** Medium · **Area:** Database · **Source:** tickets/l1-database.md AC4 + atlas database.md (a date other than today's was not tried live)
**Preconditions:** A new database with «Text area», «Radio buttons», «Dropdown list», «Multi-select list», «URL» and «Date» fields; radio, dropdown and multi-select options include "Mia & Leo".

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «Add entry» and type two lines with quotes, "&" and "<b>" in the text area | The text is in the box |
| 2 | Choose "Mia & Leo" in the three choice fields, type "www.example.test/page" in the URL field and choose 3 January 2020 | The values are chosen |
| 3 | Click «Save», then look in «Single view» and «List view» | Text and options show as entered. The URL shows as "http://www.example.test/page". The date shows 3 January 2020 |

### TC-DB-011 Uploaded file and image are shown
**Priority:** Medium · **Area:** Database · **Source:** tickets/l1-database.md AC4 (per ticket, not seen in app)
**Preconditions:** A new database with a «File» and an «Image» field. A small image and a text file with a space and "&" in its name.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «Add entry», upload the image and the file, then click «Save» | The entry is saved |
| 2 | Look at the entry in «Single view», then in «List view» | The uploaded image is shown, and the file is listed with its original name |

### TC-DB-012 Deleting an entry asks first and confirms
**Priority:** High · **Area:** Database · **Source:** tickets/l1-database.md AC5 + atlas database.md
**Preconditions:** A new database with a «Short text» field and one entry added by the student.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, open the entry in «Single view», click «Actions», then «Delete» | «Are you sure you want to delete this entry?» is shown |
| 2 | Click «Cancel» | The entry is still listed |
| 3 | Open the entry again, click «Actions», «Delete», then «Delete» in the dialog | «Entry deleted» is shown and the entry is gone |

### TC-DB-013 A search without a match says so
**Priority:** Medium · **Area:** Database · **Source:** tickets/l1-database.md AC6 + atlas database.md
**Preconditions:** A new database with a «Short text» field and one entry "basil".

| # | Step | Expected |
|---|---|---|
| 1 | Open «List view», type "zzz-no-such-plant" in «Search» and click «Save settings» | «No records found.» is shown |
| 2 | Click «Clear all» | The "basil" entry is listed again |

### TC-DB-014 An invalid address in a required URL field gets a fitting message
**Priority:** Low · **Area:** Database · **Source:** tickets/l1-database.md AC3, mismatch row 7
**Preconditions:** A new database with a «URL» field "Link" with «Required field» ticked.

| # | Step | Expected |
|---|---|---|
| 1 | As the student, click «Add entry», type "www.example.test/a b" in "Link" and click «Save» | The entry is not saved. The message says the address is not valid (assumed: an empty-value message is wrong here; currently fails: the app shows «You must supply a value here.», mismatch row 7) |

### TC-DB-015 Pressing Enter in the field name does not discard the new field
**Priority:** Low · **Area:** Database · **Source:** tickets/l1-database.md AC1, mismatch row 8
**Preconditions:** A new database.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a field», then «Text area», type "Notes" in «Field name» and press Enter | "Notes" is added and «Field added» is shown (assumed: Enter saves; currently fails: the field is not added, mismatch row 8) |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: only whole numbers are accepted for image sizes | "12.5", "abc", "-20", "100px" are saved with «Field added» | mismatch | Should all four boxes accept only positive whole numbers? |
| 2 | AC3: a required field can't be left empty | A required Short text with only spaces is saved; the entry shows it empty | mismatch | Should spaces only count as empty? |
| 3 | AC4: everything is shown as entered | Short text "Tom's <b>basil</b> & "mint"" shows as "Tom's basil & "mint"" | mismatch | Should typed tags show as text? |
| 4 | AC4: everything is shown as entered | Number "0" shows as empty in list and single view | mismatch | Is a blank for zero intended? |
| 5 | AC4: everything is shown as entered | Checkbox option "Water <daily>" shows as "Water" on the form and in both views | mismatch | Should option texts keep angle brackets? |
| 6 | AC4: everything is shown as entered | 51.507351 / -0.127758 show as "51.5074°N, 0.1278°W" | mismatch | Is rounding to four decimals intended? |
| 7 | AC3: nothing about invalid addresses | A filled but invalid URL gets «You must supply a value here.» | likely defect (low) | Should it say the address is not valid? |
| 8 | AC1: nothing about the keyboard | Enter in «Field name» leaves the form without adding the field | likely defect (low) | Should Enter save the field? |
| 9 | AC4: every field type | File and Image values not checked: upload was blocked in this run | open | May a test file be uploaded to check these two? |

## Assumptions
- Spaces only count as empty (TC-DB-005).
- "As entered" rules out rounding of coordinates (TC-DB-009); adding "http://" to an address is acceptable (TC-DB-010).
- A filled but invalid address should not get the empty-value message (TC-DB-014).
- Enter in «Field name» should save (TC-DB-015).
- Image sizes: whole numbers means positive whole numbers (TC-DB-002).

## Also seen
- related to AC4: an address typed without "http://" is shown with it added.

## Not checked, and why
- AC4 for File and Image values: open, a person needed (the ReconQA gate asks for approval before a local file is sent to the app).
- Image sizes: valid whole numbers, zero and empty boxes not tried; effect of the sizes on a shown picture (needs an upload).
- AC3: whitespace only in Text area, Number, URL and Coordinates; only one coordinate filled.
- A date other than today's; «Save and add another»; «Cancel» on the field and entry forms; «Advanced search»; field «Edit»/«Delete» behaviour; tags.

## Test data
- Created: Database activity reconqa-f30b6de0 (with its fields and two student entries). Deleted: the activity, including its fields and remaining entry; one entry was deleted during AC5. Left: nothing.
