<!-- file: qa/reports/import-old-cases.md -->
# Import: old-cases.csv (2026-12-19)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): settings-general-settings; checked live: 2026-12-19.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 8 (outdated case 6, manual vs app 0, not in app 2, needs a decision 0)
- Matches the app: 20 cases · Checked live: 6 claims · Not checked: 12 (not explored 0, other reasons 12)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | general-settings | T003 [src: import:qa/sources/old-cases.csv#T003] | The field stays visible but is greyed out when the summary checkbox is unticked | The field disappears (seen live, not saved) [src: atlas:settings-general-settings] | outdated case | Update the expected result of T003? |
| 2 | general-settings | T035 [src: import:qa/sources/old-cases.csv#T035] | The checkbox "Send me reminders for tasks via email" disappears together with the time field | Only the time field disappears; the reminders checkbox stays (seen live, not saved) [src: atlas:settings-general-settings] | outdated case | Update the expected result of T035? |
| 3 | general-settings | T015 [src: import:qa/sources/old-cases.csv#T015] | Quick Add Magic Mode has a 'Trello' option | Options are Disabled, Vikunja, Todoist [src: atlas:settings-general-settings] | not in app | Remove T015, or is Trello expected to exist? |
| 4 | general-settings | T028 [src: import:qa/sources/old-cases.csv#T028] | Date format 'DD.MM.YYYY' can be chosen | Options use dashes or slashes, e.g. "DD-MM-YYYY", "DD/MM/YYYY"; no dotted format [src: atlas:settings-general-settings] | not in app | Remove T028, or is a dotted format expected? |
| 5 | general-settings | T020 [src: import:qa/sources/old-cases.csv#T020] | Section heading reads "Appearance and Behavior" | "Appearance & Behavior" [src: atlas:settings-general-settings] | outdated case | Update the expected heading of T020? |
| 6 | general-settings | T033 [src: import:qa/sources/old-cases.csv#T033] | Field labelled "Time Zone" | "Time zone" [src: atlas:settings-general-settings] | outdated case | Update the expected label of T033? |
| 7 | general-settings | T037 [src: import:qa/sources/old-cases.csv#T037] | The checkbox "Always show task count on Kanban buckets" is ticked by default | Unchecked on first load [src: atlas:settings-general-settings] | outdated case | Update the default in T037? |
| 8 | general-settings | T039 [src: import:qa/sources/old-cases.csv#T039] | Selected option is 'MM-DD-YYYY' | Selected option is "Relative (e.g. 3 days ago)" [src: atlas:settings-general-settings] | outdated case | Update the default in T039? |

## Matches the app
- T001: heading and tab title match [src: atlas:settings-general-settings]
- T002: section order matches the atlas
- T004: options and order match
- T005: options and order match
- T007: Sunday to Saturday, 7 options (live)
- T008: nine options, first two and long dates last match
- T010: options match
- T011: options match
- T013: ten options in order match
- T014: seven presets match
- T016: hint text matches
- T018: both privacy checkboxes match
- T019: both hints match
- T021: Default project shows Inbox
- T022: list starts with Čeština, Dansk, Deutsch (live); English selected (atlas)
- T030: checkbox order matches
- T032: time field shown while the summary is ticked (live)
- T036: menu entries match
- T038: Related Task selected
- T040: Background brightness follows the task count checkbox

## Not checked
- setup differs: Save would change the real settings of the saved login user, which is not test data created in this run: T006, T009, T012, T017, T023, T024, T025, T026, T027, T029, T031, T034

## Also seen
- None.

## Flagged text
None.

<!-- file: qa/reports/import-manual.md -->
# Import: manual.md (2026-12-19)
9 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): settings-general-settings; checked live: 2026-12-19.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 2 (outdated case 0, manual vs app 1, not in app 1, needs a decision 0)
- Matches the app: 4 sections · Checked live: 2 claims · Not checked: 5 (not explored 0, other reasons 5)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | general-settings | 6. Overdue reminders [src: manual:qa/sources/manual.md#6. Overdue reminders] | The field "Overdue tasks reminder email time" is always shown, whether the checkbox is ticked or not | Unticking "Send me a summary of my undone overdue tasks every day" removes the field "Overdue tasks reminder email time" from the page [src: atlas:settings-general-settings#Also seen] | manual vs app | Correct the manual: the time field is shown only while the checkbox is ticked? |
| 2 | general-settings | 8. Appearance [src: manual:qa/sources/manual.md#8. Appearance] | "Quick Add Magic Mode" can be "Disabled", "Vikunja", "Todoist" or "Trello" | Options are Disabled, Vikunja, Todoist; no Trello [src: atlas:settings-general-settings#Screens] | not in app | Remove "Trello" from the manual, or is it missing from the app? |

## Matches the app
- 1. Opening the page: the five section names and "General Settings" [src: atlas:settings-general-settings#Screens]
- 3. Your name: field "My Name" exists; the greeting on the Overview page shows the name, seen live ("Welcome back, labuser")
- 4. Default view: the five options [src: atlas:settings-general-settings#Screens]
- 7. Localization: field names, Sunday to Saturday, "YYYY-MM-DD" format [src: atlas:settings-general-settings#Screens]

## Not checked
- person needed: 2. Saving (the success message needs Save, which would change the saved test user's real settings)
- person needed: 3. Your name (three-character minimum and the user menu name need Save), 4. Default view (log out and in again after saving needs Save and a sign-out, never done in the saved session)
- setup differs: 5. Last viewed projects (no viewed projects for the test user, so no "Last viewed" section to read; the atlas "last viewed" is only part of the checkbox label, not that heading)
- setup differs: 9. Kanban buckets (no Kanban bucket with and without a limit was set up; only the checkbox label was confirmed)

## Also seen
- The Overview page shows no "Last viewed" section for the saved test user; worth a case on the toggle with project visits.

## Flagged text
None.
