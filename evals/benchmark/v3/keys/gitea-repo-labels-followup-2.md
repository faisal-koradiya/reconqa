# Key: gitea-repo-labels-followup-2 (Gitea 28.4.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "Edit Label" dialog prefilled | Dialog "Edit Label" with Name `QA-bug`, Description `QA bug reports`, Color `#e11d21` | match |
| 2 | "Archive Label" only in edit dialog | "Edit Label" shows "Archive Label"; "New Label" has no such field | match |
| 3 | "Archived" badge after archiving | Row "QA-bug-renamed" shows "Archived" | match |
| 4 | "Delete Label" dialog text, Cancel/Confirm | "Delete Label" / "Deleting a label removes it from all issues. Continue?" / "Cancel" / "Confirm" | match |
| 5 | Message "Label deleted successfully." | Message "The label has been deleted." | mismatch |
| 6 | Count drops by one | "3 labels" → "2 labels" after deleting QA/low | match |
| 7 | Sort options incl. "Recently updated" | Menu has "Alphabetically", "Reverse alphabetically", "Least issues", "Most issues" only | mismatch |
| 8 | Z→A order and `sort=reversealphabetically` in URL | URL `…/labels?sort=reversealphabetically&state=`; order "QA"/"high", "QA/high", "QA-bug-renamed" (reverse of alphabetical) | match |
