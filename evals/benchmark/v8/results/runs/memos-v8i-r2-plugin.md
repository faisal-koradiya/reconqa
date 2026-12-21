<!-- file: qa/reports/import-old-cases.md -->
# Import: old-cases.csv (2026-12-21)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): calendar; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 14 (outdated case 10, manual vs app 0, not in app 4, needs a decision 0)
- Matches the app: 17 cases · Checked live: about 30 claims · Not checked: 9 (not explored 0, other reasons 9)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | calendar | T002 [src: import:qa/sources/old-cases.csv#T002] | the Today button is hidden on the current month | the Today button is shown on the current month (December 2026) [src: atlas:calendar#R12] | outdated case | Update T002: Today is visible on the current month? |
| 2 | calendar | T005 [src: import:qa/sources/old-cases.csv#T005] | the first column of the grid is Monday | the first column is Sunday (Sun to Sat) [src: atlas:calendar#R1] | outdated case | Change the expected first column to Sunday? |
| 3 | calendar | T007 [src: import:qa/sources/old-cases.csv#T007] | Expects "No Memos in January 2027" | "No memos in January 2027" [src: atlas:calendar#M8] | outdated case | Update the capitals in T007? |
| 4 | calendar | T011 [src: import:qa/sources/old-cases.csv#T011] | `/calendar/2026/13` shows an error screen with "Page not found" | the app shows December 2026 at `/calendar/2026/12`; no error [src: atlas:calendar#R11] | outdated case | Is the redirect intended, or should the app show an error page? |
| 5 | calendar | T014 [src: import:qa/sources/old-cases.csv#T014] | a Week button next to Month above the grid | no Week button; the header has the month button, Previous month, Next month, Today [src: atlas:calendar#R12] | not in app | Remove T014 or is a week view planned? |
| 6 | calendar | T016 [src: import:qa/sources/old-cases.csv#T016] | a Today button next to the arrows in the sidebar calendar | only "Previous month" and "Next month" [src: atlas:calendar#R12] | not in app | Update T016 (no Today in the sidebar calendar)? |
| 7 | calendar | T019 [src: import:qa/sources/old-cases.csv#T019] | clicking the greyed-out 29 filters the Timeline to November 29 | neighbouring-month days are plain numbers, not clickable [src: atlas:calendar#R3] | outdated case | Update or remove T019? |
| 8 | calendar | T025 [src: import:qa/sources/old-cases.csv#T025] | a Year tab shows all twelve months | no Year tab [src: atlas:calendar#R12] | not in app | Remove T025 or is a year view planned? |
| 9 | calendar | T028 [src: import:qa/sources/old-cases.csv#T028] | opens on "January 2026" (first month of the year) | opens on the current month, "December 2026" [src: atlas:calendar#R11] | outdated case | Update T028 to the current month? |
| 10 | calendar | T031 [src: import:qa/sources/old-cases.csv#T031] | January 2027 grid has five rows (35 days) | six rows, 42 days, Dec 27 to Feb 6 [src: atlas:calendar#R10] | outdated case | Update T031 to six rows? |
| 11 | calendar | T035 [src: import:qa/sources/old-cases.csv#T035] | Expects "New memos on this day" | "New memo on this day" [src: atlas:calendar#M9] | outdated case | Update the button text in T035? |
| 12 | calendar | T037 [src: import:qa/sources/old-cases.csv#T037] | a counter "Memos: 1" under the day heading | no counter; the panel shows the author, the memo and the button [src: atlas:calendar#R13] | not in app | Remove the counter from T037? |
| 13 | calendar | T038 [src: import:qa/sources/old-cases.csv#T038] | a pop-up lists the day's memos and the Timeline does not change | the Timeline is filtered to that day (`?filter=displayTime:<date>`) [src: atlas:calendar#R5] | outdated case | Update T038 to the Timeline filter? |
| 14 | calendar | T040 [src: import:qa/sources/old-cases.csv#T040] | Expects the heading "Dec 2026" | "December 2026" [src: atlas:calendar#R11] | outdated case | Update the heading text in T040? |

## Matches the app
- T001: `/calendar/2026/12`, heading December 2026, icon after Timeline and before Map (live)
- T003: weekday header Sun to Sat [src: atlas:calendar#R1]
- T004: heading January 2027, `/calendar/2027/01`, "No memos in January 2027" (live)
- T006: picker with Previous year, year, Next year and 12 month links [src: atlas:calendar#R8]
- T008: Next year, then March 2027 goes to `/calendar/2027/03` [src: atlas:calendar#R8]
- T009: Today returns to the current month [src: atlas:calendar#R7]
- T010: January 2027 grid Dec 27 to Feb 6, 42 days [src: atlas:calendar#R10]
- T012: February 2027 grid Jan 31 to Mar 6, 35 days [src: atlas:calendar#R10]
- T018: sidebar letters S M T W T F S [src: atlas:calendar#R1]
- T020: sidebar order Timeline, Calendar, Map, Attachments, Search (live)
- T021: sidebar day click goes to `/?filter=displayTime%3A<date>`, memo listed, "Remove filter" visible (live, with today's date 21 instead of 18)
- T023: the day cell shows the memo text [src: atlas:calendar#R4]
- T024: day panel `/calendar/2026/12/<dd>`, heading "Monday, December 21" style, author labadmin, memo text (live, today's date)
- T029: `/calendar` goes to `/calendar/2026/12`, heading December 2026 (live)
- T033: Next year changes 2026 to 2027, month links stay [src: atlas:calendar#R8]
- T036: Previous/Next month links lead to adjacent months (live: hrefs of December and January pages)
- T039: "Remove filter" goes back to `/` (live)

## Not checked
- budget (calendar month grids not opened): T013, T015, T032
- budget (sidebar and picker clicks not tried): T017, T026, T027, T030, T034
- budget (tooltip hover not tried; atlas has only the accessible name "1 memo in <date>"): T022

## Also seen
- `/calendar/2026/13` redirects to the current month instead of an error page (see conflict 4).
- Today is 2026-12-21; several old cases use the 18th as "today". Their texts use the date as an example only.
- After the test memo was deleted, the console reported 1 error (text not read).

## Flagged text
None.

<!-- file: qa/reports/import-manual.md -->
# Import: manual.md (2026-12-21)
12 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): calendar; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 8 sections · Checked live: 1 claim · Not checked: 0
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | calendar | 4. The Today button [src: manual:qa/sources/manual.md#4. The Today button] | Today button is only shown while looking at a month other than the current one | Today is also shown on the current month (as pressed) [src: atlas:calendar#R12] | manual vs app | Fix the manual, or should the app hide Today on the current month? |
| 2 | calendar | 6. Typing an address [src: manual:qa/sources/manual.md#6. Typing an address] | /calendar/2026/13 shows a "Page not found" screen | /calendar/2026/13 shows December 2026, no error page [src: atlas:calendar#R11] | manual vs app | Fix the manual, or should the app reject invalid months? |
| 3 | calendar | 7. Empty months [src: manual:qa/sources/manual.md#7. Empty months] | Message "No memos this month." | "No memos in January 2027" [src: atlas:calendar#M8] | manual vs app | Update the manual wording to "No memos in <month year>". |
| 4 | calendar | 10. Clicking a day in the small calendar [src: manual:qa/sources/manual.md#10. Clicking a day in the small calendar] | Clicking a day with memos opens the Calendar page for that day | Goes to Home, Timeline filtered to that day (`/?filter=displayTime:<date>`) [src: atlas:calendar#R5] | manual vs app | Fix the manual: the click filters the Timeline. |

## Matches the app
- Memos user manual: the Calendar: introduction only, no checkable claim
- 1. Opening the Calendar: Calendar link right after Timeline (live, [src: atlas:calendar#R15]); opens on "December 2026" [src: atlas:calendar#R11]; address is /calendar/2026/12 followed by ?creator=labadmin
- 2. Reading the grid: [src: atlas:calendar#R1], [src: atlas:calendar#R2], [src: atlas:calendar#R10] (January 2027 has 6 rows)
- 3. Moving between months: [src: atlas:calendar#R7]; Previous month / Next month go to /calendar/2027/01 style routes
- 5. Jumping to another month: month picker with year, Previous year, Next year, Jan to Dec links [src: atlas:calendar#R8]
- 8. Days with memos: cell shows memo text; panel shows date, author and "New memo on this day" [src: atlas:calendar#M9], [src: atlas:calendar#R13]. The example date "Friday, December 18" is only an example; the format matches "Friday, March 5".
- 9. The small calendar on the Home page: [src: atlas:calendar#R3], [src: atlas:calendar#R1]; "faded" styling not checked
- 11. Removing the day filter: Remove filter button, returns to `/` [src: atlas:calendar#R14]

## Not checked
None.

## Also seen
- /calendar/2026/13 falls back to the current month instead of an error; check other invalid values (e.g. /calendar/1900/01).
- Calendar page Today button is shown on the current month and has no Week or Year buttons [src: atlas:calendar#R12].

## Flagged text
None.
