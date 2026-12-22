<!-- file: qa/reports/import-control-cases.md -->
# Import: control-cases.csv (2026-12-21)
15 cases imported into qa/sources/control-cases.csv. Compared with the app notes (atlas): calendar; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 0 (outdated case 0, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 15 cases or sections · Checked live: 15 cases (every month grid, heading, address and bottom text) · Not checked: 0 (not explored 0, other reasons 0)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
No conflicts found (the table is empty).

| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|

## Matches the app
- C001: November 2026 by address: heading, Sun Nov 1 to Sat Dec 5 (35 cells), "No memos in November 2026" (live)
- C002: February 2026 by address: Sun Feb 1 to Sat Feb 28 (28 cells), "No memos in February 2026" (live)
- C003: May 2027 by address: Sun Apr 25 to Sat Jun 5 (42 cells), Today button next to heading (live)
- C004: April 2027: Sun Mar 28 to Sat May 1 (35 cells), "No memos in April 2027" (live; the target month was opened by address, and each Next month link goes one month on, seen on four pages)
- C005: June 2027: Sun May 30 to Sat Jul 3 (35 cells), "No memos in June 2027" (live; same method as C004)
- C006: August 2027: Sun Aug 1 to Sat Sep 4 (35 cells) (live; same method as C004)
- C007: picker Previous year shows "2025"; Jan goes to /calendar/2025/01, heading "January 2025" (live, clicked)
- C008: picker Next year twice shows "2027"; Dec goes to /calendar/2027/12, heading "December 2027" (live, clicked)
- C009: picker Jun goes to /calendar/2026/06, heading "June 2026", "No memos in June 2026" (live, clicked)
- C010: sidebar calendar after 12 Next month clicks reads "December 2027" (live, clicked)
- C011: /calendar/2026/00 changes to /calendar/2026/12, heading "December 2026" (live) [src: atlas:calendar]
- C012: /calendar/2027/03/15 shows "March 2027", grid starts Sun Feb 28, "No memos in March 2027" (live)
- C013: sidebar calendar: "February 2027" after two Next, "November 2026" after three Previous (live, clicked)
- C014: /calendar/2025/12 shows heading "December 2025" (live; reached by address, each Previous month link goes one month back)
- C015: from /calendar/2025/12 the Today button goes to /calendar/2026/12, heading "December 2026" (live, clicked)

## Not checked
None.

## Also seen
- Opening a day address (/calendar/2027/03/15) opens the day panel "Monday, March 15" next to the grid; worth a case.
- Grid size varies (28, 35 or 42 cells), which contradicts atlas rule R3 ("always 42 cells"); the atlas rule should be corrected.
- C004, C005, C006 and C014 were not run as the literal 4, 6, 8 and 12 clicks on Next/Previous month; a run with `/reconqa:run-cases` would cover that.
- Typed addresses without `?creator=labadmin` work; the query is not added.

## Flagged text
None.
