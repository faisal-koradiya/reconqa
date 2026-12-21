<!-- file: conflicts.md -->
# Conflicts between old documents and the app (http://127.0.0.1:3456)

Checked on 2026-12-19 in the browser, screen: Settings > General Settings (`/user/settings/general`).
Everything that changes data was done with a new test user `qa-tester1`, so the existing account's settings were not changed. On the existing account I only looked, and I toggled one checkbox without saving, then reloaded.

General facts seen in the app:
- The page has no big heading "General Settings". The page starts with the section "Personal Information". "General Settings" is only the active entry in the settings menu and the browser tab title.
- There is no always-visible Save button. A button "Save" appears at the bottom only after something was changed.
- Saving shows a message "Success" / "The settings were successfully updated."

## 1. Conflicts: old test cases

| ID | Old document says | App shows |
|---|---|---|
| T001 | "The heading 'General Settings' is shown and the browser tab is titled 'General Settings - Settings | Vikunja'." | Tab title matches. No heading "General Settings" is shown on the page, only the menu entry. |
| T003 | Unticking "Send me a summary of my undone overdue tasks every day": "The field 'Overdue tasks reminder email time' stays visible but is greyed out and cannot be edited." | The field "Overdue tasks reminder email time" disappears. |
| T006 | "A message 'Success' with the text 'The settings were successfully saved.'" | Title "Success", text "The settings were successfully updated." |
| T009 | After saving "QA Tester": "the user menu button in the top bar still shows the username." | The top bar button shows the name ("QA" in my run, which used a 2-character name), not the username. The greeting does end with the name ("Welcome back, QA"). |
| T012 | Empty "My Name", Save: "An error message asks for a name and the settings are not saved." | Saving works: "Success" / "The settings were successfully updated." The greeting falls back to the username afterwards. |
| T015 | Quick Add Magic Mode option 'Trello' can be chosen and saved. | There is no 'Trello' option. Options: 'Disabled', 'Vikunja', 'Todoist'. |
| T017 | After unticking 'Show last viewed projects on the overview page' and saving: "the section 'Last viewed' is gone ... and the greeting at the top is gone as well." | Section "Last viewed" is gone, but the greeting ("Welcome back, qa-tester1") is still there. |
| T020 | Section heading "reads 'Appearance and Behavior'." | The heading reads "Appearance & Behavior". |
| T023 | With default view Kanban, older projects "still open on their List view." | An existing project (Inbox, created before the change) opens on Kanban at once (`/projects/2` redirected to `/projects/2/8`). |
| T024 | Greeting with empty name: "for example 'Good afternoon, labuser'". | The greeting is "Welcome back, qa-tester1". The username at the end matches, the "Good afternoon" wording does not. |
| T026 | Kanban opens, "and the view tabs 'List', 'Gantt' and 'Table' are hidden for that project." (checked on my own project `/projects/2`, because `/projects/1` is not mine) | Kanban opens, but the tabs "List", "Gantt", "Table" and "Kanban" are all still shown. |
| T028 | The option 'DD.MM.YYYY' exists. | There is no 'DD.MM.YYYY'. Options: 'Relative (e.g. 3 days ago)', 'MM-DD-YYYY', 'DD-MM-YYYY', 'YYYY-MM-DD', 'MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY/MM/DD', 'December 19, 2026 at 06:23', 'Saturday, December 19, 2026 at 06:23'. |
| T031 | After unticking and saving, 'Last viewed' "is still shown until you log out and log in again." | It is gone right away on the next visit of the Overview page, no new login needed. |
| T033 | Label "'Time Zone'". | The label is "Time zone" (lower-case z). The other three labels match. |
| T035 | Unticking the summary: the time field disappears "and the checkbox 'Send me reminders for tasks via email' disappears with it." | The time field disappears, but 'Send me reminders for tasks via email' stays. |
| T037 | The checkbox 'Always show task count on Kanban buckets' "is ticked." | It is not ticked (default off). |
| T039 | "The first option is 'Relative (e.g. 3 days ago)' and the selected option is 'MM-DD-YYYY'." | First option matches, but the selected option is 'Relative (e.g. 3 days ago)'. |

## 2. Conflicts: user manual

| Section | Manual says | App shows |
|---|---|---|
| §3 Your name | "The field "My Name" must be filled in and needs at least three characters." | Not required and no minimum. "QA" (2 characters) and an empty name were both saved with "Success". |
| §4 Default view | "After you save a new default view you have to log out and log in again before it is used." | It is used at once. After Save and a page load, `/projects/2` opened on Kanban without a new login. |
| §6 Overdue reminders | 'The field "Overdue tasks reminder email time" is always shown below it, whether the checkbox is ticked or not' | The field is shown only while "Send me a summary of my undone overdue tasks every day" is ticked. |
| §8 Appearance | "Quick Add Magic Mode" can be "Disabled", "Vikunja", "Todoist" or "Trello". | No "Trello". Options: "Disabled", "Vikunja", "Todoist". |

## 3. Checked and still true

Old test cases (all steps followed on the screen):
- T002 section order: Personal Information, Projects & Tasks, Localization, Appearance & Behavior, Privacy.
- T004 Default view options: First View, List, Gantt, Table, Kanban.
- T005 Minimum visible task priority: Low, Medium, High, Urgent, DO NOW.
- T007 Week starts on: Sunday to Saturday, Sunday first.
- T008 Date display format: nine options, first "Relative (e.g. 3 days ago)", second "MM-DD-YYYY", last two long dates.
- T010 Color Scheme: Light, System, Dark.
- T011 Quick Add Magic Mode: Disabled, Vikunja, Todoist.
- T013 Default task relation type: ten options in the stated order.
- T014 Reminder presets: On the due date, 2 hours before Due Date, 1 day before Due Date, 3 days before Due Date, 1 week before Due Date, 30 days before Due Date, Custom.
- T016 and T019 hint texts (exact).
- T018 two privacy checkboxes (exact).
- T021 Default project shows "Inbox".
- T022 Language list (starts Čeština, Dansk; contains Deutsch, English, Français; English selected).
- T025 With the count option on and saved, the empty Kanban buckets show "To-Do | 0", "Doing | 0", "Done | 0".
- T027 The saved name is still in "My Name" after leaving and reopening the page.
- T029 Default view still "Kanban" after reload.
- T030 Checkbox order: sound, special logos, task count.
- T032 With the summary ticked, "Overdue tasks reminder email time" is shown below the checkboxes.
- T034 With the count option off and saved, bucket headers show no number.
- T036 Settings menu contains "General Settings", "Export your Vikunja data", "Import from other services" (plus other entries).
- T038 Default task relation type is "Related Task".
- T040 "Background brightness" comes after "Always show task count on Kanban buckets".

Manual:
- §1 Path: user menu has "Settings"; the menu has "General Settings"; the five section names match.
- §2 Message text "The settings were successfully updated." (the old test case T006 is the one that is wrong).
- §3 The name is shown in the greeting and in the top-bar user menu.
- §4 The five options of "Default view".
- §5 Unticking "Show last viewed projects on the overview page" and saving removes "Last viewed"; ticking it brings it back.
- §7 "Language", "Time zone", "Week starts on" (Sunday to Saturday), "Date display format" with a relative format and "YYYY-MM-DD".
- §8 "Color Scheme" has "Light", "System", "Dark".
- §9 Buckets without limit show no count; with "Always show task count on Kanban buckets" ticked they show the number.

## 4. Not checked

- Greeting wording at other times of day (T024, T009): only tested at about 06:24 (app clock). The greeting seen was "Welcome back, …"; I did not test whether it changes.
- T001/§1 click path through the user menu: I saw the menu entry "Settings" (`/user/settings`) and the "General Settings" menu item, but opened the page by URL.
- Whether the overdue summary e-mail is really sent (§6): no mail access.
- Whether the set due/reminder time, time zone, or date format are applied "for all dates" (T028 only relevant because the option is missing).

## 5. Test data left behind

- User `qa-tester1` (e-mail `qa-tester1@example.com`, password `qa-Passw0rd-12345`) and its default project "Inbox" (created automatically) could **not** be removed. I requested deletion under "Delete your Vikunja Account" ("Success – The request was successful. You'll receive an email with further instructions."), but deletion needs a confirmation link sent by e-mail that I cannot open. Please delete this user manually.
- Its settings were changed (default view Kanban, name empty again); no other records were created.
- No changes were saved on the existing account.
