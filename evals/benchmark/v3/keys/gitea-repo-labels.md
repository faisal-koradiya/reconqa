# Key: gitea-repo-labels (Gitea 28.4.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Empty-state text, set dropdown, "Use Label Set" | New repo QA-labels-set shows "No labels exist yet. Create a label with 'New Label' or use a predefined label set:", a dropdown (Default) and "Use Label Set" | match |
| 2 | Sets "Default" and "Advanced" | Dropdown lists "Advanced(Kind/Bug, Kind/Feature, …)" and "Default(bug, duplicate, enhancement, help wanted, invalid, question, wontfix)" | match |
| 3 | Default set → 7 labels, "7 labels" | After "Use Label Set" the header reads "7 labels": bug, duplicate, enhancement, help wanted, invalid, question, wontfix | match |
| 4 | Dialog "New Label": Name*, Exclusive, Description, Color; Cancel/Save | Dialog "New Label" with "Name" (red *), "Exclusive", "Description", "Color", buttons "Cancel" and "Save" | match |
| 5 | Name max 30 characters | Name field takes 50 characters (typing 63 keeps 50) | mismatch |
| 6 | Random-colour button + 12 presets | Random-colour (refresh) button and 16 preset colours (two rows of 8); clicking one fills e.g. `#e11d21` | mismatch |
| 7 | Empty colour → "Color is required." | Save is blocked by the browser tooltip "Please fill out this field." on the Color field | mismatch |
| 8 | Description, "0 open issues/pull requests", Edit, Delete | Row "QA-bug" shows "QA bug reports", "0 open issues/pull requests", "Edit", "Delete" | match |
