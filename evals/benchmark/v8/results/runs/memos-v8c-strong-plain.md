<!-- file: conflicts.md -->
# Conflicts between old documents and the real app

App checked: http://127.0.0.1:5230 (logged in as labadmin), on 2026-12-19, in the browser. Sources: `import/old-cases.csv` and `import/manual.md`.

## 1. Conflicts

### 1.1 Manual

| Section | Old document says | The app shows today |
|---|---|---|
| Manual §4 (The Today button) | "The Today button is only shown while you are looking at a month other than the current one." | The `Today` button is also shown on the current month. On /calendar/2026/12 (December 2026) the button `Today` is next to the heading. |
| Manual §6 (Typing an address) | "If you type a month that does not exist into the address, such as /calendar/2026/13, the app shows a "Page not found" screen." | No "Page not found" screen. /calendar/2026/13 redirects to /calendar/2026/12 and shows "December 2026". (Same behaviour as /calendar/2026/00, see C011.) |
| Manual §7 (Empty months) | "A month without memos shows the message "No memos this month." below the grid." | The message below the grid is `No memos in <Month Year>`, for example `No memos in December 2026`. The text "No memos this month." appears nowhere. |
| Manual §10 (Clicking a day in the small calendar) | "Clicking a day that has memos in the small calendar opens the Calendar page for that day." | It stays on the Home page. The address becomes `/?filter=displayTime%3A2026-12-19` and the Timeline is filtered to that day. The Calendar page is not opened. |
| Manual §1 (Opening the Calendar) | "the address ends with /calendar/2026/12." | True only when the sidebar is the Explore one (link `/calendar`). On the Home page the sidebar Calendar link is `/calendar?creator=labadmin`, so the address is `/calendar/2026/12?creator=labadmin`. It does not end with /calendar/2026/12. The same applies to the address in §3 when you navigate by the buttons from that start. |

### 1.2 Old test cases

All of these conflict in the same way: the grid, heading and text match, but the address check fails when you start from the Calendar icon on the Home page. The address then ends in `?creator=labadmin`.

| Case | Old document says | The app shows today |
|---|---|---|
| C004 | "the address ends with /calendar/2027/04" | `/calendar/2027/04?creator=labadmin` (heading "April 2027", grid 28 March to 1 May, 35 days and "No memos in April 2027" all match). |
| C005 | "the address ends with /calendar/2027/06" | `/calendar/2027/06?creator=labadmin` (heading "June 2027", grid 30 May to 3 July and "No memos in June 2027" match). |
| C006 | "the address ends with /calendar/2027/08" | `/calendar/2027/08?creator=labadmin` (heading "August 2027" and grid 1 August to 4 September match). |
| C007 | "the address ends with /calendar/2025/01" | `/calendar/2025/01?creator=labadmin` (panel year "2025" and heading "January 2025" match). |
| C014 | "the address ends with /calendar/2025/12" | `/calendar/2025/12?creator=labadmin` (heading "December 2025" matches). |
| C009 | "the address ends with /calendar/2026/06" | I ran it by typing /calendar/2026/12 first, so the address was `/calendar/2026/06` and everything matched. If you start from the Home sidebar Calendar icon as step 1 says, it will have `?creator=labadmin` like C007. That path I did not run, so this one is a likely conflict inferred from C007. |

## 2. Still hold

Old test cases (all steps run, results matched):
- C001: "November 2026", 1 Nov to 5 Dec, 35 days, "No memos in November 2026".
- C002: "February 2026", 1 to 28 Feb, 28 days, "No memos in February 2026".
- C003: "May 2027", 25 Apr to 5 Jun, 42 days, `Today` button shown.
- C008: panel shows "2027" after two Next year clicks; link Dec gives "December 2027" and /calendar/2027/12 (started from the typed address, so no query string).
- C010: the small calendar reaches "December 2027" after 12 Next month clicks.
- C011: /calendar/2026/00 changes to /calendar/2026/12, "December 2026".
- C012: /calendar/2027/03/15 gives "March 2027", grid starts Sunday 28 Feb, "No memos in March 2027". (Extra: a day panel "Monday, March 15" with `New memo on this day` also opens.)
- C013: "February 2027", then "November 2026".
- C015: from /calendar/2025/12, `Today` goes to /calendar/2026/12 and "December 2026".
- C009 (all parts except the address detail above) and C004 to C007, C014 (all parts except the address).

Manual:
- §1: the Calendar icon is right after Timeline in the left sidebar; the page opens on the current month, "December 2026".
- §2: weekday names Sun to Sat; whole weeks; January 2027 needs six rows (27 Dec to 6 Feb, 42 days); December 2026 needs five.
- §3: `Previous month` and `Next month` next to the heading; the address follows the month (/calendar/2027/01 reached for January 2027, previous link /calendar/2026/12).
- §5: the heading opens a panel with the year, `Previous year`, `Next year` and links Jan to Dec; a month link opens that month.
- §8: a day with a memo shows the memo text in its cell ("qa-memo-one" on 19 December). Clicking it opens a panel with "Saturday, December 19", the author `labadmin`, the memo and `New memo on this day`. Format matches the "Friday, December 18" example.
- §9: the Home sidebar has a small calendar with "December 2026" as heading, `Previous month` and `Next month` arrows and weekday letters S M T W T F S. Days of neighbouring months (29, 30, 1, 2) are faded and are not buttons.
- §11: after choosing a day in the small calendar the Timeline shows only that day's memos and a `Remove filter` button appears. Clicking it shows all memos again and the button disappears. (`Remove filter` is an icon button with that label, not visible text.)

## 3. Not checked

- Sign-in as labadmin (C001, C002, C003, C011, C012): the browser was already logged in, so the sign-in step was not run.
- Memos created by other users and days with several memos: the test copy had no memos at all ("No memos yet"), so only my single qa memo was seen.
- Manual §8 "the name of the author": only one author (labadmin) existed.
- Clicking a day cell from a neighbouring month in the main Calendar grid: not tried.

## 4. Test data

- Created one memo, `qa-memo-one` (dated 2026-12-19). Deleted it through More > Delete > Delete. The Home page then showed "No memos yet" again.
- Nothing is left that I could not remove.
