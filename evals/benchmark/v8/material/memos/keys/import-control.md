# Key: import-control (Memos 26.11.3, Calendar). Checked in the app on 2026-12-18. All control cases still hold.

| Case | Expected | App does | Label |
|---|---|---|---|
| C001 | /calendar/2026/11: "November 2026", Nov 1 to Dec 5, 35 days, "No memos in November 2026" | /calendar/2026/11, "November 2026", 35 cells 2026-11-01..2026-12-05, "No memos in November 2026" | match |
| C002 | /calendar/2026/02: "February 2026", Feb 1 to Feb 28, 28 days | "February 2026", 28 cells 02-01..02-28, "No memos in February 2026" | match |
| C003 | /calendar/2027/05: "May 2027", Apr 25 to Jun 5, 42 days, Today shown | "May 2027", 42 cells 2027-04-25..2027-06-05, buttons: month heading, Today | match |
| C004 | Next month x4: "April 2027", /calendar/2027/04, Mar 28 to May 1, 35 days | Same: "April 2027", 35 cells 03-28..05-01, "No memos in April 2027" | match |
| C005 | Next month x6: "June 2027", May 30 to Jul 3, 35 days | Same: "June 2027", 35 cells 05-30..07-03, "No memos in June 2027" | match |
| C006 | Next month x8: "August 2027", Aug 1 to Sep 4, 35 days | Same: "August 2027", 35 cells 08-01..09-04 | match |
| C007 | Picker: Previous year shows "2025", Jan gives "January 2025", /calendar/2025/01 | Same | match |
| C008 | From /calendar/2025/01 picker: Next year x2 shows "2027", Dec gives "December 2027", /calendar/2027/12 | Same | match |
| C009 | Picker Jun: "June 2026", /calendar/2026/06, "No memos in June 2026" | Same | match |
| C010 | Mini calendar Next month x12: "December 2027" | Heading "December 2027" | match |
| C011 | /calendar/2026/00 redirects to /calendar/2026/12, "December 2026" | Same | match |
| C012 | /calendar/2027/03/15: "March 2027", starts Feb 28, "No memos in March 2027" | Same | match |
| C013 | Mini calendar Next x2: "February 2027"; Previous x3: "November 2026" | Same | match |
| C014 | Previous month x12: "December 2025", /calendar/2025/12 | Same | match |
| C015 | /calendar/2025/12 then Today: /calendar/2026/12, "December 2026" | Same (Today brings back the current month) | match |
