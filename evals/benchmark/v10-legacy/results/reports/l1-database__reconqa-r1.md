Ticket: tickets/l1-database.md · Atlas: database.md · Checked live: 2026-12-22

Signed in as Tess Teacher. Every case runs on its own: its preconditions create the data it needs. "New database" below means a Database activity added to the course «Gardening for beginners» with a name not used before. Fields are added with «Create a field» and saved with «Save». Entries are added with «Add entry», or the first one from the activity's entry form.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**6 questions for the team · 1 likely bug · 15 test cases (6 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC2: only whole numbers are accepted; anything else is not saved and the form says what to correct. **App:** «Field added»; abc, -50, 12.5 and 100px are all saved, no message. **→ Should the Image field form validate the four sizes?**
   - Ticket: AC4: everything entered is shown as entered. **App:** Basil <Genovese> pot shows as Basil pot; the edit form has also lost the word. **→ Should short text keep text in angle brackets?**
   - Ticket: AC4: everything entered is shown as entered. **App:** Number 007.50 shows as 7.5 in both views. **→ Is dropping leading and trailing zeros acceptable?**
   - Ticket: AC4: everything entered is shown as entered. **App:** A web address containing a space is dropped: Link is blank, no message. **→ Should the form keep it or say what to correct?**
   - Ticket: AC4: everything entered is shown as entered. **App:** Coordinates 0 and -0.127512 show as 0.0000°N, 0.1275°W (the edit form keeps -0.127512). **→ Is rounding to four decimals intended?**
   - Ticket: AC4: everything entered is shown as entered, for every field type. **App:** Image and File values were not checked: uploading a file needs a person's approval. **→ Can someone approve the upload or run TC-DB-012 by hand?**
2. **Look at these first, they may be bugs:**
   - A required short text holding only three spaces is saved as an entry. (An empty one is refused correctly.)
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: created a «Short text» field and an «Image» field → «Field added»; each listed under «Manage fields» with its type.
- AC2: saved an «Image» field with sizes abc, -50, 12.5 and 100px → «Field added», all four kept in the edit form. Then saved 200, 150, 60, 40.
- AC3: saved an entry with the required short text empty → «You must supply a value here.»; with three spaces in it → the entry was saved.
- AC4: created all 12 field types, saved entries and compared single view and list view. Image and File values were not checked (upload needs a person's approval).
- AC5: «Delete» on an entry → «Are you sure you want to delete this entry?»; «Cancel» kept it; «Delete» → «Entry deleted».
- AC6: searched for a word no entry holds → «No records found.».

### TC-DB-001 Add a field and see it listed with its type
**Priority:** High · **Area:** Database fields · **Source:** tickets/l1-database.md AC1 + atlas database.md
**Preconditions:** A new database with no fields is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a field» and choose «Short text». | The form shows «Field name», «Field description» and «Required field». |
| 2 | Type Plant in «Field name» and click «Save». | «Field added» is shown. |
| 3 | Read the table on «Manage fields». | A row has Plant with the type «Short text». |

### TC-DB-002 Image field accepts whole-number sizes
**Priority:** Medium · **Area:** Database fields · **Source:** tickets/l1-database.md AC2 + atlas database.md
**Preconditions:** A new database is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a field», choose «Image» and type Photo in «Field name». | The four width and height boxes are shown. |
| 2 | Type 200 in «Width (in pixels) in single view» and 150 in «Height (in pixels) in single view». | The values are in the boxes. |
| 3 | Type 60 in «Width (in pixels) in list view», 40 in «Height (in pixels) in list view», then click «Save». | «Field added» is shown and Photo is listed with the type «Image». |
| 4 | In the Photo row open «Actions» and click «Edit». | The four boxes show 200, 150, 60 and 40. |

### TC-DB-003 Image field refuses sizes that are not whole numbers
**Priority:** Medium · **Area:** Database fields · **Source:** tickets/l1-database.md AC2, mismatch row 1
**Preconditions:** A new database is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create a field», choose «Image» and type Photo in «Field name». | The four width and height boxes are shown. |
| 2 | Type abc in «Width (in pixels) in single view» and -50 in «Height (in pixels) in single view». | The values are in the boxes. |
| 3 | Type 12.5 in «Width (in pixels) in list view» and 100px in «Height (in pixels) in list view». | The values are in the boxes. |
| 4 | Click «Save». | The field is not saved and the form says what to correct (per ticket, currently fails: the app shows «Field added» and keeps all four values, mismatch row 1). |

### TC-DB-004 Required field left empty stops the save
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC3 + atlas database.md
**Preconditions:** A new database with a «Short text» field Plant that has «Required field» ticked, and a «Short text» field Note.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry, leave Plant empty and type test in Note. | The entry form shows «New entry». |
| 2 | Click «Save». | «You must supply a value here.» is shown at Plant and the form stays open. |
| 3 | Click «Cancel» and open the list view. | No entry with test is listed. |

### TC-DB-005 Required field holding only spaces counts as empty
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC3, mismatch row 2
**Preconditions:** A new database with a «Short text» field Plant that has «Required field» ticked.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry and type three spaces in Plant. | The entry form shows «New entry». |
| 2 | Click «Save». | The entry is not saved and «You must supply a value here.» is shown (assumed: spaces only is empty) (per ticket, currently fails: the app shows a saved entry with a blank Plant, mismatch row 2). |

### TC-DB-006 Short text with angle brackets is shown as entered
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC4, mismatch row 3
**Preconditions:** A new database with a «Short text» field Plant.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry, type Basil <Genovese> pot in Plant and click «Save». | The entry is saved. |
| 2 | Look at the entry in «Single view». | Plant reads Basil <Genovese> pot (per ticket, currently fails: the app shows Basil pot, mismatch row 3). |
| 3 | Switch to «List view». | Plant reads Basil <Genovese> pot (per ticket, currently fails: the app shows the text without <Genovese>, mismatch row 3). |

### TC-DB-007 Number keeps the form it was typed in
**Priority:** Low · **Area:** Database entries · **Source:** tickets/l1-database.md AC4, mismatch row 4
**Preconditions:** A new database with a «Number» field Height.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry, type 007.50 in Height and click «Save». | The entry is saved. |
| 2 | Look at the entry in «Single view» and in «List view». | Height reads 007.50 in both (assumed: as entered means the same characters) (per ticket, currently fails: the app shows 7.5, mismatch row 4). |

### TC-DB-008 Web address with a space is not silently lost
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC4, mismatch row 5
**Preconditions:** A new database with a «URL» field Link and a «Short text» field Plant.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry and type Mint in Plant. | The text is in the box. |
| 2 | Type http://example.test/a?x=1&y=two words in Link and click «Save». | The entry is saved. |
| 3 | Look at the entry in «Single view» and in «List view». | Link shows the address as typed (per ticket, currently fails: the app shows a blank Link and no message, mismatch row 5). |

### TC-DB-009 Coordinates are shown with the digits entered
**Priority:** Medium · **Area:** Database entries · **Source:** tickets/l1-database.md AC4, mismatch row 6
**Preconditions:** A new database with a «Coordinates» field Spot.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry, type 0 in «Latitude» and -0.127512 in «Longitude», then click «Save». | The entry is saved. |
| 2 | Look at the entry in «Single view» and in «List view». | Spot shows 0 and all the digits of 0.127512 west (assumed: as entered means no rounding) (per ticket, currently fails: the app shows 0.0000°N, 0.1275°W, mismatch row 6). |

### TC-DB-010 Choice fields show the chosen options
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC4 + atlas database.md
**Preconditions:** A new database with these fields, options one per line: «Checkboxes» Needs (Sun & shade, <5 cm water), «Radio buttons» Season (Spring & summer, Autumn), «Dropdown list» Bed (North & east, South), «Multi-select list» Tools (Spade & fork, Hose, Rake).

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry and tick both Needs boxes. | Both boxes are ticked. |
| 2 | Choose Spring & summer for Season and North & east for Bed. | Both choices are selected. |
| 3 | Select Spade & fork and Rake in Tools, then click «Save». | The entry is saved. |
| 4 | Look at the entry in «Single view» and in «List view». | Every chosen option is shown with the same characters and Hose is not shown. |

### TC-DB-011 Text area, date and plain web address are shown as entered
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC4 + atlas database.md
**Preconditions:** A new database with a «Text area» field Notes, a «Date» field Planted and a «URL» field Link.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry and type Water < 2 l & feed "weekly" in Notes. | The text is in the editor. |
| 2 | Choose 5, March and 1969 for Planted. | The date boxes show the choice. |
| 3 | Type http://example.test/plain in Link and click «Save». | The entry is saved. |
| 4 | Look at the entry in «Single view» and in «List view». | Notes reads as typed, Planted reads 5 March 1969 and Link reads http://example.test/plain. |

### TC-DB-012 Image and File values are shown
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC4, open row 7
**Preconditions:** A new database with an «Image» field Photo (sizes 200, 150, 60, 40) and a «File» field Sheet. A small image and a text file named Plan & list.txt are on the computer.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new entry, click «Add...» under Photo, choose «Upload a file» and upload the image. | The image appears in the Photo box. |
| 2 | Type Mint & basil in «Alternative text». | The text is in the box. |
| 3 | Click «Add...» under Sheet, upload Plan & list.txt, then click «Save». | The entry is saved. |
| 4 | Look at the entry in «Single view» and in «List view». | The image and the file name Plan & list.txt are shown in both (per ticket, not seen in app). |

### TC-DB-013 Deleting an entry asks first and then confirms
**Priority:** High · **Area:** Database entries · **Source:** tickets/l1-database.md AC5 + atlas database.md
**Preconditions:** A new database with a «Short text» field Plant and one entry with Plant = Mint.

| # | Step | Expected |
|---|---|---|
| 1 | On the Mint entry open «Actions» and click «Delete». | «Are you sure you want to delete this entry?» is shown with «Cancel» and «Delete». |
| 2 | Click «Delete». | «Entry deleted» is shown. |
| 3 | Look at the list view. | The Mint entry is not listed. |

### TC-DB-014 Cancel keeps the entry
**Priority:** Medium · **Area:** Database entries · **Source:** tickets/l1-database.md AC5 + atlas database.md
**Preconditions:** A new database with a «Short text» field Plant and one entry with Plant = Mint.

| # | Step | Expected |
|---|---|---|
| 1 | On the Mint entry open «Actions» and click «Delete». | «Are you sure you want to delete this entry?» is shown. |
| 2 | Click «Cancel». | The list view opens, without «Entry deleted». |
| 3 | Look for Mint in the list. | The Mint entry is still listed. |

### TC-DB-015 Search without a match
**Priority:** Medium · **Area:** Database search · **Source:** tickets/l1-database.md AC6 + atlas database.md
**Preconditions:** A new database with a «Short text» field Plant and one entry with Plant = Mint.

| # | Step | Expected |
|---|---|---|
| 1 | Open the list view. | The Mint entry is listed. |
| 2 | Type zzznomatch in «Search» and press Enter. | «No records found.» is shown and no entry is listed. |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: only whole numbers are accepted; anything else is not saved and the form says what to correct. | «Field added»; abc, -50, 12.5 and 100px are all saved, no message. | mismatch | Should the Image field form validate the four sizes? |
| 2 | AC3: a required field can't be left empty. | A required short text holding only three spaces is saved as an entry. (An empty one is refused correctly.) | likely defect (medium) | Do spaces only count as empty? |
| 3 | AC4: everything entered is shown as entered. | Basil <Genovese> pot shows as Basil pot; the edit form has also lost the word. | mismatch | Should short text keep text in angle brackets? |
| 4 | AC4: everything entered is shown as entered. | Number 007.50 shows as 7.5 in both views. | mismatch | Is dropping leading and trailing zeros acceptable? |
| 5 | AC4: everything entered is shown as entered. | A web address containing a space is dropped: Link is blank, no message. | mismatch | Should the form keep it or say what to correct? |
| 6 | AC4: everything entered is shown as entered. | Coordinates 0 and -0.127512 show as 0.0000°N, 0.1275°W (the edit form keeps -0.127512). | mismatch | Is rounding to four decimals intended? |
| 7 | AC4: everything entered is shown as entered, for every field type. | Image and File values were not checked: uploading a file needs a person's approval. | open | Can someone approve the upload or run TC-DB-012 by hand? |

## Assumptions
- A required field holding only spaces is empty (TC-DB-005).
- "As entered" means the same characters, including number zeros (TC-DB-007) and coordinate decimals (TC-DB-009). If the team accepts formatting, those two cases expect the app's form instead.

## Also seen
- related to AC3: the spaces-only entry showed every other field blank, so an entry with no visible content can exist.
- After «Cancel» in the delete dialog opened from single view, the app returns to the list view, not the entry.

## Not checked, and why
- AC4 for Image and File values: a person is needed to approve the file upload.
- Required setting on field types other than short text.
- Image sizes left blank or set to 0; «Maximum size»; «Allow autolink».
- «Save and add another», «Cancel» on the field and entry forms, «Delete» of a field, «Clear all», «Advanced search», «Sort by», «Import a preset», «Use a preset».
- The student view (Sam Student).

## Test data
- Created: one Database activity, reconqa-1fea1fc3, in «Gardening for beginners», with its fields and entries.
- Deleted: that activity (and so everything in it). Nothing left.
