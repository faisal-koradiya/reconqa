# Import: manual.md (2026-12-12)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 2 sections · Checked live: 6 claims · Not checked: 2 (not explored 0, other reasons 2)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | 3. Home, sidebar and footer [src: manual:qa/sources/manual.md#3. Home, sidebar and footer] | A page named Sidebar is shown next to every wiki page | The title hint names "_Sidebar" as the special name, and `_Sidebar` is the page that is shown (under the page content on Home) [src: atlas:repository-wiki#R4] | manual vs app | Correct the manual to say `_Sidebar` (and "under the content" instead of "next to")? |
| 2 | repository-wiki | 4. Finding pages [src: manual:qa/sources/manual.md#4. Finding pages] | The list is sorted by the time of the last update, most recently changed page first | Home stayed first and "Renamed" second although "Renamed" was saved last; the order looks alphabetical [src: atlas:repository-wiki#Pages list — /wiki/?action=_pages] | manual vs app | Is alphabetical order intended? Change the manual or the app? |
| 3 | repository-wiki | 5. History, renaming and deleting [src: manual:qa/sources/manual.md#5. History, renaming and deleting] | The old address keeps working: visitors are taken straight to the renamed page | Opening the old address lands on the Pages list (`/wiki/?action=_pages`), not the renamed page [src: atlas:repository-wiki#Wiki page view — /wiki/<Page-Name>] | manual vs app | Should the old address redirect to the renamed page (app change), or should the manual say it goes to the Pages list? |
| 4 | repository-wiki | 6. Wiki settings [src: manual:qa/sources/manual.md#6. Wiki settings] | Enable Wiki is off by default for new repositories; the option is called **Enable Wiki** | A new repository had the Wiki tab on, and the option is "Enable Repository Wiki", checked by default [src: atlas:repository-wiki#Repository settings — Wiki section] | manual vs app | Correct the manual (on by default, label "Enable Repository Wiki")? |

## Matches the app
- 1. What the wiki is: empty-wiki texts and the Create the First Page button [src: atlas:repository-wiki#M5]
- 2. Creating and editing pages: title hint, "Home" prefill, note placeholder, "A wiki page with the same name already exists." [src: atlas:repository-wiki#M1], page header and buttons, Table of Contents, Preview tab (live and atlas). Also, rename keeps only the new revisions with message "Update <new title>" (live; that detail is in section 5).

## Not checked
- setup differs: 2. Creating and editing pages: "Release Notes" at `…/wiki/Release-Notes`. A prefixed test title opened at `/wiki/reconqa-927df1c7+Release+Notes.-` (spaces as "+", ".-" added); a plain title without the test prefix was not created. Earlier atlas run: "Second Page" → `Second-Page`.
- setup differs: 3. Home, sidebar and footer: a page named `_Footer` at the bottom of every page and `_Sidebar` on every page; special names cannot be created with the test prefix.

## Also seen
- A page title with a test prefix and digits gets "+" for spaces and a trailing ".-" in its address; cause not investigated.
- Saving a page with nothing changed adds no revision.

## Flagged text
None.
