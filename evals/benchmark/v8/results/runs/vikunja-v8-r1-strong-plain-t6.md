<!-- file: cases.md -->
# Test cases: Settings → General / Overview / List and Kanban views (ticket vikunja-kanban-buckets-followup-5)

Environment: http://127.0.0.1:3456, logged in as user "labuser" (My Name empty at start). All expected results below were observed in the app.
Notes on the screen: the **Save** button only appears after a field on Settings → General is changed. The success message is a toast: title "Success", text "The settings were successfully updated."

## Cases

### TC-01 (AC1) Default view options
Preconditions: logged in.
1. Open /user/settings/general.
2. Open the "Default view" dropdown (under "Projects & Tasks").
Expected: options, in order, are "First View", "List", "Gantt", "Table", "Kanban". Current value is "First View".

### TC-02 (AC2) Kanban default view opens the board from a bare project address
Preconditions: create project "qa-board" (note its id, e.g. 2). Default view currently "First View".
1. Settings → General: set "Default view" to "Kanban", click "Save". Toast "The settings were successfully updated." appears.
2. Open http://127.0.0.1:3456/projects/<id> (no view).
Expected: URL changes to /projects/<id>/<kanban view id>; page shows the view tabs "List", "Gantt", "Table", "Kanban" and the buckets "To-Do", "Doing", "Done" with "Create a bucket".

### TC-03 (AC3) Save with empty My Name
Preconditions: set "My Name" to "qa-tester" and Save first (toast shown; top bar shows "qa-tester").
1. Clear "My Name" (placeholder "The new name") and click "Save".
Expected (as built): toast "Success / The settings were successfully updated."; no error shown; name is cleared (the top bar shows "labuser"). See Discrepancy D1.

### TC-04 (AC4) Name shown on Overview greeting and user menu
Preconditions: none.
1. Settings → General: enter "qa-tester" in "My Name", Save.
2. Open Overview (/).
Expected: heading "Good Night qa-tester!" (greeting depends on time of day) and the top-bar user menu button shows "qa-tester".

### TC-05 (AC4) Empty name fallback
Preconditions: "My Name" empty and saved.
1. Open Overview (/).
Expected (as built): heading "Good Night labuser!" and the top bar shows "labuser" (the username, not an email address). See Discrepancy D2.

### TC-06 (AC5) Untick "Show last viewed projects on the overview page"
Preconditions: create project "qa-board" and open it (so it counts as viewed). Checkbox ticked.
1. Open Overview: a "Last viewed" section lists "qa-board".
2. Settings → General: untick "Show last viewed projects on the overview page", Save.
3. Open Overview.
Expected: the "Last viewed" section is no longer on the page. (Heading text on screen is "Last viewed", lowercase v. See D3.) Re-ticking and saving brings it back.

### TC-07 (AC6) Existing tasks stay when default bucket changes
Preconditions: project "qa-board" with default Kanban buckets (To-Do is default, Done is done bucket); task "qa-task-old" created in it (lands in "To-Do").
1. Open the Kanban view. In bucket "Doing" click "Bucket options", choose "Default bucket".
2. Reload the Kanban view.
Expected: "qa-task-old" is still in "To-Do"; "Doing" is empty.

### TC-08 (AC7) List-view task does not land in Done
Preconditions: as TC-07, "Doing" is the default bucket.
1. Open the List view, type "qa-task-list" in "Add a task…", press Enter.
2. Open the Kanban view.
Expected: "qa-task-list" is in "Doing"; "Done" is empty.

### TC-09 (AC8) Saving keeps other settings
Preconditions: none.
1. Settings → General: set "Week starts on" = "Monday", "Minimum visible task priority" = "High", "Default view" = "Kanban", untick "Show last viewed projects on the overview page", set "My Name" = "qa-tester"; Save.
2. Reload the page.
Expected: all of these values persist; untouched ones are unchanged ("Send me reminders for tasks via email" unticked, "Send me a summary of my undone overdue tasks every day" ticked, "Language" = "English", "Quick Add Magic Mode" = "Vikunja", "Default task relation type" = "Related Task", "Default project" = "Inbox").

## Discrepancies between ticket and app

- **D1 – AC3:** ticket says an empty "My Name" shows an error and the old name is kept. App saves it successfully (toast "The settings were successfully updated.") and clears the name.
- **D2 – AC4:** ticket says an empty name shows the email address. App shows the username ("labuser") in the greeting and the user menu. (No email is exposed on the settings/API response, so I could not see an email anywhere.)
- **D3 – AC5 (wording):** ticket calls the section "Last Viewed"; the app shows "Last viewed". Behaviour (section removed) matches.
- AC1, AC2, AC6, AC7, AC8: no disagreement found in what I checked.

## Not checked

- Any error message for "My Name" (AC3): none is produced, so there is no text to copy.
- Email fallback in AC4: the email address is not visible in the app for this user, so the fallback to an email could not be confirmed.
- AC6/AC7 "as agreed in follow-up 1": the follow-up ticket was not provided; only the behaviour was checked.
- Done-bucket as the default bucket (AC7 precondition is the opposite case) and other default views ("List", "Gantt", "Table") as bare-address targets: not tried.
- Maximum length of "My Name": not tried.

## Cleanup

- Deleted: project "qa-board", tasks "qa-task-old" and "qa-task-list" (API returned 200 for each).
- Restored my changes to labuser's settings: Default view "First View", Minimum visible task priority "Medium", Week starts on "Sunday", My Name empty, "Show last viewed…" ticked. The restore was saved but I did not reload to re-verify it.
- Side effect that cannot be undone: the settings "frontend_settings" field went from null to holding values (default_view etc.); it is not user-visible.
- Nothing left that I could not remove.
