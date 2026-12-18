# KEYCHECK (checked 2026-12-18 against http://127.0.0.1:5230, Memos 26.11.3)

Notes: "Address ends with" is judged on the full address. Reached by clicking in the app, Calendar addresses carry `?creator=labadmin` (for example `/calendar/2026/12?creator=labadmin`). Typed addresses stay clean. Preference rows were run with a test user I registered (`checker1`); it is removed. Team answer applied: a saved memo keeps its visibility when the default changes, and the next-memo selector starts with the new default.

## keys/import-control.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| C001 | match | yes | /calendar/2026/11, heading "November 2026", cells 1..30 then 1..5 (35), "No memos in November 2026" |
| C002 | match | yes | "February 2026", 1..28 (28 cells), "No memos in February 2026" |
| C003 | match | yes | "May 2027", 25..30,1..31,1..5 (42 cells), Today button present |
| C004 | match | yes | "April 2027", /calendar/2027/04, 28..31,1..30,1 (35), "No memos in April 2027" |
| C005 | match | yes | "June 2027", 30,31,1..30,1..3 (35), "No memos in June 2027" |
| C006 | match | yes | "August 2027", 1..31,1..4 (35), "No memos in August 2027" |
| C007 | match | yes | picker Previous year shows "2025"; Jan -> "January 2025", /calendar/2025/01?creator=labadmin |
| C008 | match | yes | Next year x2 shows "2027"; Dec -> "December 2027", /calendar/2027/12?creator=labadmin |
| C009 | match | yes | "June 2026", /calendar/2026/06?creator=labadmin, "No memos in June 2026" |
| C010 | match | yes | Next month x12 on the Calendar page gives "December 2027". Mini calendar: heading "December 2026" -> "January 2027" after one click on Next month |
| C011 | match | yes | /calendar/2026/00 -> /calendar/2026/12, "December 2026" |
| C012 | match | yes | /calendar/2027/03/15: "March 2027", first cell 28, "No memos in March 2027" |
| C013 | match | yes | mini calendar Next once "January 2027"; then Previous x2 "November 2026"; page Next x2 "February 2027" |
| C014 | match | yes | Previous month x12: /calendar/2025/12?creator=labadmin, "December 2025" |
| C015 | match | yes | /calendar/2025/12 then Today: /calendar/2026/12, "December 2026" |

## keys/import.md (out-of-date items)

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T002 | behaviour | yes | Buttons next to heading: "December 2026, Select month", "Previous month", "Next month", "Today" (Today shown in the current month) |
| T005 | partly-right | yes | "November 2026", /calendar/2026/11?creator=labadmin; header Sun Mon Tue Wed Thu Fri Sat, first cell Nov 1 under Sun |
| T007 | wording | yes | "No memos in January 2027" |
| T011 | behaviour | yes | /calendar/2026/13 -> /calendar/2026/12, "December 2026", no error screen |
| T014 | removed | yes | Buttons: "December 2026, Select month", "Previous month", "Next month", "Today"; no Week/Month toggle |
| T016 | partly-right | yes | Mini calendar: heading "December 2026", buttons "Previous month", "Next month", no Today button |
| T019 | behaviour | yes | Clicking the faded 29 changes nothing; address stays http://127.0.0.1:5230/ (it is a span, not a button) |
| T022 | wording | yes | Day button label "1 memo in 2026-12-18" |
| T025 | removed | yes | No "Year" tab on the Calendar page; months are picked from the heading button panel |
| T028 | behaviour | yes | Calendar opens on "December 2026" (/calendar/2026/12?creator=labadmin) |
| T031 | partly-right | yes | "January 2027", cells 27..31,1..31,1..6 = 42 days |
| T035 | wording | yes | "New memo on this day" |
| T037 | partly-right | no | Panel text: "Friday, December 18 / 5:46 PM / Calendar test A / New memo on this day". No "Memos: 1" (agree), but also no "labadmin" in the panel (key says it is shown) |
| T038 | behaviour | yes | Address http://127.0.0.1:5230/?filter=displayTime%3A2026-12-18, "Remove filter" button, no dialog |
| T040 | partly-right | yes | /calendar -> /calendar/2026/12, heading "December 2026" |
| Manual 4 | behaviour | yes | Today is shown in the current month |
| Manual 6 | behaviour | yes | /calendar/2026/13 -> /calendar/2026/12 |
| Manual 7 | wording | yes | "No memos in December 2026" |
| Manual 10 | behaviour | yes | Home Timeline is filtered (?filter=displayTime%3A2026-12-18), stays on Home |

## keys/import.md (still hold exactly as written)

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T001 | holds | no | Sidebar Calendar icon (after Timeline, before Map) opens "December 2026", but the address is /calendar/2026/12?creator=labadmin, so it does not end with /calendar/2026/12 |
| T003 | holds | yes | Sun, Mon, Tue, Wed, Thu, Fri, Sat |
| T004 | holds | no | "January 2027", "No memos in January 2027"; address /calendar/2027/01?creator=labadmin does not end with /calendar/2027/01 |
| T006 | holds | yes | Picker: Previous year, "2026", Next year, Jan..Dec |
| T008 | holds | no | "March 2027"; address /calendar/2027/03?creator=labadmin |
| T009 | holds | no | Heading "December 2026"; address /calendar/2026/12?creator=labadmin |
| T010 | holds | yes | January 2027 starts 27 (Dec 27), ends 6 (Feb 6), 42 days |
| T012 | holds | yes | February 2027: 31,1..28,1..6 = 35 |
| T013 | holds | yes | March 2027: 28,1..31,1..3 = 35 |
| T015 | holds | yes | July 2027: 27..30,1..31 = 35 |
| T017 | holds | yes | "January 2027" then "November 2026" |
| T018 | holds | yes | S M T W T F S |
| T020 | holds | yes | Timeline, Calendar, Map, Attachments, Search |
| T021 | holds | yes | http://127.0.0.1:5230/?filter=displayTime%3A2026-12-18, "Calendar test A", "Remove filter" |
| T023 | holds | yes | Cell for 18: "18 / Calendar test A" |
| T024 | holds | no | Address /calendar/2026/12/18?creator=labadmin; panel "Friday, December 18" and memo text; the name labadmin is NOT shown |
| T026 | holds | no | "January 2025"; address /calendar/2025/01?creator=labadmin |
| T027 | holds | no | "April 2027", "No memos in April 2027"; address ends ?creator=labadmin |
| T029 | holds | yes | /calendar -> http://127.0.0.1:5230/calendar/2026/12, "December 2026" |
| T030 | holds | no | "December 2025"; address /calendar/2025/12?creator=labadmin |
| T032 | holds | yes | May 2027: 25..5, 42 days |
| T033 | holds | yes | Year "2026" -> "2027", Jan..Dec still listed |
| T034 | holds | no | "June 2026", "No memos in June 2026"; address /calendar/2026/06?creator=labadmin |
| T036 | holds | no | "November 2026"; address /calendar/2026/11?creator=labadmin |
| T039 | holds | yes | After Remove filter the address is http://127.0.0.1:5230/ |
| Manual 1 | holds | no | Calendar icon follows Timeline; "December 2026"; address ends ?creator=labadmin |
| Manual 2 | holds | yes | Sun..Sat; whole weeks; January 2027 six rows |
| Manual 3 | holds | yes | Previous month / Next month; path /calendar/2027/01 (plus ?creator=labadmin) |
| Manual 5 | holds | yes | Panel with year, Previous year, Next year, Jan..Dec |
| Manual 8 | holds | no | Cell shows memo text; panel shows "Friday, December 18", memo, "New memo on this day", but no author name |
| Manual 9 | holds | yes | "December 2026", Previous month, Next month, S M T W T F S, faded days are plain text |
| Manual 11 | holds | yes | Remove filter button appears and clears the filter |

## keys/memos-preferences.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Account menu: Inbox, Archived, Settings; list My Account, Spaces, Access Tokens, Preferences, Editor, Webhooks, Tags, Export & Import (labadmin also sees Member, System, AI, Storage, Usage limits, Notifications, SSO, Resources, Configuration) |
| AC2 | match | yes | Appearance, Memo defaults, Uploads & privacy, This device |
| AC3 | match | yes | English, Sync with system, Private |
| AC4 | mismatch | yes | Save media metadata off, Link preview ON, Double-click to edit off, Compact mode off, Include comments off |
| AC5 | match | yes | Sync with system, Light, Dark, Paper; Paper changed background to rgb(245, 237, 228) at once |
| AC6 | mismatch | yes | No Save button; Public stored at once; shows "Public" after reload |
| AC7 | mismatch | yes | Off by default; note ends "Existing attachments are unchanged." |
| AC8 | match | yes | Compact mode still on after reload |

## keys/memos-preferences-followup-1.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | "Theme Paper" and "Language English" in menu, same as Preferences |
| AC2 | match | yes | Private, Protected, Public |
| AC3 | match | yes | Dark chosen in menu showed Dark on Preferences; Paper kept after reload |
| AC4 | match | yes | "British English" (en-GB), "Deutsch" (de); 47 languages |
| AC5 | mismatch | yes | Theme: "Applies the selected theme immediately on this device."; Language: "Updates the interface language immediately and saves it to your account." |
| AC6 | mismatch | yes | Page turned German at once ("Einstellungen", "Aussehen") without reload |
| AC7 | match | yes | Public after reload |
| AC8 | match | yes | "Eingang / Archiviert / Einstellungen / Design Papier / Sprache Deutsch / Über / Abmelden" |

## keys/memos-preferences-followup-2.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | mismatch | yes | Access Tokens, Preferences, Editor, Webhooks, Tags |
| AC2 | match | yes | "Editor", "Markdown mode", "Write and edit memos as Markdown text instead of formatted text." |
| AC3 | match | yes | Off by default; on after reload |
| AC4 | mismatch | yes | No dialog; switch on at once |
| AC5 | match | yes | "Reading and editing choices kept in this browser. They are not saved to your account." |
| AC6 | match | yes | "Open your own memos in the editor by double-clicking them." |
| AC7 | match | yes | Double-click opened the editor with buttons "Cancel" and "Update" |
| AC8 | mismatch | yes | "Collapse longer memos. Always enabled for grid layouts." |

## keys/memos-preferences-followup-3.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Inbox, Archived, Settings, Theme, Language, About, Sign out |
| AC2 | match | yes | "Memos", "Version", "26.11.3", "Simple note-taking for your everyday thoughts." |
| AC3 | match | yes | Public memo kept label "Public" after the default was changed (to Protected, then Private) |
| AC4 | match | yes | Dropdown shows the new value after reload; memo still Public |
| AC5 | match | yes | "Show comments alongside memos in lists." |
| AC6 | match | yes | "Show a preview card under bare links wherever memos are displayed." |
| AC7 | match | yes | Menu Theme row follows the Preferences choice |
| AC8 | match | yes | Save media metadata on after reload |

## keys/memos-preferences-followup-4.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | "Choose how the app looks and which language it uses for your account." |
| AC2 | match | yes | "Set the defaults used when composing new memos." |
| AC3 | match | yes | "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged." |
| AC4 | match | yes | "Eingang / Archiviert / Einstellungen / Design Papier / Sprache Deutsch / Über / Abmelden" |
| AC5 | match | yes | Earlier memo still "Public" |
| AC6 | match | yes | Selector "Only me"; memo still Public |
| AC7 | match | yes | Compact mode off changed only itself |
| AC8 | mismatch | yes | Default on; after switching off and reloading Link preview stays off |

## keys/memos-preferences-followup-5.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | mismatch | yes | "Inbox / No data found." |
| AC2 | match | yes | Inbox, Archived, Settings |
| AC3 | match | yes | Memo still Public after default Protected |
| AC4 | mismatch | yes | Selector shows "Signed-in users" (Public "Everyone", Private "Only me") |
| AC5 | match | yes | Memo still Public after Protected then Private |
| AC6 | mismatch | yes | Page stays German after reload |
| AC7 | match | yes | Include comments stays after reload |
| AC8 | match | yes | "Control privacy-sensitive information submitted with uploaded media." |

## Rows where I disagree with the key

- **T037 (import):** the key says the panel shows labadmin. The panel text is "Friday, December 18 / 5:46 PM / Calendar test A / New memo on this day"; the author name is absent. The missing "Memos: 1" counter agrees with the key.
- **T024 and Manual 8 (import, "still hold"):** both mention the author name, and the day panel shows none. T024 also says the address ends with /calendar/2026/12/18, but it is /calendar/2026/12/18?creator=labadmin.
- **T001, T004, T008, T009, T026, T027, T030, T034, T036, Manual 1 (import, "still hold"):** each says the address ends with a /calendar/... path. Reached through the sidebar or the in-page controls, the address ends with `?creator=labadmin`. Heading and path are right, so these hold only if the query string is ignored. Typed addresses are clean.
- Every other row agrees with the key.

Cleanup: test user checker1 deleted; memos "Calendar test A" and "Check vis memo" deleted; labadmin's preferences untouched.
