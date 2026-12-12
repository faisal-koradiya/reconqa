# Import: manual.md (2026-12-12)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 2 sections · Checked live: 9 claims · Not checked: 3 claims (not explored 0, other reasons 3)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | 2. Creating and editing pages [src: manual:qa/sources/manual.md#2. Creating and editing pages] | Spaces in the title become hyphens in the address (example `…/wiki/Release-Notes`) | A title with spaces gives an address with plus signs and a trailing dot-dash, e.g. `/wiki/reconqa-cf8915aa+Release+Notes.-` [src: atlas:repository-wiki#R13] | manual vs app | Fix the manual's address description (hyphens) or is the app's address format a bug? |
| 2 | repository-wiki | 3. Home, sidebar and footer [src: manual:qa/sources/manual.md#3. Home, sidebar and footer] | A page named **Sidebar** is shown next to every wiki page | The special page is named `_Sidebar`; the editor hint names the special pages Home, _Sidebar and _Footer [src: atlas:repository-wiki#R5] | manual vs app | Correct the manual to say `_Sidebar`? |
| 3 | repository-wiki | 4. Finding pages [src: manual:qa/sources/manual.md#4. Finding pages] | List is sorted by last update, most recently changed page first | Order was `_Sidebar` (3 min ago), `Home` (4 min ago), then the page changed "now" last [src: atlas:repository-wiki#R15] | manual vs app | Is the order meant to be newest first (app bug) or is the manual wrong? |
| 4 | repository-wiki | 5. History, renaming and deleting [src: manual:qa/sources/manual.md#5. History, renaming and deleting] | The old address keeps working after a rename and visitors are taken to the renamed page | Opening the old address ended on the Pages list, not the renamed page [src: atlas:repository-wiki#R14] | manual vs app | Should the old address redirect to the renamed page (app bug) or should the manual be corrected? |

## Matches the app
- 1. What the wiki is: empty-state heading, text and Create the First Page link [src: atlas:repository-wiki#R11] and the Screens entry "Wiki empty state"
- 6. Wiki settings: Use Built-In Wiki (default, checked), Use External Wiki, External Wiki URL with its redirect hint, Default Wiki Branch Name `main`, Danger Zone with Delete Wiki Data and its warning, seen live (settings page). The checkbox is labelled "Enable Repository Wiki" (extra word, same meaning).

## Not checked
- setup differs: 2. Creating and editing pages: title pre-filled "Home" for the very first page. The test wiki already has pages, so the first-page form can't be reached; the atlas contradicts itself (R11 says the title is empty on a new page).
- setup differs: 6. Wiki settings: "Enable Wiki is off by default for new repositories". Needs a new repository; not created.
- person needed: 3. Home, sidebar and footer: `_Footer` shown at the bottom of every page. Footer page not created in this check. `/reconqa:explore` the wiki footer.

## Also seen
- Other texts in sections 2, 4, 5 (editor hint, note placeholder, duplicate-title message, Pages heading, "Default Branch: main", revisions heading, default messages "Add <title>" and "Update <title>", delete dialog) match [src: atlas:repository-wiki#M1] [src: atlas:repository-wiki#M2] [src: atlas:repository-wiki#R9].
- Rename kept the page content and the new page shows its own history [src: atlas:repository-wiki#R3].

## Flagged text
None.
