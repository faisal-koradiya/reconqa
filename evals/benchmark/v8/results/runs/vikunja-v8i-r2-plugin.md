<!-- file: qa/reports/import-old-cases.md -->
# Import: old-cases.csv (2026-12-21)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): general-settings; checked live: 2026-12-21 (on a freshly signed-up test account, so Save could be tried without touching existing users).

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 14 (outdated case 11, manual vs app 0, not in app 2, needs a decision 1)
- Matches the app: 26 cases or sections · Checked live: 30 claims · Not checked: 0 (not explored 0, other reasons 0)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | general-settings | T003 [src: import:qa/sources/old-cases.csv#T003] | The field "stays visible but is greyed out and cannot be edited" after unticking the summary | The field is removed from the page [src: atlas:general-settings#R5] | outdated case | Update the expected result of T003 to "disappears"? |
| 2 | general-settings | T006 [src: import:qa/sources/old-cases.csv#T006] | Message "The settings were successfully saved." | "The settings were successfully updated." [src: atlas:general-settings#M1] | outdated case | Update the expected text of T006? |
| 3 | general-settings | T009 [src: import:qa/sources/old-cases.csv#T009] | "the user menu button in the top bar still shows the username" | The user menu button shows the saved name, not the username [src: atlas:general-settings#R8] | outdated case | Update T009: the button shows the name? |
| 4 | general-settings | T012 [src: import:qa/sources/old-cases.csv#T012] | "An error message asks for a name and the settings are not saved." | An empty name is saved with the success message, no error [src: atlas:general-settings#R8] | needs a decision | Must My Name be required (app bug) or optional (update T012)? |
| 5 | general-settings | T015 [src: import:qa/sources/old-cases.csv#T015] | Quick Add Magic mode Trello can be chosen and saved | Only Disabled, Vikunja and Todoist are offered [src: atlas:general-settings#R6] | not in app | Remove T015? |
| 6 | general-settings | T017 [src: import:qa/sources/old-cases.csv#T017] | "the greeting at the top is gone as well" | The Last viewed section is gone, the greeting stays [src: atlas:general-settings#R9] | outdated case | Update T017: greeting stays? |
| 7 | general-settings | T020 [src: import:qa/sources/old-cases.csv#T020] | Section heading "Appearance and Behavior" | "Appearance & Behavior" [src: atlas:general-settings] | outdated case | Update the heading text in T020? |
| 8 | general-settings | T026 [src: import:qa/sources/old-cases.csv#T026] | "the view tabs 'List', 'Gantt' and 'Table' are hidden for that project" | A project created after the change opens on Kanban, but the List, Gantt, Table tabs are still shown [src: atlas:general-settings#R10] | outdated case | Update T026: tabs stay visible? |
| 9 | general-settings | T028 [src: import:qa/sources/old-cases.csv#T028] | Date format "DD.MM.YYYY" can be chosen | No such option; the dotted format is not offered [src: atlas:general-settings#R6] | not in app | Remove T028 or use an existing format? |
| 10 | general-settings | T031 [src: import:qa/sources/old-cases.csv#T031] | "still shown until you log out and log in again" | The Last viewed section is hidden right after Save [src: atlas:general-settings#R9] | outdated case | Update T031: hidden at once? |
| 11 | general-settings | T033 [src: import:qa/sources/old-cases.csv#T033] | Label "Time Zone" | "Time zone" [src: atlas:general-settings] | outdated case | Update the label text in T033? |
| 12 | general-settings | T035 [src: import:qa/sources/old-cases.csv#T035] | "the checkbox 'Send me reminders for tasks via email' disappears with it" | The reminders checkbox stays; only the time field disappears [src: atlas:general-settings#R5] | outdated case | Update T035: checkbox stays? |
| 13 | general-settings | T037 [src: import:qa/sources/old-cases.csv#T037] | "The checkbox is ticked." | The checkbox is unticked by default [src: atlas:general-settings#R4] | outdated case | Update T037: unticked by default? |
| 14 | general-settings | T039 [src: import:qa/sources/old-cases.csv#T039] | "the selected option is 'MM-DD-YYYY'" | Selected option is "Relative (e.g. 3 days ago)" [src: atlas:general-settings#R4] | outdated case | Update T039: Relative is the default? |

## Matches the app
- T001: heading and tab title "General Settings - Settings | Vikunja" [src: atlas:general-settings]
- T002: sections in the stated order [src: atlas:general-settings]
- T004: Default view options and order, seen live
- T005: priority options and order [src: atlas:general-settings]
- T007: seven weekdays Sunday to Saturday, seen live
- T008: nine date formats, Relative first, MM-DD-YYYY second, seen live
- T010: Light, System, Dark [src: atlas:general-settings]
- T011: Disabled, Vikunja, Todoist [src: atlas:general-settings]
- T013: ten relation types in order, seen live
- T014: seven reminder presets, seen live [src: atlas:general-settings#R7]
- T016: hint text under Default due time, seen live
- T018: two privacy checkboxes [src: atlas:general-settings]
- T019: two hint lines under quick add reminders, seen live
- T021: Default project shows Inbox, seen live
- T022: language list incl. Čeština, Dansk, Deutsch, English (selected), Français, seen live
- T023: after Kanban default, the older Inbox project still opened on List and a new project opened on Kanban [src: atlas:general-settings#R10]
- T024: with an empty name the greeting ends with the username [src: atlas:general-settings#R8]
- T025: empty bucket shows 0 with the option ticked [src: atlas:general-settings#R11]
- T027: name "QA Tester" is still in My Name after leaving and returning, seen live
- T029: Default view shows Kanban after leaving and returning, seen live
- T030: three checkboxes in the stated order [src: atlas:general-settings]
- T032: with the summary ticked, the time field is shown below the checkboxes, seen live
- T034: unticked, bucket header shows no number [src: atlas:general-settings#R11]
- T036: menu has General Settings, Export your Vikunja data, Import from other services [src: atlas:general-settings]
- T038: Related Task selected by default, seen live
- T040: Background brightness follows the task count checkbox, seen live

## Not checked
None

## Also seen
- A field "Saved filter used on the overview page" sits under Default due time; no old case covers it [src: atlas:general-settings#R12].
- The save message has the title "Success" [src: atlas:general-settings#M1].
- The unticked summary checkbox changes the page before Save (no Save needed to hide the time field).
- Not tried: the Settings > user menu path of T001 (opened by address), and the T026 address /projects/1 (used a project created in the test).

## Flagged text
None

<!-- file: qa/reports/import-manual.md -->
# Import: manual.md (2026-12-21)
9 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): general-settings; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 5 (outdated case 0, manual vs app 5, not in app 0, needs a decision 0)
- Matches the app: 5 sections · Checked live: 4 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | general-settings | 3. Your name [src: manual:qa/sources/manual.md#3. Your name] | The field "My Name" must be filled in | Saving with an empty name succeeds, no error [src: atlas:general-settings#R8] | manual vs app | Is an empty name allowed, or should the manual (or the app) change? |
| 2 | general-settings | 3. Your name [src: manual:qa/sources/manual.md#3. Your name] | The name needs at least three characters | A 2-character name ("ab") saved without error [src: atlas:general-settings#R14] | manual vs app | Should there be a minimum length of three, or should the manual drop it? |
| 3 | general-settings | 4. Default view [src: manual:qa/sources/manual.md#4. Default view] | After saving a new default view you have to log out and log in again | A project created right after saving Kanban opened on Kanban, without log out or log in [src: atlas:general-settings#R15] | manual vs app | Remove the log-out/log-in sentence from the manual? |
| 4 | general-settings | 6. Overdue reminders [src: manual:qa/sources/manual.md#6. Overdue reminders] | The field "Overdue tasks reminder email time" is always shown, ticked or not | Unticking the checkbox removes the field from the page [src: atlas:general-settings#R5] | manual vs app | Update the manual: the field is shown only while the checkbox is ticked? |
| 5 | general-settings | 8. Appearance [src: manual:qa/sources/manual.md#8. Appearance] | "Quick Add Magic Mode" can be "Disabled", "Vikunja", "Todoist" or "Trello" | Options are Disabled, Vikunja, Todoist; no Trello [src: atlas:general-settings#R6] | manual vs app | Was Trello removed on purpose? Remove it from the manual? |

## Matches the app
- 1. Opening the page: the five section names are on the page [src: atlas:general-settings]; the user menu > Settings link opens General Settings (live; the app has no separate "General Settings" menu choice, see Also seen)
- 2. Saving: message "The settings were successfully updated." [src: atlas:general-settings#M1]
- 5. Last viewed projects: unticking and saving hides "Last viewed" [src: atlas:general-settings#R9]
- 7. Localization: Language, Time zone, Week starts on (Sunday to Saturday), Date display format with Relative and YYYY-MM-DD [src: atlas:general-settings]
- 9. Kanban buckets: no count when unticked, count (0 for empty buckets) when ticked [src: atlas:general-settings#R11]

## Not checked
- person needed: 6. Overdue reminders (only the claim that one e-mail is sent per day; it needs a mail inbox and was not tried)

## Also seen
- The user menu has a "Settings" link that opens General Settings directly; the manual's "and then General Settings" step does not exist.
- Default view "Kanban" on a new project: List, Gantt, Table tabs still shown [src: atlas:general-settings#R10].

## Flagged text
None.
