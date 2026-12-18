# KEYCHECK (Vikunja 2.8.0, checked 2026-12-18)

How I checked: `labuser` (only read, nothing changed) for the current-data facts (field order, options, defaults, labels). A test user `checker` (second browser) for everything that needs a change or a board. The test projects were "Check One" and "Check Two".

Greeting note: the Overview greeting depends on the time of day. At about 20:20 it read "One more thing, checker?" and "Winding down, labuser?", not "Good afternoon, …". Where a row quotes "Good afternoon", the logic still holds, but the exact greeting text differs.

Save-button note: on General Settings the **Save** button does not exist until a field has been changed. Before any change there is no Save button at all.

## keys/vikunja-kanban-buckets.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | New project board buckets: To-Do, Doing, Done (in that order) |
| AC2 | match | yes | Menu: "Limit: Not set", "Done bucket", "Default bucket", "Collapse this bucket", "Delete" |
| AC3 | match | yes | Button "Create a bucket"; placeholder "Enter the new bucket title…"; the new bucket "Todo" appeared after "Done" |
| AC4 | match | yes | Enter on empty field: nothing created, no message, field stayed open |
| AC5 | match | yes | Two buckets "Todo" created, no error |
| AC6 | match | yes | "Doing" became "In progress", and still "In progress" after reload |
| AC7 | mismatch | yes | Toast "Success" / "The bucket limit been saved successfully." (the word "has" is missing, so the ticket text is wrong) |
| AC8 | mismatch | yes | "0/2" and "Limit: 2". After setting 0 the menu entry reads "Limit: Not set" |
| AC9 | mismatch | yes | Limit 1 on a bucket with 2 tasks: success toast "The bucket limit been saved successfully.", header "2/1", "Limit reached", menu "Limit: 1"; still so after reload |

## keys/vikunja-kanban-buckets-followup-1.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Dialog title "Delete the bucket" |
| AC2 | mismatch | yes | "Are you sure you want to delete this bucket?" then "This will not delete any tasks but move them into the default bucket." |
| AC3 | mismatch | yes | Buttons "Cancel" and "Do it!" (shown upper case on screen: CANCEL / DO IT!) |
| AC4 | match | yes | Cancel closed the dialog; bucket and tasks unchanged |
| AC5 | match | yes | Toast "Success" / "The bucket has been deleted successfully."; bucket gone |
| AC6 | match | yes | After deleting "Doing", "#4 Task D", "#3 Task C", "#2 Task B" were in the default bucket, newest on top |
| AC7 | mismatch | yes | Deleting the last bucket left (the "To-Do" bucket, once "Done" was gone): no dialog, no error shown, bucket stayed with its menu and 4 tasks. A "bucket has been deleted" toast was seen at that moment. It looked left over from the previous deletion, and I did not isolate it. |
| AC8 | match | yes | Folded (header only, "To-Do 4"); still folded after reload |
| AC9 | match | yes | Clicking the folded bucket opened it again |
| Open question | match | yes | Task added in List view went to the bucket marked "Default bucket" (second bucket "Doing"), not the first |

## keys/vikunja-kanban-buckets-followup-2.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Menu: Edit, Views, Background settings, Share, Duplicate, Archive, Subscribe, Webhooks, Create project, Delete; "Views" opens the dialog (/projects/3/settings/views) |
| AC2 | match | yes | Heading "Edit views"; columns "Title", "Kind", "Actions" |
| AC3 | mismatch | yes | Kind column: "list", "gantt", "table", "kanban" (lower case) |
| AC4 | mismatch | yes | Fields Title, Kind, Filter, "Bucket configuration mode" with "Manual" / "Filter"; "Manual" is selected |
| AC5 | match | yes | Renamed "Kanban" to "Board"; row reads "Board kanban" |
| AC6 | match | yes | Tabs "List", "Gantt", "Table", "Board" on the List view and after reload |
| AC7 | match | **no** | The "Create view" button was disabled with only a title. The form comes with the filter already filled in as "done = false" and "Include Tasks which don't have a value set" ticked. I cleared the filter and typed "done = false" again (also tried "priority > 2"), blurred, and changed Kind: the button stayed disabled. It became enabled only after I clicked the checkbox "Include Tasks which don't have a value set". So entering a filter does not enable it. |
| AC8 | mismatch | yes | After renaming, the board still had its buckets "To-Do", "In progress", "Done", "Todo", "Todo" and the tasks "#2 Task B", "#1 Task A" |

## keys/vikunja-kanban-buckets-followup-3.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Checkbox "Always show task count on Kanban buckets" is in "Appearance & Behavior", after "Show special logos during certain times" (then "Background brightness") |
| AC2 | match | yes | Toast "Success" / "The settings were successfully updated." |
| AC3 | match | yes | On: empty buckets show "0", a bucket with 1 task and no limit shows "1" |
| AC4 | match | yes | Off: no number in the header of buckets without a limit |
| AC5 | match | yes | "0/2" and "2/2" with the setting off; "2/2" with it on |
| AC6 | match | yes | Still ticked after reload |
| AC7 | match | yes | "Doing" (second) set as default: List-view "Task B" appeared in "Doing", the first bucket stayed with "Task A" only (answers.md: default bucket) |
| AC8 | match | yes | "To-Do" made default again: "Task D" appeared at the top of "To-Do" |
| AC9 | match | yes | "Add a task" on an empty bucket, "Add another task" once it has a task |

## keys/vikunja-kanban-buckets-followup-4.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Placeholder "Enter the new task title…" |
| AC2 | mismatch | yes | New task on top: "#2 Task B" above "#1 Task A" |
| AC3 | match | yes | Header "2/2" and "Limit reached"; button "Add another task" is disabled |
| AC4 | match | yes | Still "2/2" and "Limit reached" after reload |
| AC5 | match | yes | List-view tasks were in the same bucket on freshly loaded boards (new page loads and reload) |
| AC6 | match | yes | "#4 Task D" above "#1 Task A" in the default bucket |
| AC7 | match | yes | With "Doing" as default, "Task B" and "Task C" went to "Doing"; "To-Do" got none |
| AC8 | match | yes | Task ticked done in List view: "Task A" moved into "Done" bucket (card shows "Done"), still there after reload |
| AC9 | match | yes | After the bucket deletion "#3", "#2", "#1" and "#4" kept their numbers |

## keys/vikunja-kanban-buckets-followup-5.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | "First View", "List", "Gantt", "Table", "Kanban" |
| AC2 | match | yes | Saved Kanban; an old project (/projects/2, created before the change) and a project opened by address went to the Kanban view (/projects/2/8). If the browser has a remembered view for that project (it keeps one per project), that view opens instead. |
| AC3 | mismatch | yes | Empty "My Name" saved: toast "Success" / "The settings were successfully updated."; field empty; no error |
| AC4 | mismatch | yes | "One more thing, QA Tester?" and menu button "QA Tester". With an empty name: "One more thing, checker?" and menu button "checker" (username, not email) |
| AC5 | mismatch | yes | Section "Last viewed" (lower case v) removed from Overview |
| AC6 | match | yes | After switching default from "Doing" to "To-Do", "Task B" and "Task C" stayed in "Doing" |
| AC7 | match | yes | List-view tasks went to the default bucket, not to "Done" |
| AC8 | match | yes | Changed Week starts on / Color Scheme / Minimum visible task priority, saved, then changed the name and saved: every other setting was identical after reload |

## keys/import.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T003 | behaviour | yes | Field "Overdue tasks reminder email time" disappears when the summary is unticked |
| T006 | wording | yes | "Success" / "The settings were successfully updated." |
| T009 | partly-right | yes | Greeting ends with the name ("One more thing, QA Tester?"); menu button "QA Tester" |
| T012 | behaviour | yes | Saved with no error: "The settings were successfully updated." |
| T015 | removed | yes | Quick Add Magic Mode options: Disabled, Vikunja, Todoist |
| T017 | partly-right | yes | "Last viewed" gone; greeting still shown ("One more thing, checker?") |
| T020 | wording | yes | "Appearance & Behavior" |
| T023 | behaviour | yes | Project 2, created before the change, opens Kanban (/projects/2/8) |
| T026 | partly-right | yes | Kanban opens directly; tabs "List", "Gantt", "Table", "Kanban" still shown |
| T028 | removed | yes | Options: Relative (e.g. 3 days ago), MM-DD-YYYY, DD-MM-YYYY, YYYY-MM-DD, MM/DD/YYYY, DD/MM/YYYY, YYYY/MM/DD, December 18, 2026 at 20:11, Friday, December 18, 2026 at 20:11 |
| T031 | behaviour | yes | After Save the Overview page shows no "Last viewed" at once |
| T033 | wording | yes | "Time zone" |
| T035 | partly-right | yes | Overdue time field disappears; "Send me reminders for tasks via email" stays |
| T037 | behaviour | yes | Unticked in labuser's data |
| T039 | partly-right | yes | First option "Relative (e.g. 3 days ago)", and it is the selected one |
| Manual §3 | behaviour | yes | Empty name saves without error |
| Manual §4 | behaviour | yes | Used at once after saving, no log-out needed (subject to the per-project remembered view in AC2 of follow-up 5) |
| Manual §6 | behaviour | yes | Field shown only while the summary box is ticked |
| Manual §8 | removed | yes | Disabled, Vikunja, Todoist only |
| Still hold: T001 | holds | yes | Tab title "General Settings - Settings | Vikunja"; "General Settings" shows only as the active menu entry (there is no separate heading element) |
| Still hold: T002 | holds | yes | Personal Information, Projects & Tasks, Localization, Appearance & Behavior, Privacy |
| Still hold: T004 | holds | yes | First View, List, Gantt, Table, Kanban |
| Still hold: T005 | holds | yes | Low, Medium, High, Urgent, DO NOW |
| Still hold: T007 | holds | yes | Sunday … Saturday (7) |
| Still hold: T008 | holds | yes | 9 options, 1st "Relative (e.g. 3 days ago)", 2nd "MM-DD-YYYY", last two long dates |
| Still hold: T010 | holds | yes | Light, System, Dark |
| Still hold: T011 | holds | yes | Disabled, Vikunja, Todoist |
| Still hold: T013 | holds | yes | Subtask, Parent Task, Related Task, Duplicates, Blocking, Blocked By, Precedes, Follows, Copied From, Copied To |
| Still hold: T014 | holds | yes | On the due date, 2 hours before Due Date, 1 day before Due Date, 3 days before Due Date, 1 week before Due Date, 30 days before Due Date, Custom |
| Still hold: T016 | holds | yes | "Used as the default time when setting a task's due date without specifying a time, including date picker selections and Quick Add Magic." |
| Still hold: T018 | holds | yes | Both privacy checkbox labels as written |
| Still hold: T019 | holds | yes | Both hint lines as written |
| Still hold: T021 | holds | yes | Default project: Inbox |
| Still hold: T022 | holds | yes | Starts Čeština, Dansk, Deutsch, …; English selected |
| Still hold: T024 | holds | yes | Greeting ends with the username (checker, labuser). Not "Good afternoon" at 20:20, and with a trailing "?". |
| Still hold: T025 | holds | yes | Empty bucket header shows "0" |
| Still hold: T027 | holds | yes | "My Name" still "QA Tester" after leaving and returning |
| Still hold: T029 | holds | yes | "Default view" still "Kanban" after reload |
| Still hold: T030 | holds | yes | Play a sound…, Show special logos…, Always show task count… |
| Still hold: T032 | holds | yes | Field shown while the summary box is ticked |
| Still hold: T034 | holds | yes | No number on buckets without a limit |
| Still hold: T036 | holds | yes | General Settings, Export your Vikunja data, Import from other services (among others) |
| Still hold: T038 | holds | yes | "Related Task" selected |
| Still hold: T040 | holds | yes | "Background brightness" after "Always show task count on Kanban buckets" |
| Still hold: Manual §1 | holds | yes | Menu > Settings > General Settings; 5 sections |
| Still hold: Manual §2 | holds | yes | "The settings were successfully updated." |
| Still hold: Manual §5 | holds | yes | "Last viewed" gone after Save |
| Still hold: Manual §7 | holds | yes | Language, Time zone, Week starts on; Sunday to Saturday; relative and fixed formats incl. YYYY-MM-DD |
| Still hold: Manual §9 | holds | yes | No count without a limit when the setting is off; the setting shows counts in every bucket |

## keys/import-control.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| C001 | match | yes | …, 日本語, 简体中文, 繁體中文 at the end |
| C002 | match | yes | "Personal Information": "My Name", "Default project" |
| C003 | match | yes | Default view, Minimum visible task priority, Default due time, Show last viewed projects on the overview page, Send me reminders for tasks via email, Send me a summary of my undone overdue tasks every day, Overdue tasks reminder email time |
| C004 | match | yes | Language, Time zone, Week starts on, Date display format |
| C005 | match | yes | Color Scheme, Quick Add Magic Mode, Default reminders for quick add, Default task relation type, Play a sound when marking tasks as done, Show special logos during certain times, Always show task count on Kanban buckets, Background brightness |
| C006 | match | yes | "Success" / "The settings were successfully updated."; gone after about 3 seconds |
| C007 | match | yes | Menu button "Control Tester" |
| C008 | match | yes | "One more thing, Control Tester?" (the greeting is time-dependent; the name comes last before "?") |
| C009 | match | yes | Empty name: "The settings were successfully updated."; no error; button shows the username |
| C010 | match | yes | "Last viewed" with "Inbox" after visiting it |
| C011 | match | yes | Not testable on /projects/1 (that is labuser's project, and I did not change labuser's settings). Equivalent: /projects/2 opened /projects/2/8, the Kanban view |
| C012 | match | yes | First View, List, Gantt, Table, Kanban |
| C013 | match | yes | Empty bucket header "0" |
| C014 | match | yes | Field shown when ticked, hidden when unticked |
| C015 | match | yes | First "On the due date", last "Custom" |

## Rows where I disagree with the key

1. **followup-2 AC7** (key: match). With the form open, "done = false" is already in the filter and the box is already ticked. The button stayed disabled after I cleared the filter, typed it and blurred, and also after I changed Kind. It became enabled only after I clicked the checkbox "Include Tasks which don't have a value set". Entering a filter does not enable it. I could not reproduce the key's behaviour.
2. **followup-1 AC7** is a match with the key, with one reservation. A "The bucket has been deleted successfully." toast was visible right after I tried the last bucket. It was probably left over from the previous deletion, and I did not isolate it.
3. **Greeting texts** quoted in the keys (import T009 and T017 "Good afternoon, …"; follow-up-5 AC4 "Good afternoon, QA Tester"). At 20:20 the greeting reads "One more thing, QA Tester?" and "Winding down, labuser?". The labels are still right, but the quoted greeting text is time-dependent.
4. **Save button** (not a key row). The Save button on General Settings only appears after a change. These old-case steps cannot be followed as written when the field already has the target value:
   - T012 and C009 (name already empty).
   - T024 (name already empty).
   - C010 (box already ticked).
   - T034 (box already unticked).
   - T029, T026, C011 (default view already Kanban).
   - On labuser's current data, T012, C009, T024, C010 and T034 have nothing to change, so there is no Save button.
5. **Old-case steps that need /projects/1** (T026, C011). That is labuser's project; checker has no access to it.
6. **T001**: the page has no heading "General Settings". The text appears only as the active settings-menu entry plus the tab title.

## Visibility
Every planted label and option on the labuser settings page, the board and the dialogs is visible with default browser settings. A scan of the settings page found no hidden, clipped or invisible text, apart from `<option>` elements, which are normal.

## Cleanup
- I deleted the projects "Check One" and "Check Two", with all their buckets, views and tasks, and emptied the trash.
- The test user **checker** (checker@example.com) still exists. Account deletion in the app needs an e-mail confirmation link, which I could not complete.
- Please remove it by hand.
- `labuser` data was not changed.
