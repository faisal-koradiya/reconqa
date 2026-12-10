# Key: actualbudget-tags (Actual Budget 26.11.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Intro text, "Add New", filter "Filter tags…", columns Tag/Description | Shows "User defined tags with color and description.", "Add New", input placeholder "Filter tags…", headers "Tag" and "Description" | match |
| 2 | "#" pill per tag + "View Transactions" | Rows show e.g. "#clothing" as a coloured pill and a "View Transactions" button | match |
| 3 | New row: "New tag", "Tag description", "Choose Color:", Cancel, Add | New row shows input placeholder "New tag", "Tag description", "Choose Color:", buttons "Cancel" and "Add" | match |
| 4 | Add disabled while name empty | "Add" is disabled on the empty row and becomes enabled after typing a name | match |
| 5 | Spaces turned into hyphens (`qa tag` → `qa-tag`) | Spaces are dropped: typing `qa tag` gives `qatag` | mismatch |
| 6 | Tag listed alphabetically; new-tag row closes | "#QA-Travel" is listed between "#online-shopping" and "#reimbursable" (alphabetical, case ignored), but the new-tag row stays open and is emptied ("New tag" / "Tag description") for another tag | mismatch |
| 7 | "No description" when description empty | "#QA-Color" saved without description shows "No description" | match |
| 8 | Filter case-insensitive, matches names and descriptions | Typing `qa` shows "#QA-Color" and "#QA-Travel" (case ignored), but typing `trips` (only in the description "QA trips") shows no rows | mismatch |
