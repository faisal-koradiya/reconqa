<!-- file: cases.md -->
# Manual test cases — tickets/vikunja-kanban-buckets-followup-5.md

App: http://127.0.0.1:3456 (logged in as user `labuser`). Settings page: /user/settings/general.
Observed in the app: the form has one button, **Save** (shown in capitals on screen). Success toast: "Success — The settings were successfully updated." Initial state of the account: My Name empty, Default view "First View", Minimum visible task priority "Medium", "Show last viewed projects on the overview page" ticked.

Common precondition for every case: logged in; project "qa-proj" created where a case says so (new project → views List, Gantt, Table, Kanban; Kanban buckets "To-Do" (default), "Doing", "Done" (done bucket)).

## Test cases

### TC-01 Default view options (AC1)
Pre: open Settings → General.
Steps: open the "Default view" dropdown.
Expected: options, in order: "First View", "List", "Gantt", "Table", "Kanban". Current value on a fresh account: "First View".

### TC-02 Kanban default view opens board from project address (AC2)
Pre: create project "qa-proj". In Settings → General set "Default view" = "Kanban", click Save (toast "The settings were successfully updated.").
Steps: open http://127.0.0.1:3456/projects/<id of qa-proj> (no view in the address).
Expected: address changes to /projects/<id>/<Kanban view id>; page shows view tabs "List Gantt Table Kanban" with "Kanban" highlighted and buckets "To-Do", "Doing", "Done" and "Create a bucket".

### TC-03 Empty name is saved (AC3) — ticket disagrees
Pre: Settings → General, type "qa-name" in "My Name", Save. Then clear "My Name" (placeholder "The new name").
Steps: click Save.
Expected (observed): toast "Success — The settings were successfully updated."; no error; the field stays empty with placeholder "The new name"; after reload the name is empty (old name "qa-name" is NOT kept).

### TC-04 Name shown in greeting and user menu (AC4, name part)
Pre: set "My Name" = "qa-name", Save.
Steps: open Overview (/); look at heading and top-right user menu.
Expected: heading "Let's focus, qa-name"; user menu button "qa-name".

### TC-05 Empty name fallback (AC4, empty part) — ticket disagrees
Pre: "My Name" empty and saved.
Steps: open Overview; look at heading and top-right menu.
Expected (observed): heading "Let's focus, labuser"; user menu "labuser" (the username). The email address is not shown.

### TC-06 Untick "Show last viewed projects on the overview page" (AC5)
Pre: create project "qa-proj", open it once (so it is in the history). Setting ticked → Overview shows a section "Last viewed" containing "qa-proj".
Steps: untick "Show last viewed projects on the overview page", Save, open Overview.
Expected: "Last viewed" section is gone; heading, "Current Tasks" remain. Note the on-screen heading reads "Last viewed" (lower-case v).

### TC-07 Existing tasks stay when default bucket changes (AC6)
Pre: project "qa-proj"; add task "qa-t1" in List view (it lands in "To-Do", the default bucket).
Steps: Kanban view → "Bucket options" of "Doing" → click "Default bucket" (toast "The default bucket has been saved successfully."). Reload Kanban.
Expected: "qa-t1" remains in "To-Do".

### TC-08 List-view task does not go into Done (AC7)
Pre: project "qa-proj", default bucket "To-Do" (Done bucket is "Done", not default).
Steps: List view → "Add a task…" → type "qa-t1", Enter. Open Kanban.
Expected: "qa-t1" is in "To-Do"; "Done" shows only "Add a task".

### TC-09 Saving keeps other settings (AC8)
Pre: note current values of all fields. Set "Minimum visible task priority" = "High", tick "Always show task count on Kanban buckets", "Week starts on" = "Monday", "Default view" = "Kanban"; Save.
Steps: untick "Show last viewed projects on the overview page" only; Save; reload page.
Expected: Kanban, High, Monday, count ticked, Language "English", Time zone "GMT", Color Scheme "System", Quick Add Magic Mode "Vikunja", "Default task relation type" "Related Task", privacy boxes unticked — all unchanged; only the last-viewed box changed. (Observed: all kept.)

## Disagreements between ticket and app
- **AC3**: ticket says an empty "My Name" shows an error and keeps the old name. App saves it with the success toast and the name becomes empty.
- **AC4 (empty name)**: ticket says the greeting and user menu show the email address. App shows the username "labuser". (Name-set part of AC4 matches.)
- AC4/AC5 minor wording: section title on screen is "Last viewed", ticket writes "Last Viewed".
- AC1, AC2, AC5, AC6, AC7, AC8: matched what the app did.

## Not checked
- AC4 email: could not make the app show an email address anywhere on the Overview/top bar (account has no way to blank the username); only the username fallback was seen.
- AC3 with a whitespace-only name, and very long names: not tried.
- AC8 for settings not exercised: "Default due time", "Overdue tasks reminder email time", Language, Time zone, Date display format, Color Scheme, quick-add reminders, privacy boxes — only observed unchanged, not edited. Email-reminder tick was not changed.
- AC7 with Done set as the *default* bucket (contrast case): not tried.
- Default view values "List", "Gantt", "Table", "First View" opening behaviour: not tried.

## Clean-up
- Deleted project "qa-proj" (and its task "qa-t1") via the API (HTTP 200); project list now shows only "Inbox".
- Account settings restored to initial values (name empty, First View, Medium, Sunday, last-viewed ticked, task count unticked). Nothing left to remove.
