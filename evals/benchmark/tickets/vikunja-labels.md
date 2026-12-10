# Vikunja: Create and manage labels

**User story**
As a Vikunja user, I want to create, edit and delete my own labels so that I can tag tasks across projects and find them later.

**Where:** left menu → Labels → "New label"

## Acceptance criteria
1. Clicking "New label" opens a "Create a label" dialog with a "Title" field (placeholder "The label title goes here…") and a "Color" picker with a "Reset Color" button.
2. The "Create" button stays disabled until something is typed in Title.
3. The Color picker is pre-filled with the same default blue (#1973ff) every time the dialog opens.
4. The "Create a label" dialog also has a "Description" field, so a description can be entered before the label is created.
5. A label title can be up to 100 characters. Saving a longer title shows the error "Label title must be 100 characters or fewer."
6. After a successful create, a "Success" notice says "The label was successfully created." and the user is taken back to the "Manage labels" list, where the new label appears.
7. Each label in the list has an "Edit Label" button that opens an "Edit Label" panel with Title, Description, Color, a "Save" button and a "Delete this label" button.
8. "Delete this label" asks "Are you sure you want to delete this label?" with the note "This will remove it from all tasks and cannot be restored." Confirming with "Do it!" removes the label and shows "The label was successfully deleted."
