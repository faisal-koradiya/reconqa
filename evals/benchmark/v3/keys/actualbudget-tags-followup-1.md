# Key: actualbudget-tags-followup-1 (Actual Budget 26.11.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Picker with 40 swatches and hex field "#RRGGBB" | Picker dialog shows 40 swatches (8 groups of 5) and a text field with placeholder "#RRGGBB" | match |
| 2 | Hex starts at "#690CB0" | Hex field of a new tag shows "#690CB0" | match |
| 3 | Swatch fills hex and recolours preview; picker stays open | Clicking a blue swatch set the field to "#1976D2", the preview pill turned blue and the picker stayed open | match |
| 4 | `#12` shows "Invalid color" | `#12` stays in the field with no message; the preview keeps its previous colour | mismatch |
| 5 | Exact existing name disables Add | With "QA-Travel" existing, typing `QA-Travel` leaves "Add" disabled | match |
| 6 | Case-insensitive duplicate check | Typing `qa-travel` leaves "Add" enabled | mismatch |
| 7 | Leading "#" removed; preview "#QA-Travel" | The "#" is kept: the input shows `#QA-Travel` and the preview shows "##QA-Travel" | mismatch |
| 8 | Cancel closes the row, nothing saved | "Cancel" removes the new-tag row; no tag is added | match |
