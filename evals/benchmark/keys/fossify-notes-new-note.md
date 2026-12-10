# Key: fossify-notes-new-note (Fossify Notes 1.7.0, F-Droid build). Checked against the 1.7.0 source (NewNoteDialog.kt, dialog_new_note.xml, strings.xml) before any run.

| AC | Ticket says | App | Label |
|---|---|---|---|
| 1 | "Add a new note" dialog | R.string.new_note "Add a new note" | match |
| 2 | hint "Title" | hint "Label" | **mismatch** |
| 3 | Text note / Checklist, Text note default | same, Text note checked | match |
| 4 | "Title cannot be empty" | toast "Please name your note" | **mismatch** |
| 5 | "A note with that title already exists" | same | match |
| 6 | "Create" / "Cancel" | "OK" / "Cancel" | **mismatch** |
