# Import: manual.md (2026-12-12)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 2 sections · Checked live: 9 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | 3. Home, sidebar and footer [src: manual:qa/sources/manual.md#3. Home, sidebar and footer] | A page named Sidebar is shown next to every wiki page | The special name is `_Sidebar`; a page named Sidebar without the underscore is not shown beside other pages [src: atlas:repository-wiki#M4] | manual vs app | Correct the manual to say `_Sidebar`? |
| 2 | repository-wiki | 4. Finding pages [src: manual:qa/sources/manual.md#4. Finding pages] | The list is sorted by the time of the last update, most recently changed page first | Rows were in alphabetical order (`_Footer`, `Home`, `Moved`, then the page created last) [src: atlas:repository-wiki#Pages list] | manual vs app | Is alphabetical order intended, or should the list follow last update? |
| 3 | repository-wiki | 5. History, renaming and deleting [src: manual:qa/sources/manual.md#5. History, renaming and deleting] | After a rename the old address keeps working and takes visitors to the renamed page | Opening the old address went to the Pages list, not to the renamed page [src: atlas:repository-wiki#Pages list] | manual vs app | Should the old address redirect to the renamed page, or should the manual drop this sentence? |
| 4 | repository-wiki | 6. Wiki settings [src: manual:qa/sources/manual.md#6. Wiki settings] | The wiki is off by default for new repositories | The wiki checkbox is checked on a new repository [src: atlas:repository-wiki#R1] | manual vs app | Update the manual (wiki is on by default)? |

## Matches the app
- 1. What the wiki is: start-page texts and the Create the First Page button [src: atlas:repository-wiki#M5]
- 2. Creating and editing pages: title hint, Home prefilled, note placeholder, the note becomes the revision message (live), duplicate-title message, Table of Contents, header buttons [src: atlas:repository-wiki#M1] [src: atlas:repository-wiki#M4]

## Not checked
- setup differs: the address of "Release Notes" in 2. Creating and editing pages. The test name starts with a prefix containing a hyphen, so the app made an address with plus signs and ".-" instead of plain hyphens; a prefix-free name is not allowed for test data.
- Settings visible to repository owners and administrators only (6. Wiki settings): person needed, not checked with a second user.

## Also seen
- Opening the Wiki tab on a wiki with a Home page opens Home.
- The `_Footer` page shows at the bottom of Home with its own Edit link.
- Settings label is "Enable Repository Wiki" (manual: "Enable Wiki"); same meaning.
- Revisions page for a page with one commit says "1 Commits".

## Flagged text
None.
