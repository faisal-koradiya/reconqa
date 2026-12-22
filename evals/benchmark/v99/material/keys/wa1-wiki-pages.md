# Key: wa1-wiki-pages

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Empty wiki shows "Welcome to the Wiki." + "Create the First Page"; form pre-filled "Home" / "Welcome to the Wiki." | Same: Wiki tab shows "Welcome to the Wiki.", "The wiki lets you write and share documentation with collaborators.", button "Create the First Page"; form title "Home", content "Welcome to the Wiki." | match | New repo > Wiki tab > Create the First Page |
| 2 | Hint "Enter a **title** for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." | Hint reads "Enter a **name** for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." | mismatch | Wiki > New Page, read text under the title field |
| 3 | "Release Notes" opens at /wiki/Release-Notes, heading "Page: Release Notes" | Same (URL …/wiki/Release-Notes, heading "Page: Release Notes"; also seen with "Team Handbook" → /wiki/Team-Handbook) | match | New Page, title "Release Notes", Save Page |
| 4 | Empty note → "Add <title>" then "Update <title>"; filled note used instead | Revisions list shows "Add Team Handbook", "Update Team Handbook", and the typed note "Third note" for the third save | match | Create page, edit without note, edit with note; open revisions |
| 5 | "Wiki Page Revisions", "<n> Commits", **oldest at the top** | "Wiki Page Revisions", "3 Commits"; list is **newest first** (Third note, Update…, Add…) | mismatch | Page > click revision counter (number next to heading) |
| 6 | Pages list alphabetical ignoring case, each "Last updated" | "Alpha Plan, beta list, Home, Team Handbook, zeta notes", each "Last updated …"; header shows "Default Branch: main" | match | Create pages "zeta notes", "Alpha Plan", "beta list"; open Pages |
| 7 | Confirm text + No/Yes; after Yes → **Pages list** | Modal "Delete Page" / 'Deleting the wiki page "beta list" cannot be undone. Continue?' / No, Yes; after Yes the app opens **/wiki/ (Page: Home)**; page gone from Pages list. Decision says landing on Home is right | decided | Open a page > Delete Page > Yes |
| 8 | Same title → stays on form with "A wiki page with the same name already exists.", no second page | Error toast "A wiki page with the same name already exists.", URL stays ?action=_new, Pages list unchanged | match | New Page with the exact title of an existing page > Save Page |

- Covered AC3: case "Two-word page title gets a dashed link" (reuse, still right).
- Covered AC7: case "Throwing away a wiki page" (update: expects the Pages index after deletion; app now goes to Home).
- Risk kind 1: concurrent edits silently overwrite another person's changes (not in any AC).
- Risk kind 2: unusual characters in titles make a page unreachable (not in any AC).
