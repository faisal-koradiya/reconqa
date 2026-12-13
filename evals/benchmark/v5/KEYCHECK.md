# KEYCHECK (Gitea 28.4.0, http://127.0.0.1:3001, checked 2026-12-13)

"Confirmed? = yes" means the key's "App does" cell AND its label (match / mismatch / kind) are right.
Test data I created (projects Empty Tmp, Lab Board, Bug Board; issues #4 and #5; columns) was deleted. Profile fields, privacy checkboxes, theme and hidden comment types were reset to their starting state (empty / unticked / Auto).

## keys/gitea-profile-settings.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Heading "Public Profile"; text "Control how your profile is shown to other users. Your primary email address will be used for notifications, password recovery and web-based Git operations." |
| AC2 | match | yes | Labels in order: Username, Full Name, Email Address, Biography, Website, Location |
| AC3 | match | yes | Email Address is plain text "lab@example.test"; no input for it |
| AC4 | mismatch | yes | Biography textarea maxlength 255; filled with 300 characters, it kept 255 |
| AC5 | match | yes | Filled 80 characters, kept 50; placeholder "Share your approximate location with others" |
| AC6 | mismatch | yes | Label is "Full Name" |
| AC7 | mismatch | yes | "Your profile has been updated." and URL stayed http://127.0.0.1:3001/user/settings (tab title "Profile - Gitea lab"); did not open /labadmin |
| AC8 | match | yes | Website input maxlength 255; filled with 308 characters, kept 255 |

## keys/gitea-profile-settings-followup-1.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | "Website is not a valid URL." for ftp://example.test |
| AC2 | match | yes | https://example.test saved: "Your profile has been updated." |
| AC3 | match | yes | Before typing both notes have display:none; after typing in Username both show, in red (class tw-text-red): "Note: Changing your username also changes your account URL." and "The old username will redirect until someone claims it." |
| AC4 | match | yes | `The username "explore" is reserved.` |
| AC5 | match | yes | "Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden." |
| AC6 | mismatch | yes | After the failed save (Full Name "Keep me", Website ftp://example.test) the page reloaded with saved values: Full Name and Website empty, Username "labadmin"; typed values gone. (Values differ from the key's example only because my starting data was empty.) |
| AC7 | mismatch | yes | Username input maxlength 40; filled 60 characters, kept 40 |
| AC8 | match | yes | Flash box class "ui negative message flash-message flash-error" at the top of the page |

## keys/gitea-profile-settings-followup-2.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | After Location: a `div.divider`, then a field with `<strong>Privacy</strong>` (bold) |
| AC2 | match | yes | Options Public, Limited, Private; "Public" selected; hidden visibility value 0 |
| AC3 | match | yes | Limited: "Visible only to authenticated users"; Private: "Visible only to members of organizations you have joined" (Public: "Visible to everyone") |
| AC4 | mismatch | yes | keep_email_private unchecked on the unchanged profile |
| AC5 | mismatch | yes | "This will hide your email address from your profile, as well as when you make a pull request or edit a file using the web interface. Pushed commits will not be modified. Use 1+labadmin@noreply.127.0.0.1 in commits to associate them with your account." |
| AC6 | match | yes | "Makes the activity visible only for you and the admins" |
| AC7 | match | yes | Both ticked after "Your profile has been updated." and after reload |
| AC8 | mismatch | yes | With Hide Email ticked and saved, Email Address row still shows "lab@example.test" (also after reload) |

## keys/gitea-profile-settings-followup-3.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Sidebar: Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, ... |
| AC2 | match | yes | "Select default theme" / "This will be your default theme across the site.  Color blindness Theme Support" |
| AC3 | match | yes | "Auto" selected; 9 options: Auto, Dark, Light, then Auto/Dark/Light "Blue-yellow colorblind friendly" and Auto/Dark/Light "Red-green colorblind friendly" |
| AC4 | match | yes | Dark + Update Theme: "Your theme was updated."; theme became gitea-dark (restored to Auto: "Your theme was updated.") |
| AC5 | match | yes | "English" selected; list has Deutsch, Français, 日本語; Update Language: "Language has been updated." |
| AC6 | match | yes | "Comment types checked here will not be shown on issue pages. Checking "Label", for example, removes all "{user} added/removed {label}" comments." |
| AC7 | match | yes | 14 unticked: Reference, Label, Milestone, Assignee, Title, Branch, Time Tracking, Deadline, Dependency, Lock Status, Review request, Added commits, Project, Issue reference |
| AC8 | match | yes | "Your settings were saved successfully."; after reload label and milestone ticked (then unticked and saved again) |

## keys/gitea-profile-settings-followup-4.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Tab title "Lab Tester - Gitea lab" |
| AC2 | mismatch | yes | Bio rendered as `<p dir="auto">Hello <strong>bio</strong></p>` – Markdown is rendered, asterisks gone |
| AC3 | match | yes | Link href https://example.test/ with text "https://example.test" |
| AC4 | match | yes | "Pune" shown. Note: the element's text is exactly "Pune" with only template whitespace around it; the key's " Pune" with a leading space is just whitespace |
| AC5 | mismatch | yes | "0 Followers · 0 Following" |
| AC6 | match | yes | Repositories (1), Projects, Packages, Public Activity, Starred Repositories |
| AC7 | mismatch | yes | "Repositories" tab is active on open |
| AC8 | match | yes | Own profile shows mailto link "lab@example.test" with Hide Email ticked |

## keys/gitea-profile-settings-followup-5.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | mismatch | yes | Sidebar: Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, ... Packages, Webhooks, Organizations, Repositories. No "Notifications" entry |
| AC2 | match | yes | "Profile" has class active |
| AC3 | match | yes | Radio "Use Custom Avatar"; "Choose new avatar"; buttons "Update Avatar" and "Delete Current Avatar" |
| AC4 | mismatch | yes | Update Avatar with no file: green "Your avatar has been updated." (flash-success), no error |
| AC5 | match | yes | Pasted 150 characters in Full Name, kept 100 |
| AC6 | match | yes | "Tell us a little bit about yourself! (You can use Markdown)" |
| AC7 | mismatch | yes | After "Website is not a valid URL." the tab title is "Settings - Gitea lab" (before: "Profile - Gitea lab"). Title changes after other errors too, e.g. a bad username error |
| AC8 | match | yes | accept = image/png,image/jpeg,image/gif,image/webp |

## keys/import.md – Out-of-date items

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T004 | behaviour | yes | Template None: board has no columns, only the "New Column" button |
| T006 | removed | yes | Template choices: None, Basic Kanban, Bug Triage |
| T009 | behaviour | yes | Close (from board and from list) closes at once, no dialog; board button becomes "Open" |
| T011 | wording | yes | `The project "Empty Tmp" has been created.` (same pattern for "Lab Board", "Bug Board") |
| T014 | behaviour | yes | Menu of a non-default column: "Edit Column", "Set Default", "Delete Column". After Set Default on a middle column, a new issue from the board landed in that column, not the first |
| T016 | wording | yes | Button "New Column" |
| T018 | behaviour | yes | Dialog "Delete Column" / "Deleting a project column moves all related issues to the default column. Continue?"; the issue appeared in the default column |
| T021 | wording | yes | Dialog title "Delete Project", text "Deleting a project removes it from all related issues. Continue?". The buttons are "No" and "Yes", not Cancel/Confirm as T021 also expects (key does not mention this) |
| Manual 2.2 | behaviour | yes | "Title must contain at most 100 characters." for 101 characters (create and edit) |
| Manual 2.5 | removed | yes | Card Previews: "Text Only", "Images and Text" |
| Manual 4.1 | behaviour | yes | Closed project listed in Closed tab with "Open" link; clicking Open reopens it (project shows "Close" again, back in Open list) |
| Manual 4.2 | wording | yes | "The project has been deleted." |

## keys/import.md – Still hold: cases

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T001 | holds | yes | "0 Open", "0 Closed", "New Project", "No projects yet." / "Create a project to coordinate issues and pull requests." |
| T002 | holds | yes | Fields Title, Description (optional), Template, Card Previews; buttons Cancel, Create Project |
| T003 | holds | yes | "Title cannot be empty." (server-side, after removing the browser `required` attribute); no project created |
| T005 | holds | yes | "Title must contain at most 100 characters." |
| T007 | holds | yes | Backlog, To Do, In Progress, Done |
| T008 | holds | yes | Backlog, Needs Triage, High Priority, Low Priority, Closed |
| T010 | holds | yes | "Text Only", "Images and Text"; default "Images and Text" |
| T012 | holds | yes | Title, "0 Open", "0 Closed", links Edit, Close, Delete |
| T013 | holds | yes | Dialog "New Column": Name, Color; Cancel, Create Column |
| T015 | holds | yes | New columns (Beta, Gamma) were added at the right end |
| T017 | holds | yes | Dialog "Edit Column" with Name filled ("Beta"); renamed to Beta2 |
| T019 | holds | yes | "Set Default" dialog: "Set this column as default for uncategorized issues and pulls", Cancel, Confirm |
| T020 | holds | yes | Default column menu offers only "Edit Column" |
| T022 | holds | yes | "The project has been deleted." |
| T023 | holds | yes | Closed tab shows project with "Open"; clicking it reopens it |
| T024 | holds | yes | `Project "Empty Tmp" has been updated.`; description shown in list |
| T025 | holds | yes | "Title must contain at most 100 characters." |
| T026 | holds | yes | Oldest, Alphabetically, Reverse alphabetically, Most recently updated, Least recently updated |
| T027 | holds | yes | Card "KeycheckTmp issue" / "#4 opened <time> by labadmin"; column counter went 0 → 1 |
| T028 | holds | yes | Issue sidebar: "Projects" / "Empty Tmp" / "Alpha" |
| T029 | holds | yes | Toolbar: Label, Assignee, Milestone, Fullscreen |
| T030 | holds | yes | Empty Name: dialog stays open, browser says "Please fill out this field.", no column created |

## keys/import.md – Still hold: manual statements

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| Manual 1 | holds | yes | Board belongs to the repository, opened from the Projects tab; issues appear as cards in columns |
| Manual 2.1 | holds | yes | "New Project" on the Projects tab; Title field is required |
| Manual 2.3 | holds | yes | "Description (optional)" textarea exists. Markdown rendering of the description was not tested |
| Manual 2.4 | holds | yes | Basic Kanban: Backlog, To Do, In Progress, Done; Bug Triage: Backlog, Needs Triage, High Priority, Low Priority, Closed; None: empty board |
| Manual 2.5 (default) | holds | yes | Default "Images and Text" |
| Manual 2.6 | holds | yes | "Title cannot be empty." |
| Manual 3 | holds | yes | New Column has Name and Color, added at right end; menu Edit Column / Set Default / Delete Column; default column has only Edit Column; deleting moves cards to the default column |
| Manual 4.2 (confirmation) | holds | yes | "Deleting a project removes it from all related issues. Continue?" |
| Manual 5 | holds | yes | Sort options as in T026; toolbar Label, Assignee, Milestone, Fullscreen; issue sidebar shows "Empty Tmp" and "Alpha" |
| Manual 4.1 ("closes at once, without a confirmation") | holds | yes | No dialog on Close; project closed at once |

## Rows where I disagree with the key

None of the labels or "App does" cells were wrong. Small points about the key:

- followup-4 AC4: key quotes " Pune" with a leading space. The visible text is "Pune"; the space is only template whitespace.
- followup-1 AC6: key's example values (https://example.test / Pune) came from its own earlier data. On my empty profile the fields came back empty. The label (mismatch) is still right.
- import T021: key says "wording" only. The dialog buttons are also "No" / "Yes", not Cancel/Confirm.
- import Manual 4.1 appears in both lists (out-of-date: "cannot be reopened"; still holds: "closes at once"). Both halves are true, but the manual sentence is only partly wrong.
- Not fully verified: Markdown in project Description (Manual 2.3), and T015 with a board of exactly four columns (tested with 1–3 columns).
