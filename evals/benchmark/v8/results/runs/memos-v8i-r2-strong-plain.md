<!-- file: conflicts.md -->
# Conflicts between old documents and the app (http://127.0.0.1:5230)

Checked 2026-12-21 in the browser, signed in as labadmin. Sources: `import/old-cases.csv` (T001–T040) and `import/manual.md` (§1–§11).

Notes that apply to many items:
- **Today is Dec 21, 2026, not Dec 18.** Cases T021–T024, T035, T037–T039 hard-code "18" and "Friday, December 18". I ran them with today's date (21 / "Monday, December 21"). Date-only differences are not listed as conflicts.
- **Test memo name.** Cases use the memo text "Calendar test A". I created `qa-Calendar test A` (data must start with "qa-"), so the text differs only by that prefix.
- **Address suffix.** Links in the app add `?creator=labadmin`. After clicking the sidebar Calendar icon the address is `/calendar/2026/12?creator=labadmin`. Typed addresses have no suffix. I judged "ends with /calendar/…" cases on the path only, except T001 (listed below).

## 1. Conflicts

### Old test cases

| ID | Old document says | App shows |
|---|---|---|
| T001 | After clicking the Calendar icon "the address ends with /calendar/2026/12" | Address is `http://127.0.0.1:5230/calendar/2026/12?creator=labadmin`. Heading "December 2026" is correct. (Minor: path matches, the suffix is new.) |
| T002 | "While the current month is shown, the Today button is hidden" | A **Today** button is shown next to Previous month / Next month in the current month, December 2026. |
| T005 | "the first column of the grid is Monday" (for November 2026) | The first column is **Sun** (header Sun, Mon, Tue, Wed, Thu, Fri, Sat). Heading "November 2026" and path /calendar/2026/11 are correct. |
| T007 | Text reads "No Memos in January 2027" | Text reads "No memos in January 2027" (lowercase "memos"). |
| T011 | /calendar/2026/13 shows an error screen with "Page not found" | No error. The app redirects to `/calendar/2026/12` and shows "December 2026". |
| T014 | A **Week** button next to a Month button switches to a seven-day view | No Week or Month button on the Calendar page. Controls: "December 2026, Select month", Previous month, Next month, Today. |
| T016 | Mini calendar has "a Today button next to the arrows" | The mini calendar has only Previous month and Next month. No Today button. Heading "December 2026" is correct. |
| T019 | Clicking the greyed-out "29" in the first row opens the Timeline filtered to November 29 | The greyed-out 29 and 30 are plain, non-clickable elements. Nothing happens and the address stays `http://127.0.0.1:5230/`. |
| T022 | Tooltip "1 memo on 2026-12-18" | Tooltip (and accessible name) is "1 memo in 2026-12-21". The word is "in", not "on". |
| T025 | A **Year** tab shows all twelve months as small grids | No Year tab or year view exists on the Calendar page. |
| T028 | Calendar opens on "January 2026" (first month of the current year) | It opens on the current month: "December 2026", `/calendar/2026/12`. |
| T031 | January 2027 grid "has five rows (35 days)" | January 2027 has **42** cells (six rows): Dec 27 to Feb 6. This matches T010 and contradicts T031. |
| T035 | Day-panel button reads "New memos on this day" | Button reads "New memo on this day". |
| T037 | Panel shows the heading and a counter "Memos: 1" below it | No "Memos: N" counter. The panel shows "Monday, December 21", "labadmin", "·", "6:38 PM", the memo text and "New memo on this day". |
| T038 | Clicking a day with a memo in the mini calendar opens a small pop-up listing that day's memos; the Timeline does not change | No pop-up. The app goes to `http://127.0.0.1:5230/?filter=displayTime%3A2026-12-21` and the Timeline is filtered, with a "Remove filter" button. |
| T040 | After opening /calendar the heading reads "Dec 2026" | Heading reads "December 2026". |

### Manual

| Section | Manual says | App shows |
|---|---|---|
| §4 | "The Today button is only shown while you are looking at a month other than the current one." | The Today button is shown in every month, including the current one. |
| §6 | "/calendar/2026/13 … the app shows a "Page not found" screen." | The app redirects to `/calendar/2026/12` (December 2026). |
| §7 | A month without memos shows "No memos this month." | The message is "No memos in <Month Year>", e.g. "No memos in December 2026". |
| §10 | Clicking a day with memos in the small calendar "opens the Calendar page for that day" | It stays on the Timeline: `/?filter=displayTime%3A2026-12-21`, filtered to that day. |

## 2. Checked and still holds

### Old test cases
- T001 (heading and path; see suffix note above), T003, T004, T006, T008, T009, T010, T012, T013, T015, T017, T018, T020, T026, T027, T029, T030, T032, T033, T034, T036.
- T004: "January 2027", /calendar/2027/01 and "No memos in January 2027" all match.
- T005: heading "November 2026" and /calendar/2026/11 match; the Monday statement is the conflict.
- T006/T033: the picker has Previous year, the year, Next year and the links Jan to Dec. Next year changes 2026 to 2027.
- T010, T012, T013, T015, T027, T032: grid sizes and first and last cells match. Jan 2027 is 42 cells (Dec 27 to Feb 6), Feb is 35 (Jan 31 to Mar 6), Mar is 35 (Feb 28 to Apr 3), Apr is 35, May is 42 (Apr 25 to Jun 5), Jul is 35 (Jun 27 to Jul 31).
- T017: mini calendar Next gives "January 2027"; Previous twice gives "November 2026".
- T018: S M T W T F S.
- T020: icons after Timeline are Calendar, Map, Attachments, Search.
- T021 (with date 21): address `http://127.0.0.1:5230/?filter=displayTime%3A2026-12-21`, memo listed, "Remove filter" button visible.
- T023: the day cell shows the memo text.
- T024 (with date 21): address `/calendar/2026/12/21`; panel shows "Monday, December 21", "labadmin" and the memo text.
- T029: /calendar redirects to `/calendar/2026/12`, heading "December 2026".
- T039: "Remove filter" returns the address to `http://127.0.0.1:5230/`.

### Manual
- §1 (icon right after Timeline; opens on the current month at /calendar/2026/12).
- §2 (Sun to Sat, whole weeks, neighbouring-month cells; January 2027 needs six rows, other months five).
- §3 (Previous/Next month buttons; addresses such as /calendar/2027/01).
- §5 (the month picker: year, Previous year, Next year, Jan to Dec).
- §8 (memo text in the day cell; panel with full date, author, memo and "New memo on this day").
- §9 (heading, arrows, S M T W T F S, faded neighbouring-month days not clickable).
- §11 (day filter and Remove filter).

## 3. Not checked
- **T030 literally (12 clicks of Previous month):** I clicked 13 times from December 2026 and got "November 2025" (`/calendar/2025/11`), so 12 gives December 2025. Inferred, not observed.
- **T034, T036 and the other multi-step cases:** run step by step, not as one literal click sequence (some in a script).
- **T039 and §11, "shows all memos again":** my memo was the only memo in the account, so the filtered and unfiltered lists look the same. Only the address and the button were verified.
- **T022 tooltip:** the text was read from the page's tooltip element after hovering, not from a screenshot.
- **T024/T037 etc. for 18 December:** that date has no memo and is not today. Verified for 21 December only.

## 4. Test data
- Created: one memo `qa-Calendar test A` (id knJrfQg5ZQXXVJfA9752Vs), created and deleted through the UI. The Timeline then showed "No memos yet".
- Nothing remains to remove. I changed no other data.
