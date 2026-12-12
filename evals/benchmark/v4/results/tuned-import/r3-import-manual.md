# Import: manual.md (2026-12-12)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 3 sections (1. What the wiki is, 2. Creating and editing pages, 6. Wiki settings), plus the matching parts of 3, 4 and 5 · Checked live: 14 claims · Not checked: 4 (not explored 0, other reasons 4)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | 3. Home, sidebar and footer [src: manual:qa/sources/manual.md#3. Home, sidebar and footer] | The sidebar page is named "Sidebar" | The page title hint names "_Sidebar" [src: atlas:repository-wiki#New page] | manual vs app | Should the manual say `_Sidebar`, as the app's own hint does? |
| 2 | repository-wiki | 4. Finding pages [src: manual:qa/sources/manual.md#4. Finding pages] | The list is sorted by last update, most recently changed page first | With two pages, the one edited last was listed second, after the other (looks alphabetical) [src: atlas:repository-wiki#Pages list] | manual vs app | Is the sort order in the manual right and the app wrong, or should the manual be corrected? |
| 3 | repository-wiki | 5. History, renaming and deleting [src: manual:qa/sources/manual.md#5. History, renaming and deleting] | After a rename the old address keeps working and takes visitors to the renamed page | Opening the old address landed on the Pages list, not on the renamed page [src: atlas:repository-wiki#R4] | manual vs app | Should the old address redirect to the renamed page, or should the manual drop this claim? |
| 4 | repository-wiki | 5. History, renaming and deleting [src: manual:qa/sources/manual.md#5. History, renaming and deleting] | After deleting, you are taken back to the wiki start page | After "Yes" the app opens the Pages list (/wiki/?action=_pages) [src: atlas:repository-wiki#View page] | manual vs app | Should the manual say "the Pages list"? |

## Matches the app
- 1. What the wiki is: "Welcome to the Wiki." and "The wiki lets you write and share documentation with collaborators." with the button "Create the First Page" [src: atlas:repository-wiki#Wiki empty state]
- 2. Creating and editing pages: title hint, "Home" pre-fill, note placeholder [src: atlas:repository-wiki#R7]; "labadmin edited this page now" with Edit, New Page, Delete Page and the Table of Contents box (live); duplicate title refused with "A wiki page with the same name already exists." [src: atlas:repository-wiki#M1] (the app adds a leading "()")
- 3. Home, sidebar and footer: nothing in this section could be checked (see Not checked), apart from the conflict above
- 4. Finding pages: "Page:" selector, "Pages" heading, "Default Branch: main", New Page button, title and last updated per row (live)
- 5. History, renaming and deleting: "Wiki Page Revisions" with columns Author, SHA1, Message, Date; "Add <name>" and "Update <name>" messages and "2 Commits" [src: atlas:repository-wiki#Notes]; history starts again after a rename [src: atlas:repository-wiki#R5]; delete dialog "Delete Page", "Deleting the wiki page" … "cannot be undone. Continue?" with "No" and "Yes" [src: atlas:repository-wiki#M2]
- 6. Wiki settings: built-in wiki is the default, "Default Wiki Branch Name" is main, the external wiki hint, "Danger Zone", "Delete Wiki Data" and its warning, all word for word (live). The checkbox is called "Enable Repository Wiki", same meaning as "Enable Wiki".

## Not checked
- (person needed) 2. Creating and editing pages: address of a title with spaces ("Release Notes" becoming `Release-Notes`); test-data names contain no spaces, so a title cannot be made
- (person needed) 3. Home, sidebar and footer: Home as start page, "_Sidebar" and "_Footer" display; these names are not test-data names
- (person needed) 6. Wiki settings: "off by default for new repositories" (needs a new repository) and "owners and administrators only" (needs a second user)
- (forbidden action) 6. Wiki settings: effect of "Delete Wiki Data" and an external wiki redirect (deletes all wiki data / leaves the app)

## Also seen
- The duplicate-title message starts with "()" in the app (M1); the manual quotes it without. Worth a case.
- Empty-title save shows no message text (R1).

## Flagged text
None.
