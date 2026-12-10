# Key: actualbudget-tags-followup-2 (Actual Budget 26.11.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Checkbox shows "1 Tags" | After ticking "#QA-Color" a button "1 Tags" appears | match |
| 2 | Rename, Delete, Hide, Unhide, Merge | Menu lists "Rename" (R), "Delete" (D), "Hide" (H), "Unhide" (U); no Merge | mismatch |
| 3 | Rename inline, Enter saves | Field opened with `QA-Color`; typed `QA-Colour` + Enter → list shows "#QA-Colour" | match |
| 4 | Description edited in place, Enter saves | Clicking "No description" opened an input; `QA colour test` + Enter → shows "QA colour test" | match |
| 5 | Hide removes; "Show hidden tags" shows it faded | After Hide "#QA-Colour" left the list; after "Show hidden tags" it is back, greyed out (also its "View Transactions") | match |
| 6 | Menu then reads "Don't show hidden tags" | "⋮" menu shows "Don't show hidden tags" and "Discover new tags" | match |
| 7 | Delete asks for confirmation | Delete removed the selected tag ("#QA-Travel") at once, no confirmation dialog | mismatch |
| 8 | "Discover new tags" in "⋮" menu | Menu shows "Discover new tags" | match |
