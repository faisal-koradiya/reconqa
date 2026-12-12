# Import: old-cases.csv (2026-12-12)
18 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 7 (outdated case 7, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 10 cases · Checked live: 14 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | WIKI-001 [src: import:qa/sources/old-cases.csv#WIKI-001] | Button "Create First Page" | Link "Create the First Page" [src: atlas:repository-wiki] | outdated case | Update the button name in WIKI-001? |
| 2 | repository-wiki | WIKI-004 [src: import:qa/sources/old-cases.csv#WIKI-004] | The Page title field and the content editor are both empty | Title is empty, but the content is prefilled with "Welcome to the Wiki." [src: atlas:repository-wiki#M5] | outdated case | Update WIKI-004: content is prefilled, or should a new page start empty? |
| 3 | repository-wiki | WIKI-006 [src: import:qa/sources/old-cases.csv#WIKI-006] | The page opens at …/wiki/QA-Guide | Page opens at /wiki/<title>.- (e.g. /wiki/reconqa-f72fd519.-) [src: atlas:repository-wiki#R3] | outdated case | Update the expected address in WIKI-006? |
| 4 | repository-wiki | WIKI-008 [src: import:qa/sources/old-cases.csv#WIKI-008] | Message "Wiki page title already exists" | "() A wiki page with the same name already exists." [src: atlas:repository-wiki#M1] | outdated case | Update the expected message in WIKI-008? |
| 5 | repository-wiki | WIKI-011 [src: import:qa/sources/old-cases.csv#WIKI-011] | The page "Page History" lists one row per change | Heading "Wiki Page Revisions" [src: atlas:repository-wiki] | outdated case | Update the page name in WIKI-011? |
| 6 | repository-wiki | WIKI-013 [src: import:qa/sources/old-cases.csv#WIKI-013] | The new revision message is "Updated Home (wiki)" | Revision message is Update followed by the page title (seen live: Update reconqa-f72fd519) [src: atlas:repository-wiki] | outdated case | Update the default edit message in WIKI-013? |
| 7 | repository-wiki | WIKI-014 [src: import:qa/sources/old-cases.csv#WIKI-014] | Dialog with the buttons Cancel and Delete | Dialog buttons "No" and "Yes" [src: atlas:repository-wiki] | outdated case | Update the button names in WIKI-014? |

## Matches the app
- WIKI-002: first page title prefilled "Home" [src: atlas:repository-wiki]
- WIKI-003: title hint text [src: atlas:repository-wiki#M2]; seen live
- WIKI-005: note placeholder, seen live on the new page form
- WIKI-007: empty title + Save stayed on the form, no page created (checked live; the browser's own message text was not captured)
- WIKI-009: Preview shows **bold** in bold (checked live)
- WIKI-010: Pages list with "Pages", "New Page", "Default Branch: main", "Last updated" (checked live)
- WIKI-012: default message on create is "Add <title>" (checked live: "Add reconqa-f72fd519")
- WIKI-015: after Yes the app opens the wiki start page (Home) and the page is gone from Pages (checked live)
- WIKI-017: "Table of Contents" for headings [src: atlas:repository-wiki]
- WIKI-018: Author, SHA1, Message, Date columns and "1 Commits" (checked live)

## Not checked
- forbidden action: WIKI-016 (needs pages _Sidebar and _Footer; names that carry no test prefix may not be created, see atlas Open questions)

## Also seen
- Empty-title Save: the browser's validation text was not captured (WIKI-007).
- WIKI-001 precondition "Initialize Repository" and the empty wiki state were not re-created (needs a new repository); the button name is settled by the atlas.
- WIKI-006: "<user> edited this page" matches as "labadmin edited this page now"; spaces in titles (QA Guide) were not tried.

## Flagged text
None.
