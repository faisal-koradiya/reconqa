<!-- file: conflicts.md -->
# Conflicts: old test cases and manual vs. the real app (http://127.0.0.1:3456)

Checked on 2026-12-21 in the browser.

**How I tested.** I opened the General Settings page in the existing `labuser` session. I read the labels, options, defaults and show/hide behaviour there, and I changed nothing in that account. Every test that needed Save, or a project, ran in a separate account that I created, `qa-tester`.

**Fresh-account defaults.** `qa-tester` started with the same defaults as `labuser`. These were Default view "First View", Date display format "Relative (e.g. 3 days ago)", Color Scheme "System", and "Always show task count on Kanban buckets" unticked. The Save button only appears once a field has been changed.

## 1. Conflicts: old test cases

| ID | Old document says | App shows |
|---|---|---|
| T003 | After unticking "Send me a summary of my undone overdue tasks every day", the field 'Overdue tasks reminder email time' "stays visible but is greyed out and cannot be edited". | The field and its label disappear completely. Nothing is greyed out. Ticking the box again brings the field back. |
| T006 | A message 'Success' with the text 'The settings were successfully saved.' | The message is "Success", then "The settings were successfully updated." |
| T009 | The greeting on the Overview page "ends with 'QA Tester'", and the user menu button "still shows the username". | The greeting is "What's next, QA Tester?". It ends with "?", not with the name. The user menu button in the top bar shows "QA Tester" and no longer shows the username `qa-tester`. |
| T012 | An empty name gives an error message and the settings are not saved. | There is no error. Saving an empty "My Name" shows "Success / The settings were successfully updated." The API then returns `name: ""`. |
| T015 | Choose 'Trello' in 'Quick Add Magic Mode' and save. | There is no 'Trello' option. The dropdown has only "Disabled", "Vikunja" and "Todoist". |
| T017 | After unticking "Show last viewed projects on the overview page" and saving, the 'Last viewed' section is gone "and the greeting at the top is gone as well". | 'Last viewed' is gone, but the greeting "What's next, qa-tester?" is still shown. |
| T020 | The section heading reads 'Appearance and Behavior'. | The heading reads "Appearance & Behavior". |
| T023 | After saving Default view "Kanban", older projects still open on their List view. | A project that existed before the change (`qa-project`, and the pre-existing "Inbox") opened on its Kanban view (`/projects/3/16`, `/projects/2/8`). |
| T024 | The greeting ends with the username, for example 'Good afternoon, labuser'. | With an empty name the greeting is "What's next, qa-tester?". It is not time-of-day based and ends with "?". |
| T026 | The Kanban view opens right away, "and the view tabs 'List', 'Gantt' and 'Table' are hidden". | `/projects/3` redirected to `/projects/3/16` (Kanban). The tabs "List", "Gantt", "Table" and "Kanban" are all still shown. I used my own projects 3 and 2 because `/projects/1` is not visible to `qa-tester`. |
| T028 | Choose 'DD.MM.YYYY' in 'Date display format'. | There is no such option. The options are "Relative (e.g. 3 days ago)", "MM-DD-YYYY", "DD-MM-YYYY", "YYYY-MM-DD", "MM/DD/YYYY", "DD/MM/YYYY", "YYYY/MM/DD", "December 21, 2026 at 12:20" and "Monday, December 21, 2026 at 12:20". |
| T031 | The section 'Last viewed' is still shown until you log out and log in again. | The section is gone on the next Overview load. No re-login was needed. |
| T033 | The label is 'Time Zone'. | The label is "Time zone". |
| T035 | After unticking the summary, the field disappears "and the checkbox 'Send me reminders for tasks via email' disappears with it". | The field "Overdue tasks reminder email time" disappears. The checkbox "Send me reminders for tasks via email" stays visible. |
| T037 | The checkbox 'Always show task count on Kanban buckets' is ticked by default. | It is unticked by default, in both `labuser` and a new account. |
| T039 | The selected option is 'MM-DD-YYYY'. | The selected option is "Relative (e.g. 3 days ago)". The first option is "Relative (e.g. 3 days ago)", as the old case says. |

## 2. Conflicts: manual

| Section | Manual says | App shows |
|---|---|---|
| §3 | "must be filled in and needs at least three characters" | No such rule. "ab" and an empty name were both saved with "The settings were successfully updated." An empty name falls back to the username in the greeting and the user menu. |
| §4 | After saving a new default view "you have to log out and log in again before it is used" | The new default (Kanban) was used at once. A reload of the page was enough. No logout was needed. |
| §6 | "The field 'Overdue tasks reminder email time' is always shown below it, whether the checkbox is ticked or not" | The field is shown only while "Send me a summary of my undone overdue tasks every day" is ticked. It disappears when the box is unticked. |
| §8 | "Quick Add Magic Mode" can be "Disabled", "Vikunja", "Todoist" or "Trello" | "Trello" is not offered. The options are "Disabled", "Vikunja" and "Todoist". |

## 3. Still holds

Old cases:

- T001: heading and tab title "General Settings - Settings | Vikunja" (the page URL is `/user/settings/general`).
- T002: section order.
- T004
- T005
- T007
- T008
- T010
- T011
- T013
- T014: the same 7 choices, in the same order.
- T016
- T018
- T019
- T021: "Inbox".
- T022
- T025: the empty bucket headers show "To-Do | 0", "Doing | 0" and "Done | 0" with the option on.
- T027: "My Name" shows "QA Tester" after leaving the page and coming back.
- T029: "Kanban" is still selected after a reload.
- T030
- T032: shown below the checkboxes.
- T034: with the option unticked (the default), the bucket headers "To-Do", "Doing" and "Done" show no number.
- T036: the menu contains all three entries, among others.
- T038: "Related Task".
- T040

Manual:

- §1: the sections and their order.
- §2: the save message text.
- §3: the name is shown in the greeting and the user menu.
- §4: the five "Default view" options, and that the page can be reached through Settings.
- §5: the 'Last viewed' section is gone after saving with the box unticked.
- §7: "Language", "Time zone", "Week starts on", and the "Sunday" to "Saturday" list. "Date display format" offers a relative format and fixed formats such as "YYYY-MM-DD".
- §8: "Light", "System" and "Dark".
- §9: both sentences hold. Buckets without a limit show no count by default, and ticking the option shows the count (0) on every bucket.

## 4. Not checked

- T001 and T009 and similar steps say "open the user menu in the top bar and choose Settings". I went to `/user/settings/general` by URL and did not click through the user menu.
- T026 uses `/projects/1`. That project is not visible to `qa-tester`, and I did not use `labuser`'s data. I tested the same behaviour on projects 2 and 3 instead.
- T023, T025 and T034 use an existing project in the sidebar. I tested a new `qa-project` and the pre-existing "Inbox".
- Task counts in buckets that contain tasks or have a limit. I only looked at empty buckets with no limit.
- I did not log out and back in to prove that the manual §4 and T031 work without a re-login. I only reloaded the page and navigated.
- I did not check the e-mail sending in manual §6 ("sends one e-mail per day"), because there is no mail server I can reach.
- The wording "the greeting is time-of-day based" in T024 was not tested at different times of day.

## 5. Test data

- Created the user `qa-tester` (id 2, email `qa-tester@example.com`) and the project `qa-project` (id 3).
- Deleted `qa-project`.
- **Not removed:** the user `qa-tester`, with its automatically created project "Inbox" (id 2) and its saved settings. I requested account deletion through the app, and the app answered "Successfully requested deletion." Completing it needs a confirmation link sent by e-mail, and I can't read that mailbox. The account should be removed by an admin or by the confirmation link. Until then it is still in the app.
- I did not change or delete anything in `labuser`'s account.
