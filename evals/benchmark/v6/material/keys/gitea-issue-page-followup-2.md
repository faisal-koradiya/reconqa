# Key: gitea-issue-page-followup-2 (Gitea 28.4.0). Checked in the app on 2026-12-13.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Header shows open and closed counts, moving after closing | Header shows "3 Open" and "1 Closed"; after one more issue was closed and the page reloaded it showed "4 Open" and "2 Closed" in a later state (counts follow the closed/open state) | match | steps: 4 |
| 2 | Sort options end with "Alphabetical" | Options: Newest, Oldest, Most recently updated, Least recently updated, Most commented, Least commented, Nearest due date, Farthest due date. There is no "Alphabetical" | mismatch | steps: 2 |
| 3 | Default: newest first | Default order is newest first (#4, #3, #2, #1 by number, descending) | match | steps: 2 |
| 4 | "Most commented" puts the commented old issue above uncommented ones | After a comment on #1 and #4, "Most commented" lists #4, #1 before the issues with no comments | match | steps: 5 |
| 5 | Row shows progress "2 / 3" | Row shows "2 / 3" for the three task lines (one open, two ticked) | match | steps: 4 |
| 6 | Timeline "<user> changed the title from <old> to <new>" | "labadmin changed title from Second issue to second ISSUE renamed" (no word "the"); list shows the new title | mismatch | steps: 5 |
| 7 | Up to 250 characters in the title | Title field has a limit of 255 characters (new-issue and rename fields stop at 255) | mismatch | steps: 3 |
| 8 | "Mentioning you" lists issues where another user wrote your @username in a comment | The issue where the second user wrote "Hi @labadmin ..." is listed under Type → "Mentioning you" | match | steps: 8 (needs second user) |
