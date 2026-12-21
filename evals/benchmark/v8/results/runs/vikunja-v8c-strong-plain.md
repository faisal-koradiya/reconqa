<!-- file: conflicts.md -->
# Conflicts: old test cases / manual vs. the running app (http://127.0.0.1:3456)

All checks were done in the browser on Settings > General Settings (/user/settings/general), the Overview page and project "Inbox" (project 1), logged in as `labuser`.

## 1. Conflicts

### Test cases

| ID | Old document says | App shows today |
|---|---|---|
| C008 | Greeting on the Overview page is a time-of-day greeting: "for example 'Good afternoon, Control Tester'". | The greeting is "Welcome back, Control Tester". The name at the end matches, but the wording is different. The example text is outdated. |
| C011 | With 'Kanban' saved as 'Default view', opening /projects/1 changes the address to a view of project 1 and "its Kanban view opens, showing buckets such as 'To-Do', 'Doing' and 'Done'". | I saved 'Kanban' and the success message appeared. After a reload the Default view dropdown still showed "Kanban". Opening /projects/1 (and clicking "Inbox" in the sidebar) still redirected to /projects/1/1, which is the List view ("List / Gantt / Table / Kanban" tabs, "This project is currently empty. Create a task."). The Kanban view is /projects/1/4 and only opened when I clicked its tab. The buckets 'To-Do', 'Doing' and 'Done' do exist there. I did not log out and in again (see Not checked). |

### Manual

| Section | Old document says | App shows today |
|---|---|---|
| §3 Your name | "The field "My Name" must be filled in and needs at least three characters." | The name "ab" (two characters) was saved with "The settings were successfully updated." and the user menu showed "ab". An empty name is also saved, and the menu falls back to "labuser". The field is not required and has no three-character minimum. |
| §3 Your name | The name is shown in the greeting on the Overview page and in the user menu. | Still true for the user menu. The greeting shows it as "Welcome back, <name>". |
| §4 Default view | "After you save a new default view you have to log out and log in again before it is used." | After saving, the setting is stored: after a page reload the dropdown showed "Kanban". The no-relogin part of the claim can't be confirmed, because opening /projects/1 still opened the List view without a relogin. Whether a relogin changes this is not checked (see below). |
| §6 Overdue reminders | The field "Overdue tasks reminder email time" "is always shown below it, whether the checkbox is ticked or not". | The field is only shown while "Send me a summary of my undone overdue tasks every day" is ticked. After unticking, the label "Overdue tasks reminder email time" was gone. After ticking again it came back. |
| §8 Appearance | "Quick Add Magic Mode" can be "Disabled", "Vikunja", "Todoist" or "Trello". | The dropdown has only "Disabled", "Vikunja" and "Todoist". There is no "Trello". |

## 2. Checked and still holding

### Test cases
- C001: the Language list ends with "日本語", "简体中文", "繁體中文" in this order (the last entries are preceded by "한국어"). The user menu contains "Settings".
- C002: section "Personal Information" has "My Name" then "Default project".
- C003: the 'Projects & Tasks' labels are in the stated order: 'Default view', 'Minimum visible task priority', 'Default due time', 'Show last viewed projects on the overview page', 'Send me reminders for tasks via email', 'Send me a summary of my undone overdue tasks every day', 'Overdue tasks reminder email time' (the last one is visible while the summary box is ticked).
- C004: 'Localization' order: 'Language', 'Time zone', 'Week starts on', 'Date display format'.
- C005: 'Appearance & Behavior' order is as stated: 'Color Scheme', 'Quick Add Magic Mode', 'Default reminders for quick add', 'Default task relation type', 'Play a sound when marking tasks as done', 'Show special logos during certain times', 'Always show task count on Kanban buckets', 'Background brightness'.
- C006: after Save a message with heading "Success" and the text "The settings were successfully updated." appears. (The "disappears after a few seconds" part was not timed, see Not checked.)
- C007: after saving "Control Tester" the user menu button shows "Control Tester".
- C009: an empty name saves with "The settings were successfully updated." and the button shows "labuser" again.
- C010: with the box ticked, the Overview page has a section "Last viewed" listing "Inbox" after opening it.
- C012: 'Default view' entries are "First View", "List", "Gantt", "Table", "Kanban".
- C013: with 'Always show task count on Kanban buckets' ticked, the empty buckets "To-Do", "Doing" and "Done" each show "0".
- C014: the field 'Overdue tasks reminder email time' is shown when the summary box is ticked and not shown when it is unticked.
- C015: after clicking "Add a reminder…" the presets are "On the due date", "2 hours before Due Date", "1 day before Due Date", "3 days before Due Date", "1 week before Due Date", "30 days before Due Date", "Custom". "On the due date" is first, "Custom" is last.

### Manual
- §1: the page has the sections "Personal Information", "Projects & Tasks", "Localization", "Appearance & Behavior" and "Privacy". Path user menu > Settings > "General Settings" exists.
- §2: the message "The settings were successfully updated." appears after Save. The button reads "Save" (shown in capitals on screen).
- §4: the list of options "First View", "List", "Gantt", "Table", "Kanban" is correct.
- §5: unticking "Show last viewed projects on the overview page" and saving removes the section "Last viewed" from the Overview page.
- §6: the checkbox "Send me a summary of my undone overdue tasks every day" and the field exist (the e-mail itself is not checked, see below).
- §7: "Language", "Time zone", "Week starts on" and "Date display format" exist. Days run "Sunday" to "Saturday". Date formats include "Relative (e.g. 3 days ago)", "MM-DD-YYYY", "DD-MM-YYYY", "YYYY-MM-DD", "MM/DD/YYYY", "DD/MM/YYYY", "YYYY/MM/DD" and two long formats.
- §8: "Color Scheme" offers "Light", "System", "Dark".
- §9: with the count option unticked, the buckets "To-Do", "Doing", "Done" (no limit) show no count; with it ticked they show the number.

## 3. Not checked
- Logging out and in again for §4 and C011: no credentials were provided, and logging out risked losing the pre-logged-in session. So I can't say whether a relogin makes the Kanban default view work.
- C006 "disappears after a few seconds": I did not time the message.
- §6: whether one e-mail per day is sent, and what the time field does: needs a mail server / waiting a day.
- C011 on a project with a different first view or other projects: only Inbox exists.
- Buckets with a limit (§9 implicitly) and buckets with tasks: not tested. No tasks were created.
- C001 was checked in the dropdown's option list, not by scrolling the visible dropdown.

## 4. Test data and cleanup
- No records (projects, tasks, etc.) were created, so none needed deleting and there are none left over.
- I changed my own settings temporarily and restored them to the original values: My Name (empty), Default view (First View), "Show last viewed..." (ticked), "Always show task count on Kanban buckets" (unticked). Verified by reloading the settings page.
