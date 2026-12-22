<!-- file: conflicts.md -->
# Conflicts: old test cases and manual vs. the real app

App checked: http://127.0.0.1:5230 (signed in as labadmin), on 2026-12-19. All text below in quotes was copied from the screen.

General notes
- Today is Saturday, December 19, not the 18th. Cases that use "18" (T021–T024, T035, T037–T039) were run with today's date, 19, instead. "18" has no memo, so I used 19 to get the same behaviour.
- Opened from the sidebar, the Calendar address gets a suffix: `/calendar/2026/12?creator=labadmin`. Addresses typed directly have no suffix. Cases that say "the address ends with /calendar/..." are only true when the suffix is ignored. I treated this as not a conflict.
- Test data: I created one memo, "qa-Calendar test A", used in place of "Calendar test A". Its content was deleted at the end and the Timeline shows "No memos yet" again.

## 1. Conflicts

### Old test cases
| ID | Old document says | App shows |
|---|---|---|
| T002 | "While the current month is shown, the Today button is hidden" | On December 2026, the buttons next to the heading are Previous month, Next month and "Today". Today is visible. |
| T005 | "the first column of the grid is Monday" (November 2026) | The weekday header reads Sun, Mon, Tue, Wed, Thu, Fri, Sat. November 2026 starts with "Sunday, November 1". The heading ("November 2026") and address (/calendar/2026/11) are right. |
| T007 | "No Memos in January 2027" | "No memos in January 2027" (lowercase m) |
| T011 | /calendar/2026/13 shows an error screen with "Page not found" | No error. The app redirects to http://127.0.0.1:5230/calendar/2026/12 and shows December 2026. |
| T014 | A "Week" button next to a "Month" button | There is no Week or Month button. The only controls near the heading are the month button, Previous month, Next month and Today. |
| T016 | The sidebar mini calendar has "a Today button next to the arrows" | The heading "December 2026" has only the Previous month and Next month buttons. There is no Today button. |
| T019 | Click the greyed-out "29" in the first row, and the Timeline opens filtered to November 29 | The greyed days "29" and "30" are plain non-interactive elements, not buttons. Clicking them does nothing and the address stays http://127.0.0.1:5230/. |
| T022 | Tooltip "1 memo on 2026-12-18" | Tooltip "1 memo in 2026-12-19" (the word is "in", not "on"; the date is today's) |
| T025 | A "Year" tab shows all twelve months as small grids | No Year tab or any tab exists on the Calendar page. |
| T028 | The Calendar opens on "January 2026" (the first month of the year) | Opens on the current month, "December 2026" (/calendar/2026/12). |
| T031 | January 2027 "has five rows (35 days)" | January 2027 has 42 cells (six rows). It runs from "Sunday, December 27" to "Saturday, February 6". |
| T035 | Day-panel button reads "New memos on this day" | The button reads "New memo on this day" |
| T037 | A counter "Memos: 1" below the heading | The panel shows "Saturday, December 19", "labadmin · 6:31 AM", the memo text and the "New memo on this day" button. There is no "Memos: 1" counter. |
| T038 | A pop-up window lists the memos and the Timeline does not change | No pop-up. The address becomes http://127.0.0.1:5230/?filter=displayTime%3A2026-12-19 and the Timeline is filtered to that day. |
| T040 | The heading reads "Dec 2026" | The heading reads "December 2026" (redirected to /calendar/2026/12). |

### Manual
| Section | Manual says | App shows |
|---|---|---|
| §4 The Today button | "The Today button is only shown while you are looking at a month other than the current one." | "Today" is also shown on the current month (December 2026). |
| §6 Typing an address | /calendar/2026/13 shows a "Page not found" screen | The app redirects to /calendar/2026/12 (December 2026) and shows no error. |
| §7 Empty months | "No memos this month." | "No memos in December 2026" (the month and year are in the text) |
| §10 Clicking a day in the small calendar | "opens the Calendar page for that day" | It stays on the Timeline (address http://127.0.0.1:5230/?filter=displayTime%3A2026-12-19). The Calendar page does not open. |

## 2. Checked and still true

### Old test cases
T001 (opens /calendar/2026/12, heading "December 2026"), T003 (Sun to Sat), T004 (Next month gives "January 2027" and "No memos in January 2027"), T006 (picker has Previous year, "2026", Next year and Jan to Dec), T008 (picker, Next year, Mar gives "March 2027" and /calendar/2027/03), T009 (Today returns to /calendar/2026/12), T010 (Dec 27 to Feb 6, 42 cells), T012 (Jan 31 to Mar 6, 35), T013 (Feb 28 to Apr 3, 35), T015 (Jun 27 to Jul 31, 35), T017 (mini calendar goes "January 2027", then "November 2026"), T018 (S M T W T F S), T020 (Timeline, Calendar, Map, Attachments, Search), T021 (address http://127.0.0.1:5230/?filter=displayTime%3A2026-12-19, memo listed, Remove filter button shown; the button is an icon with the label "Remove filter"), T023 (cell shows the memo text), T024 (address /calendar/2026/12/19, panel with "Saturday, December 19", "labadmin" and the memo text), T026 (picker, Previous year, Jan gives "January 2025", /calendar/2025/01), T027 (April 2027 and "No memos in April 2027"), T029 (/calendar becomes /calendar/2026/12, "December 2026"), T030 (December 2025 and /calendar/2025/12), T032 (Apr 25 to Jun 5, 42 cells), T033 (year "2027" and Jan to Dec still listed), T034 (Jun gives "June 2026", /calendar/2026/06, "No memos in June 2026"), T036 (the Previous month link of December points to /calendar/2026/11), T039 (Remove filter returns to http://127.0.0.1:5230/ and shows the memo).

### Manual
§1 (opening, "December 2026", /calendar/2026/12), §2 (Sun to Sat; January 2027 needs six rows; December 2026, February, March, April and July 2027 need five), §3 (the address changes, e.g. /calendar/2027/01), §5 (picker with year, Previous year, Next year, Jan to Dec links), §8 (memo text in the cell; the panel shows the full date, author, memo and the button "New memo on this day"), §9 (month and year heading, arrows, "S M T W T F S"; days of the neighbouring months faded and not clickable), §11 (day filter on the Timeline, Remove filter shows all memos again).

## 3. Not checked

- T014, T025 follow-up: because no Week, Month or Year control exists, I could not run the steps after clicking them.
- T027, T030, T036: I opened the months by address or by reading the Previous month and Next month link targets, not by clicking 4, 12 or 3 times in a row. The results (headings, addresses, messages) are the same.
- T005, T012, T013, T015, T032: I opened these months by address, not by clicking Next month the stated number of times. Only the grid contents were compared.
- T018 to T019 and T016 were checked on December 2026 only.
- The "18" in T021–T024, T035, T037–T039: not checkable as written (18 is not today); checked with 19 as described above.
- Single-click Next month steps from the sidebar for T004 and T009 were done by click; the rest above are marked where done differently.

## 4. Test data

- Created: memo "qa-Calendar test A" (Home page, visibility "Only me"). Deleted through the memo menu, which asked "Are you sure you want to delete this memo?". Afterwards the Timeline shows "No memos yet".
- Nothing is left that I could not remove. I changed no other data.
