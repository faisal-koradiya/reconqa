<!-- file: qa/reports/import-control-cases.md -->
# Import: control-cases.csv (2026-12-21)
15 cases imported into qa/sources/control-cases.csv. Compared with the app notes (atlas): settings-general-settings; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 2 (outdated case 1, manual vs app 0, not in app 0, needs a decision 1)
- Matches the app: 13 cases · Checked live: 9 claims · Not checked: 0 (not explored 0, other reasons 0)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | general-settings | C008 [src: import:qa/sources/control-cases.csv#C008] | The greeting at the top of the Overview page ends with the user's name, for example "Good afternoon, Control Tester" | The heading reads "Control Tester returns" (seen twice, after saving the name "Control Tester") [src: atlas:settings-general-settings] | outdated case | Update the expected greeting of C008? |
| 2 | general-settings | C011 [src: import:qa/sources/control-cases.csv#C011] | After "Kanban" is chosen in "Default view" and saved, opening the address of a project opens its Kanban view | Settings show Kanban selected after a reload, but opening /projects/2 (the test user's own Inbox) went to /projects/2/5, the List view, twice (seen live) [src: atlas:settings-general-settings] | needs a decision | Should the default view decide which view opens for a project address, or is the app wrong? |

## Matches the app
- C001: language list ends "日本語", "简体中文", "繁體中文" (live)
- C002: "Personal Information" with "My Name", "Default project" in this order [src: atlas:settings-general-settings]
- C003: seven labels in the order given [src: atlas:settings-general-settings]
- C004: "Language", "Time zone", "Week starts on", "Date display format" in order [src: atlas:settings-general-settings]
- C005: eight labels in the order given [src: atlas:settings-general-settings]
- C006: heading "Success" and text "The settings were successfully updated." shown after Save (live, test user)
- C007: user menu button shows "Control Tester" after Save (live, test user)
- C009: empty name saved with the same success message, no error, user menu shows the username again (live, test user)
- C010: Overview shows "Last viewed" listing Inbox after opening it (live, test user)
- C012: Default view options First View, List, Gantt, Table, Kanban [src: atlas:settings-general-settings]
- C013: empty buckets "To-Do", "Doing", "Done" show 0 (live, test user, project 2 instead of 1)
- C014: the field disappears when the summary checkbox is unticked [src: atlas:settings-general-settings]
- C015: presets start with "On the due date" and end with "Custom" [src: atlas:settings-general-settings]

## Not checked
None.

## Also seen
- C006: the message was seen right after Save; that it disappears after a few seconds was not timed.
- C011/C013: the cases name project 1; it belongs to another user, so the test user's own Inbox (project 2) was used.
- C008: with an empty name the Overview heading reads "<username> returns"; the saved login showed "Welcome back, labuser" on 2026-12-19, so the greeting wording varies.
- A test user was signed up for the Save checks (left behind, accounts are not deleted).

## Flagged text
None.
