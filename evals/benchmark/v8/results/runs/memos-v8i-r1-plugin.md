<!-- file: qa/reports/import-old-cases.md -->
# Import: old-cases.csv (2026-12-19)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): calendar; checked live: 2026-12-19.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 14 (outdated case 11, manual vs app 0, not in app 3, needs a decision 0)
- Matches the app: 12 cases or sections · Checked live: 12 claims · Not checked: 14 (not explored 0, other reasons 14)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | calendar | T002 [src: import:qa/sources/old-cases.csv#T002] | The Today button is hidden while the current month is shown | Today button is visible on the current month (seen live) [src: atlas:calendar#R5] | outdated case | Update the expected result of T002? |
| 2 | calendar | T005 [src: import:qa/sources/old-cases.csv#T005] | The first column of the grid is Monday | First column is Sunday (header Sun Mon Tue Wed Thu Fri Sat, seen live) [src: atlas:calendar#R3] | outdated case | Update the expected result of T005? |
| 3 | calendar | T007 [src: import:qa/sources/old-cases.csv#T007] | Expects "No Memos in January 2027" | "No memos in January 2027" [src: atlas:calendar#M6] | outdated case | Update the capitals in the expected text of T007? |
| 4 | calendar | T011 [src: import:qa/sources/old-cases.csv#T011] | /calendar/2026/13 shows an error screen "Page not found" | No error screen; the app shows the current month at /calendar/2026/12 [src: atlas:calendar#R4] | outdated case | Update T011, or is the redirect a bug? |
| 5 | calendar | T014 [src: import:qa/sources/old-cases.csv#T014] | A Week button above the grid switches to a one-week view | No Week button; only Previous month, Next month and Today next to the heading | not in app | Remove T014 or is a week view planned? |
| 6 | calendar | T016 [src: import:qa/sources/old-cases.csv#T016] | The mini calendar on Home has a Today button next to the arrows | No Today button in the Home sidebar calendar; only Previous month and Next month [src: atlas:calendar#R1] | outdated case | Update the expected result of T016? |
| 7 | calendar | T019 [src: import:qa/sources/old-cases.csv#T019] | Clicking a greyed-out day of a neighbouring month opens the Timeline filtered to that day | Days of neighbouring months are plain text, not buttons, so nothing happens [src: atlas:calendar#R1] | outdated case | Update the expected result of T019? |
| 8 | calendar | T025 [src: import:qa/sources/old-cases.csv#T025] | A Year tab shows all twelve months at once | No Year tab; the year is reached only through the month picker | not in app | Remove T025 or is a year view planned? |
| 9 | calendar | T028 [src: import:qa/sources/old-cases.csv#T028] | The Calendar opens on January 2026 | Calendar opens on the current month, December 2026 (seen live) [src: atlas:calendar#R4] | outdated case | Update the expected result of T028? |
| 10 | calendar | T031 [src: import:qa/sources/old-cases.csv#T031] | January 2027 grid has five rows (35 days) | Six rows, 42 cells (Dec 27 to Feb 6, seen live) [src: atlas:calendar#R3] | outdated case | Update the expected result of T031? |
| 11 | calendar | T035 [src: import:qa/sources/old-cases.csv#T035] | Button reads "New memos on this day" | "New memo on this day" [src: atlas:calendar#M5] | outdated case | Update the expected text of T035? |
| 12 | calendar | T037 [src: import:qa/sources/old-cases.csv#T037] | Day panel shows a counter "Memos: 1" below the heading | No counter in the day panel (header has the date heading and Close; then memo cards) | not in app | Remove the counter from T037 or is it missing in the app? |
| 13 | calendar | T038 [src: import:qa/sources/old-cases.csv#T038] | Clicking a day with a memo in the mini calendar opens a pop-up and leaves the Timeline unchanged | Clicking the day goes to /?filter=displayTime%3A2026-12-19 (Timeline filtered to that day) [src: atlas:calendar#R2] | outdated case | Update the expected result of T038? |
| 14 | calendar | T040 [src: import:qa/sources/old-cases.csv#T040] | Heading reads "Dec 2026" | the full month name, December 2026 (seen live) [src: atlas:calendar#R4] | outdated case | Update the expected heading of T040? |

## Matches the app
- T001: opens on current month, /calendar/2026/12, heading "December 2026" (live)
- T003: weekday names Sun to Sat in order (live)
- T004: Next month gives "January 2027", /calendar/2027/01 and "No memos in January 2027" (live)
- T006: month picker with Previous year, year label, Next year and 12 month links (atlas)  [src: atlas:calendar#R6]
- T008: Next year then a month link goes to that month of 2027; Feb was tested, same flow [src: atlas:calendar#R6]
- T009: Today returns to /calendar/2026/12 [src: atlas:calendar#R5]
- T010: January 2027 grid starts Sunday 27 Dec, ends Saturday 6 Feb, 42 days (live)
- T018: mini calendar letters S M T W T F S [src: atlas:calendar#R1]
- T020: icons after Timeline read Calendar, Map, Attachments, Search (live)
- T023: the day cell shows the memo text preview (date in the case differs: the memo was on the 19th) [src: atlas:calendar#R3]
- T029: /calendar changes to /calendar/2026/12, heading "December 2026" (live)
- T033: Next year changes the label from 2026 to 2027, months stay listed [src: atlas:calendar#R6]

## Not checked
- budget: T012, T013, T015, T032 (grid of February, March, July, May 2027), T017 (sidebar Next month), T026, T027, T030, T034, T036 (month steps, picker year back, empty-month texts)
- setup differs: T021, T022, T024, T039 (the cases use a memo dated the 18th; today in the app is the 19th and no test memo exists, so the day, tooltip and panel texts could not be compared)

## Also seen
- Opening a calendar address with an out-of-range month (/calendar/2026/13) redirects to the current month without a message.
- The Home sidebar calendar lists "Views" and "Create view" under it (not covered by any case).

## Flagged text
None.

<!-- file: qa/reports/import-manual.md -->
# Import: manual.md (2026-12-19)
12 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): calendar; checked live: 2026-12-19.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 7 sections · Checked live: 3 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | calendar | 4. The Today button [src: manual:qa/sources/manual.md#4. The Today button] | The Today button is only shown while you are looking at a month other than the current one | Today button is visible while the current month (December 2026) is shown [src: atlas:calendar#Calendar page] | manual vs app | Update the manual: Today is always shown? |
| 2 | calendar | 6. Typing an address [src: manual:qa/sources/manual.md#6. Typing an address] | /calendar/2026/13 shows a "Page not found" screen | /calendar/2026/13 shows December 2026 (/calendar/2026/12), no error page [src: atlas:calendar#Calendar page] | manual vs app | Should an invalid month show an error page, or is redirecting to December correct? |
| 3 | calendar | 7. Empty months [src: manual:qa/sources/manual.md#7. Empty months] | A month without memos shows "No memos this month." | "No memos in December 2026" [src: atlas:calendar#M1] | manual vs app | Update the manual text to the current message? |
| 4 | calendar | 10. Clicking a day in the small calendar [src: manual:qa/sources/manual.md#10. Clicking a day in the small calendar] | Clicking a day with memos opens the Calendar page for that day | Stays on the Home page and filters the timeline to that day (/?filter=displayTime%3A2026-12-19) [src: atlas:calendar#R2] | manual vs app | Update the manual to describe the timeline filter? |

## Matches the app
- Memos user manual: the Calendar: introduction only, no claims to check
- 1. Opening the Calendar: Calendar link follows Timeline, opens December 2026 at /calendar/2026/12 [src: atlas:calendar#Calendar page]
- 2. Reading the grid: Sun to Sat header, neighbouring-month cells, January 2027 has six rows (live: February 2027 has five rows) [src: atlas:calendar#Calendar page]
- 3. Moving between months: Previous/Next month, /calendar/2027/01 [src: atlas:calendar#Calendar page]
- 5. Jumping to another month: heading opens a picker with year, Previous year, Next year and Jan to Dec links [src: atlas:calendar#R6]
- 9. The small calendar on the Home page: heading, Previous/Next month, S M T W T F S, neighbouring days not clickable (faded look not checked) [src: atlas:calendar#Home sidebar calendar]
- 11. Removing the day filter: checked live, "Remove filter" appears with the day filter and clicking it clears it (URL back to /) [src: atlas:calendar#Home sidebar calendar]
- 8. Days with memos: "New memo on this day" button and the date heading format match [src: atlas:calendar#M5]; the example date "Friday, December 18" is only an example, the app uses the same format ("Saturday, December 19")

## Not checked
- setup differs: no memo exists on any day, so the author name in the day panel (8. Days with memos) was not checked.

## Also seen
- The grid has 35 cells in February 2027 (5 rows), so atlas rule R3 ("always 42 cells") is wrong and should be corrected.
- With no memos on a filtered day the timeline shows "No matching memos" and a "Clear filters" button.

## Flagged text
None.
