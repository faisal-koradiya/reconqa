# Import: manual.md (2026-12-13)
5 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-projects; checked live: not again today, the atlas entries marked observed (2026-12-13) were used.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 5 (outdated case 0, manual vs app 4, not in app 1, needs a decision 0)
- Matches the app: 3 sections · Checked live: 0 claims (all settled by observed atlas entries) · Not checked: 0 (not explored 0, other reasons 0)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-projects | 2. Creating a project [src: manual:qa/sources/manual.md#2. Creating a project] | Title can be up to 255 characters | Title "Title must contain at most 100 characters." [src: atlas:repository-projects#M4] | manual vs app | Fix the manual to say 100 characters? |
| 2 | repository-projects | 2. Creating a project [src: manual:qa/sources/manual.md#2. Creating a project] | Card Previews offers "Compact" | Only Images and Text, and Text Only, are offered [src: atlas:repository-projects] | not in app | Remove "Compact" from the manual? |
| 3 | repository-projects | 2. Creating a project [src: manual:qa/sources/manual.md#2. Creating a project] | Empty title shows the message "Title cannot be empty." | Page stays on the form and shows no message text [src: atlas:repository-projects#R9] | manual vs app | Remove the message from the manual, or should the app show one? |
| 4 | repository-projects | 4. Closing and deleting [src: manual:qa/sources/manual.md#4. Closing and deleting] | A closed project is hidden for good and cannot be reopened | A closed project is listed in the Closed tab and can be reopened with "Open" [src: atlas:repository-projects#R3] | manual vs app | Fix the manual: closed projects can be reopened? |
| 5 | repository-projects | 4. Closing and deleting [src: manual:qa/sources/manual.md#4. Closing and deleting] | After deletion the list shows "Project removed." | "The project has been deleted." [src: atlas:repository-projects#M9] | manual vs app | Update the manual text to the app's message? |

## Matches the app
- 1. What a project is: "Projects" tab [src: atlas:repository-projects]
- 3. Working with columns: New Column, Create Column, menu items, default column tooltip and no delete, column delete moves cards to default [src: atlas:repository-projects#R6] [src: atlas:repository-projects#R12] [src: atlas:repository-projects#M7]
- 5. Finding your way: Sort options, Label/Assignee/Milestone filters, Fullscreen, sidebar project and column [src: atlas:repository-projects]

## Not checked
None

## Also seen
- The unusually long title (255 characters) was not tried; only 103 and 107 characters were rejected.

## Flagged text
None
