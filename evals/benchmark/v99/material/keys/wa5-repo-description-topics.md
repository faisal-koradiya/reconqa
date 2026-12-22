# Key: wa5-repo-description-topics

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Fields "Description", "Website"; "Update Settings" → "The repository settings have been updated." | Same | match | Settings > Repository, fill both, Update Settings |
| 2 | No description → "No description provided" | Same on a fresh repo home | match | Create repo, open home |
| 3 | Under "Description" heading and tab title "labadmin/<repo>: <description> - <repo> - Gitea lab" | Sidebar heading "Description"; tab title "labadmin/wa-lab3: Support *tools* for QA - wa-lab3 - Gitea lab" | match | Save description, open home |
| 4 | Markdown rendered: "tools" in **italics** | Shown as plain text "Support *tools* for QA" (asterisks visible, no italics). Decision says plain text is right | decided | Description "Support *tools* for QA", open home |
| 5 | Website link text is the full address | Link "https://example.com/qa" → https://example.com/qa under the description | match | Website https://example.com/qa, open home |
| 6 | ftp:// refused "Website is not a valid URL.", field marked, saved value unchanged | Same message, Website field marked as error, home still links the old https address | match | Website ftp://example.com/qa, Update Settings |
| 7 | Manage Topics; after reload lowercase, alphabetical, links to explore search | "Testing", "qa.tools" saved → after reload "qa.tools", "testing"; links /explore/repos?q=<topic>&topic=1 | match | Home > Manage Topics, pick each typed topic from the list, Save, reload |
| 8 | "_build" red; error text; editor stays open | Topic "_build" red; toast "Topics must start with a letter or number, can include dashes ('-') and dots ('.'), can be up to 35 characters long. Letters must be lowercase."; editor stays open | match | Manage Topics, add "_build", Save |

- Covered AC4: case "Stars in the blurb stay as typed" (reuse, still right).
- Covered AC7: case "Tags on a repo are saved lowercase and sorted" (reuse, still right).
- Risk kind 1: very long/unusual text breaks layout or is cut (not in any AC).
- Risk kind 2: user without admin rights can change the about information (not in any AC).
