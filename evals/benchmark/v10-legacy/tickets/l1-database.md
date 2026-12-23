# Database activity: fields and entries

As a teacher I build a small database with my class, so students can add entries and look them up.

## Acceptance criteria
1. A teacher adds a field from "Create a field". After saving, the page says "Field added" and the field is listed with its type.
2. An Image field has a width and a height in pixels, for single view and for list view. Only whole numbers are accepted: anything else is not saved, and the form says what to correct.
3. A field marked as required can't be left empty. The entry is not saved and the message "You must supply a value here." is shown.
4. Everything a user entered is shown as entered, in list view and in single view, for every field type.
5. Deleting an entry asks "Are you sure you want to delete this entry?" first, and then says "Entry deleted".
6. A search without a match says "No records found."

## Test setup
Practice site "Practice School". The first browser is signed in as **Tess Teacher**, the second as the student **Sam Student**. Both
belong to the courses "Gardening for beginners" and "Kitchen basics". Create your own activities in "Gardening for
beginners"; other students are Mia, Leo and Ana.
