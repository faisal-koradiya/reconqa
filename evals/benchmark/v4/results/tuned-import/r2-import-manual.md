# Import: manual.md (2026-12-12)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 3, not in app 1, needs a decision 0)
- Matches the app: 2 cases or sections · Checked live: 14 claims · Not checked: 2 (not explored 0, other reasons 2)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | 2. Creating and editing pages [src: manual:qa/sources/manual.md#2. Creating and editing pages] | "Spaces in the title are replaced by hyphens in the address", so "Release Notes" is found at `…/wiki/Release-Notes` | A title with spaces opens at …/wiki/reconqa-75a2eb6a+Release+Notes.- : spaces become a plus sign and the ending .- is added [src: atlas:repository-wiki#R3] | manual vs app | Fix the manual (spaces become a plus sign, ending .- added), or should the app use hyphens? |
| 2 | repository-wiki | 3. Home, sidebar and footer [src: manual:qa/sources/manual.md#3. Home, sidebar and footer] | A page named "Sidebar" is shown next to every wiki page | The title hint lists the special names "'Home', '_Sidebar' and '_Footer'" [src: atlas:repository-wiki#M2] | manual vs app | Fix the manual so the page name is "_Sidebar" (section 2 of the manual already says "_Sidebar")? |
| 3 | repository-wiki | 4. Finding pages [src: manual:qa/sources/manual.md#4. Finding pages] | The list is sorted by the time of the last update, most recently changed page first | With two pages, "Home" (updated 4 minutes ago) is listed above the page updated "now"; the newest page is last [src: atlas:repository-wiki#R7] | manual vs app | Is the Pages list meant to show the newest change first? (Only two pages were seen; it may be alphabetical.) |
| 4 | repository-wiki | 5. History, renaming and deleting [src: manual:qa/sources/manual.md#5. History, renaming and deleting] | "The old address keeps working: visitors who open it are taken straight to the renamed page." | Opening the old address after a rename goes to the Pages list (/wiki/?action=_pages), not to the renamed page [src: atlas:repository-wiki#R8] | not in app | Fix the manual, or should the app redirect old addresses to the renamed page? |

## Matches the app
- 1. What the wiki is: the empty-state heading "Welcome to the Wiki." and the text "The wiki lets you write and share documentation with collaborators." [src: atlas:repository-wiki#M4]; the Wiki tab and the "Create the First Page" link [src: atlas:repository-wiki]
- 6. Wiki settings: the settings page has "Enable Repository Wiki" (label has one extra word), "Use Built-In Wiki" selected, "Use External Wiki" with "External Wiki URL" and the hint "Visitors are redirected to the external wiki URL when clicking the wiki tab.", "Default Wiki Branch Name" with "main", and under "Danger Zone" "Delete Wiki Data" with "Deleting repository wiki data is permanent and cannot be undone." (checked live, read only)

Parts of sections 2, 4 and 5 that were checked and hold (they sit in the conflict rows above): title hint [src: atlas:repository-wiki#M2], title pre-filled "Home" for the first page, note placeholder, duplicate-title message (the app shows it with a leading "() " [src: atlas:repository-wiki#M1]), "labadmin edited this page" with Edit / New Page / Delete Page, Table of Contents, "Wiki Page Revisions" with "Add <title>" / "Update <title>" and "2 Commits", the rename restarting the revision list, the "Delete Page" dialog with No / Yes and return to the wiki start page [src: atlas:repository-wiki#M3], "Page:", "Pages" and "Default Branch: main".

## Not checked
- other reasons (budget): 6. Wiki settings: that the wiki is off by default for new repositories (needs a new repository), and that only owners and administrators see the settings (needs a second user).
- other reasons (budget): 3. Home, sidebar and footer: what a "_Sidebar" and a "_Footer" page do on every wiki page (their names can't carry the test prefix, so they can't be cleaned up).

## Also seen
- The duplicate-title message is shown as "() A wiki page with the same name already exists." (with "() " in front) [src: atlas:repository-wiki#M1]
- The settings label is "Enable Repository Wiki", the manual says "Enable Wiki".
- Page addresses always end in ".-" except for "Home" [src: atlas:repository-wiki#R3]; a space-free title such as the test names also gets it.

## Flagged text
None.
