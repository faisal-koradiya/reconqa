# Shiori: Edit a saved bookmark

**User story:** As a Shiori user, I want to correct a bookmark's URL, title, excerpt, tags and visibility after saving it, so that my bookmark list stays accurate and searchable.

**Where:** Log in → home (bookmark grid) → hover a bookmark card you created (add a `QA-` bookmark first with "Add new bookmark") → pencil icon "Edit bookmark".

## Acceptance criteria
1. Hovering a card shows the buttons "Edit bookmark", "Delete bookmark" and "Update archive"; "Edit bookmark" opens a dialog titled "Edit Bookmark" with the text "Edit the bookmark's data", the fields Url, Title, Excerpt and Tags, the checkbox "Make bookmark publicly available" and the buttons "Cancel" and "OK".
2. Like the new-bookmark dialog, the edit dialog also offers the checkboxes "Create archive" and "Create Ebook".
3. All fields are filled with the bookmark's current data; several tags are shown comma-separated (e.g. `qa-one, qa-two`).
4. Clicking "OK" with an empty Title shows the message "Title must not be empty".
5. Clicking "OK" with an empty Url shows the message "URL must not be empty".
6. After "OK" with valid data the dialog closes and the card shows the new title and tags straight away.
7. A bookmark marked "Make bookmark publicly available" shows an eye icon next to its title on the card.
8. "Cancel" closes the dialog and keeps the bookmark unchanged.
