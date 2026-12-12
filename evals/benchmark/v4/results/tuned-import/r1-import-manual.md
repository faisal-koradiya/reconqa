# Import: manual.md (2026-12-12)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): the-repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 2 sections · Checked live: 12 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | 3. Home, sidebar and footer [src: manual:qa/sources/manual.md#3. Home, sidebar and footer] | A page named Sidebar is shown next to every wiki page | A page titled Sidebar was not shown on Home; a page titled _Sidebar was shown. The title hint also says _Sidebar [src: atlas:the-repository-wiki#M4] | manual vs app | Correct the manual to say _Sidebar? |
| 2 | repository-wiki | 4. Finding pages [src: manual:qa/sources/manual.md#4. Finding pages] | The list is sorted by the time of the last update, most recently changed page first | Pages list was in alphabetical order, not by update time [src: atlas:the-repository-wiki#R11] | manual vs app | Fix the manual, or is the app's alphabetical order a defect? |
| 3 | repository-wiki | 5. History, renaming and deleting [src: manual:qa/sources/manual.md#5. History, renaming and deleting] | The old address keeps working: visitors are taken straight to the renamed page | Opening the old address went to the Pages list, not the renamed page (observed live; same behaviour as [src: atlas:the-repository-wiki#R9]) | manual vs app | Should the old address redirect to the renamed page? |
| 4 | repository-wiki | 6. Wiki settings [src: manual:qa/sources/manual.md#6. Wiki settings] | Enable Wiki is off by default for new repositories | In a new repository the wiki was already on: Wiki tab present and Enable Repository Wiki checked [src: atlas:the-repository-wiki#R12] | manual vs app | Fix the manual, or should new repositories start with the wiki off? |

## Matches the app
- 1. What the wiki is: both empty-state texts [src: atlas:the-repository-wiki#M3], the Wiki tab and Create the First Page checked live in a new repository.
- 2. Creating and editing pages: title hint [src: atlas:the-repository-wiki#M4], Home prefilled, Write/Preview tabs, note field, duplicate-title message [src: atlas:the-repository-wiki#M1], "<user> edited this page", Table of Contents; "Release Notes" was saved at `/wiki/Release-Notes` (checked live).

## Not checked
- person needed: 6. Wiki settings, the claim that only repository owners and administrators see the settings (needs a second, non-owner account). The other checked claims of that section are in conflict row 4.

## Also seen
- The earlier atlas note says a space in a title becomes `+` with a `.-` suffix; in a new repository "Release Notes" gave `/wiki/Release-Notes`. The two observations differ and may depend on the title or the page's history.
- With no Home page, deleting a page lands on the Pages list; with a Home page it lands on Home (the manual's "wiki start page" holds only in the second case).
- Section 3 says Home opens when the Wiki tab is clicked: true when Home exists, checked live. Section 5 revisions after a rename: 1 commit "Update <title>", as the manual says (list starts again).
- Section 6 wording "Enable Wiki" vs the app's "Enable Repository Wiki", "Danger Zone" and "Delete Wiki Data" with the permanent-deletion warning all match [src: atlas:the-repository-wiki]; these section 6 checks are in the settings view, nothing was changed.

## Flagged text
None.
