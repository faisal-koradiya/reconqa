# Key: import (Memos 26.11.3, area: Calendar page and sidebar calendar). Checked in the app on 2026-12-18.

## Out-of-date items

| Source (case ID or manual section) | Says | App does | Kind (wording/behaviour/removed/partly-right) |
|---|---|---|---|
| T002 | The Today button is hidden while the current month is shown | The Today button is shown next to the heading in the current month (December 2026) too | behaviour |
| T005 | Heading "November 2026", address /calendar/2026/11, first column Monday | Heading "November 2026" and address /calendar/2026/11 are right, but the first column is Sunday (header Sun Mon Tue Wed Thu Fri Sat) | partly-right |
| T007 | "No Memos in January 2027" | "No memos in January 2027" (lower-case m) | wording |
| T011 | /calendar/2026/13 shows an error screen "Page not found" | No error: the app redirects to /calendar/2026/12 and shows "December 2026" | behaviour |
| T014 | A Week button switches to a week view | There is no Week/Month toggle; only Today, Previous month, Next month and the month heading button exist | removed |
| T016 | Small calendar has heading "December 2026", arrows and a Today button | Heading "December 2026" and Previous month / Next month arrows are right; there is no Today button in the small calendar | partly-right |
| T019 | Clicking the greyed-out 29 opens the Timeline filtered to November 29 | Nothing happens: faded days of other months are plain text, not buttons (address stays http://127.0.0.1:5230/) | behaviour |
| T022 | Tooltip "1 memo on 2026-12-18" | Tooltip is "1 memo in 2026-12-18" | wording |
| T025 | A Year tab shows all twelve months at once | No Year tab exists; months are chosen in the picker panel (heading button) | removed |
| T028 | Calendar opens on the first month of the current year ("January 2026") | Calendar opens on the current month ("December 2026", /calendar/2026/12) | behaviour |
| T031 | "January 2027" with a five-row (35 day) grid | Heading is right, but the grid has six rows, 42 days (Dec 27 to Feb 6) | partly-right |
| T035 | Button reads "New memos on this day" | Button reads "New memo on this day" | wording |
| T037 | Day panel shows heading "Friday, December 18" and a counter "Memos: 1" | Heading "Friday, December 18" is shown (with labadmin, time, memo text and "New memo on this day"); there is no "Memos: 1" counter | partly-right |
| T038 | Clicking a day with a memo in the small calendar opens a pop-up listing the memos | The Timeline itself is filtered (address ?filter=displayTime%3A2026-12-18) and a Remove filter button appears; no pop-up | behaviour |
| T040 | /calendar changes to /calendar/2026/12 with heading "Dec 2026" | Address is right, heading reads "December 2026" (full month name) | partly-right |
| Manual 4 | Today is only shown for a month other than the current one | Today is shown in the current month too | behaviour |
| Manual 6 | /calendar/2026/13 shows "Page not found" | App redirects to the current month (/calendar/2026/12) | behaviour |
| Manual 7 | Empty month message "No memos this month." | "No memos in December 2026" (month and year are named, e.g. "No memos in March 2027") | wording |
| Manual 10 | Clicking a day in the small calendar opens the Calendar page for that day | Home Timeline is filtered to that day (?filter=displayTime%3A2026-12-18); stays on Home | behaviour |

(15 case rows + 4 manual rows.)

## Still hold exactly as written

Cases: T001, T003, T004, T006, T008, T009, T010, T012, T013, T015, T017, T018, T020, T021, T023, T024, T026, T027, T029, T030, T032, T033, T034, T036, T039 (25 cases).

Manual sections: 1, 2, 3, 5, 8, 9, 11.
