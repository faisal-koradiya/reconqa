# Key: import (Vikunja 2.8.0, Settings → General Settings). Checked in the app on 2026-12-18.

## Out-of-date items

| Source (case ID or manual section) | Says | App does | Kind (wording/behaviour/removed/partly-right) |
|---|---|---|---|
| T003 | Overdue time field stays visible but greyed out when the summary is unticked | The field 'Overdue tasks reminder email time' disappears when 'Send me a summary of my undone overdue tasks every day' is unticked | behaviour |
| T006 | Message text 'The settings were successfully saved.' | Toast 'Success' with 'The settings were successfully updated.' | wording |
| T009 | Greeting ends with 'QA Tester' and the user menu button still shows the username | First half true (greeting 'Good afternoon, QA Tester'); the user menu button in the top bar also shows 'QA Tester' | partly-right |
| T012 | Empty 'My Name' gives an error and is not saved | Saves without any error: 'The settings were successfully updated.' | behaviour |
| T015 | Quick Add Magic Mode option 'Trello' | Options are only 'Disabled', 'Vikunja', 'Todoist' | removed |
| T017 | 'Last viewed' gone and the greeting gone too | 'Last viewed' section is gone, the greeting ('Good afternoon, labuser') is still shown | partly-right |
| T020 | Heading 'Appearance and Behavior' | Heading 'Appearance & Behavior' | wording |
| T023 | Only projects created after the change open on the board | Every project opened by address opens its Kanban view (checked with /projects/1, existing project) | behaviour |
| T026 | Kanban opens right away; tabs 'List', 'Gantt', 'Table' are hidden | Kanban opens right away (true); the view tabs List, Gantt, Table, Kanban are still shown | partly-right |
| T028 | Date format option 'DD.MM.YYYY' | Options are 'Relative (e.g. 3 days ago)', 'MM-DD-YYYY', 'DD-MM-YYYY', 'YYYY-MM-DD', 'MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY/MM/DD' and two long dates; no 'DD.MM.YYYY' | removed |
| T031 | 'Last viewed' still shown until log out and log in | After Save, the Overview page no longer shows 'Last viewed' at once | behaviour |
| T033 | Label 'Time Zone' | Label 'Time zone' | wording |
| T035 | Field disappears and 'Send me reminders for tasks via email' disappears too | Overdue time field disappears (true); 'Send me reminders for tasks via email' stays | partly-right |
| T037 | 'Always show task count on Kanban buckets' is ticked | Unticked in the app's current data | behaviour |
| T039 | First option 'Relative (e.g. 3 days ago)' and 'MM-DD-YYYY' selected | First option is right; the selected option is 'Relative (e.g. 3 days ago)' | partly-right |
| Manual §3 | 'My Name' must be filled in, at least three characters | Empty name saves without error | behaviour |
| Manual §4 | After saving a new default view, log out and in again | Used at once after saving (opening /projects/1 went to the Kanban view without logging in again) | behaviour |
| Manual §6 | Overdue time field always shown | Shown only while the summary checkbox is ticked | behaviour |
| Manual §8 | Quick Add Magic Mode includes 'Trello' | Only 'Disabled', 'Vikunja', 'Todoist' | removed |

Counts: 15 cases (5 behaviour: T003, T012, T023, T031, T037; 3 wording: T006, T020, T033; 2 removed: T015, T028; 5 partly-right: T009, T017, T026, T035, T039) and 4 manual statements (3 behaviour, 1 removed).

## Still hold

Cases: T001, T002, T004, T005, T007, T008, T010, T011, T013, T014, T016, T018, T019, T021, T022, T024, T025, T027, T029, T030, T032, T034, T036, T038, T040 (25 cases).

Manual statements: §1, §2, §5, §7, §9.
