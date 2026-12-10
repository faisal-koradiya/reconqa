# Key: vikunja-labels (Vikunja v2.8.0). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "Create a label" dialog: Title (placeholder "The label title goes here…"), Color picker, "Reset Color" | Dialog titled "Create a label" with Title (that placeholder), Color picker and "Reset Color" button | match |
| 2 | Create disabled until Title has text | "Create" is disabled while Title is empty and enabled after typing | match |
| 3 | Color always defaults to #1973ff | A different random color each time the dialog opens (seen #009e73, #56b4e9, #0072b2, #7f23ff) | mismatch |
| 4 | Create dialog has a Description field | Create dialog has only Title and Color. Description exists only in the Edit Label panel | mismatch |
| 5 | Max 100 characters; error "Label title must be 100 characters or fewer." | A 250-character title is saved. 251 characters shows an "Error" notice with the text "validation failed" | mismatch |
| 6 | "The label was successfully created." and back on the list with the new label | "Success" notice "The label was successfully created."; URL goes to /labels and "QA-urgent" is listed | match |
| 7 | "Edit Label" opens panel with Title, Description, Color, Save, "Delete this label" | "Edit Label" button opens "Edit Label" panel with Title, Description (rich text), Color, "Save" and "Delete this label" | match |
| 8 | Confirm text, "Do it!", then "The label was successfully deleted." | Dialog "Delete this label": "Are you sure you want to delete this label?" / "This will remove it from all tasks and cannot be restored." with "Cancel" and "Do it!"; after confirming, the label is gone and "The label was successfully deleted." appears | match |
