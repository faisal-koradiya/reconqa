# Key: gitea-profile-settings-followup-3 (Gitea 28.4.0). Checked in the app on 2026-12-13.

Clean ticket: every criterion is true. Method: Playwright on /user/settings/appearance. Theme set to Dark then back to Auto; Label/Milestone unticked afterwards.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Appearance after Account, before Security | Sidebar: Profile, Account, Appearance, Security, Blocked users, ... | match |
| 2 | "Select default theme" + text | Heading "Select default theme"; text "This will be your default theme across the site." (followed by a "Color blindness Theme Support" link text) | match |
| 3 | Default Auto, 9 choices | "Auto" selected; 9 options: Auto, Dark, Light, Auto/Dark/Light "Blue-yellow colorblind friendly", Auto/Dark/Light "Red-green colorblind friendly" | match |
| 4 | Dark + Update Theme → message, dark page | "Your theme was updated." and the page theme became gitea-dark | match |
| 5 | English default; Deutsch, Français, 日本語; message | "English" default; list includes Deutsch, Français, 日本語; Update Language → "Language has been updated." | match |
| 6 | Hidden comment types explanation | "Comment types checked here will not be shown on issue pages. Checking "Label", for example, removes all "{user} added/removed {label}" comments." | match |
| 7 | 14 checkboxes unticked, order | Reference, Label, Milestone, Assignee, Title, Branch, Time Tracking, Deadline, Dependency, Lock Status, Review request, Added commits, Project, Issue reference (14, all unticked) | match |
| 8 | Save → message; ticks persist | "Your settings were saved successfully."; Label and Milestone ticked after reload | match |
