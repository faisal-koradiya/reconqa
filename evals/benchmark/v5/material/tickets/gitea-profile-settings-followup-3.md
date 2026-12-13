# Appearance: theme, language and hidden comment types

**User story:** As a user, I want to choose a theme and language and hide noisy comment types so that the site looks and reads the way I prefer.

**Where:** User menu → Settings → Appearance (`/user/settings/appearance`)

## Acceptance criteria

1. In the settings sidebar "Appearance" is listed directly after "Account" and before "Security".
2. The first section is titled "Select default theme" and says "This will be your default theme across the site."
3. The Theme dropdown shows "Auto" by default and offers 9 choices: Auto, Dark and Light, plus each of them in a "Blue-yellow colorblind friendly" and a "Red-green colorblind friendly" variant.
4. Choosing "Dark" and clicking "Update Theme" shows "Your theme was updated." and the page turns dark.
5. The Language dropdown shows "English" by default and contains, among others, "Deutsch", "Français" and "日本語". Clicking "Update Language" with English selected shows "Language has been updated."
6. The section "Hidden comment types" explains: Comment types checked here will not be shown on issue pages. Checking "Label", for example, removes all "{user} added/removed {label}" comments.
7. The section lists 14 checkboxes, all unticked by default, in this order: Reference, Label, Milestone, Assignee, Title, Branch, Time Tracking, Deadline, Dependency, Lock Status, Review request, Added commits, Project, Issue reference.
8. After ticking "Label" and "Milestone" and clicking "Save", the message "Your settings were saved successfully." appears and both boxes are still ticked after reloading the page.
