# Import: old-cases.csv (2026-12-12)
18 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 8 (outdated case 8, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 9 cases or sections · Checked live: 9 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | WIKI-001 [src: import:qa/sources/old-cases.csv#WIKI-001] | Button "Create First Page" | "Create the First Page" [src: atlas:repository-wiki#Wiki empty state] | outdated case | Update the button name in WIKI-001? |
| 2 | repository-wiki | WIKI-004 [src: import:qa/sources/old-cases.csv#WIKI-004] | The Page title field and the content editor are both empty | Title empty, content prefilled "Welcome to the Wiki." [src: atlas:repository-wiki#R7] | outdated case | Update WIKI-004: content starts with the welcome text? |
| 3 | repository-wiki | WIKI-006 [src: import:qa/sources/old-cases.csv#WIKI-006] | Page opens at …/wiki/QA-Guide | Page opens at /wiki/<name>.- (seen live, name ends with ".-") [src: atlas:repository-wiki#R3] | outdated case | Update the expected address in WIKI-006? |
| 4 | repository-wiki | WIKI-008 [src: import:qa/sources/old-cases.csv#WIKI-008] | Message "Wiki page title already exists" | "() A wiki page with the same name already exists." [src: atlas:repository-wiki#M1] | outdated case | Update the message in WIKI-008? |
| 5 | repository-wiki | WIKI-011 [src: import:qa/sources/old-cases.csv#WIKI-011] | The page "Page History" | "Wiki Page Revisions" [src: atlas:repository-wiki#Revisions] | outdated case | Update the page name in WIKI-011? |
| 6 | repository-wiki | WIKI-013 [src: import:qa/sources/old-cases.csv#WIKI-013] | Revision message "Updated Home (wiki)" | Message after an edit with empty note was Update plus the page name (seen live; atlas Revisions lists the message column) [src: atlas:repository-wiki#Revisions] | outdated case | Update the default edit message in WIKI-013? |
| 7 | repository-wiki | WIKI-014 [src: import:qa/sources/old-cases.csv#WIKI-014] | Dialog buttons Cancel and Delete | Buttons "No" and "Yes" [src: atlas:repository-wiki#View page] | outdated case | Update the button names in WIKI-014? |
| 8 | repository-wiki | WIKI-015 [src: import:qa/sources/old-cases.csv#WIKI-015] | User is returned to the wiki start page (Home) | Goes to the Pages list /wiki/?action=_pages [src: atlas:repository-wiki#R6] | outdated case | Update WIKI-015: where the user lands after delete? |

## Matches the app
- WIKI-002: first-page form pre-fills title "Home" [src: atlas:repository-wiki#R7]
- WIKI-003: title hint text [src: atlas:repository-wiki#New page]
- WIKI-005: note placeholder text [src: atlas:repository-wiki#New page]
- WIKI-007: empty title does not save a page [src: atlas:repository-wiki#R1] (whether a browser message appears is not confirmed)
- WIKI-009: Preview shows **bold** as bold text (checked live)
- WIKI-010: Pages heading, "Default Branch: main", New Page, "Last updated" [src: atlas:repository-wiki#Pages list]
- WIKI-012: default create message is "Add <name>" (checked live with a test page name instead of Home)
- WIKI-017: "Table of Contents" shown on the page (checked live) [src: atlas:repository-wiki#View page]
- WIKI-018: columns Author, SHA1, Message, Date and "1 Commits" (also "2 Commits" after an edit, live) [src: atlas:repository-wiki#Revisions]

## Not checked
- person needed (special titles "_Sidebar", "_Footer" and titles with spaces cannot use the test-data prefix): WIKI-016; also the "spaces become hyphens" claim of WIKI-006

## Also seen
- With no pages, /wiki redirects to the Pages list instead of the empty landing page.
- "<user> edited this page" appears in the app as "labadmin edited this page now" (same meaning, not a conflict).

## Flagged text
None.
