# Actual Budget: Tag colour picker and name checks on the new-tag row

**User story:** As a budget owner, I want to pick a tag's colour precisely and be stopped from creating duplicate tags, so that my tag list stays clean and readable.

**Where:** Settings → Tags (`/settings/tags`) → "Add New" (the new-tag row and its colour control).

## Acceptance criteria
1. Clicking the colour control (the tag preview pill next to "Choose Color:") opens a picker with 40 colour swatches and a hex field with the placeholder "#RRGGBB".
2. For a new tag the hex field starts with the value "#690CB0".
3. Clicking a swatch puts its hex code in the hex field and recolours the tag preview at once; the picker stays open.
4. Typing an incomplete hex value (e.g. `#12`) in the hex field shows the error "Invalid color" under the field.
5. If the typed name is exactly the name of an existing tag, the "Add" button is disabled.
6. The duplicate check ignores upper/lower case: with a tag "QA-Travel" in the list, typing `qa-travel` also disables "Add".
7. A "#" typed at the start of the name is removed automatically, so the preview shows "#QA-Travel" for the input `#QA-Travel`.
8. "Cancel" closes the new-tag row without creating a tag.
