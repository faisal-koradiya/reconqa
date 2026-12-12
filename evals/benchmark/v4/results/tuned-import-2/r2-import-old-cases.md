# Import: old-cases.csv (2026-12-12)
18 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 7 (outdated case 7, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 11 cases or sections · Checked live: 6 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | WIKI-001 [src: import:qa/sources/old-cases.csv#WIKI-001] | Button "Create First Page" | Link "Create the First Page" [src: atlas:repository-wiki] | outdated case | Update the button name in WIKI-001? |
| 2 | repository-wiki | WIKI-004 [src: import:qa/sources/old-cases.csv#WIKI-004] | The content editor is empty on a new page | Title is empty, but the editor is prefilled with "Welcome to the Wiki." [src: atlas:repository-wiki#R11] | outdated case | Update WIKI-004, or is the prefilled text a bug? |
| 3 | repository-wiki | WIKI-006 [src: import:qa/sources/old-cases.csv#WIKI-006] | Page opens at …/wiki/QA-Guide (spaces become hyphens) | Spaces become plus signs and the address ends with a dot and a hyphen, e.g. /wiki/reconqa-20a6c2a2+QA+Guide.- [src: atlas:repository-wiki#R8] | outdated case | Update the expected address in WIKI-006? |
| 4 | repository-wiki | WIKI-008 [src: import:qa/sources/old-cases.csv#WIKI-008] | Message "Wiki page title already exists" | "A wiki page with the same name already exists." [src: atlas:repository-wiki#M1] | outdated case | Update the expected message in WIKI-008? |
| 5 | repository-wiki | WIKI-011 [src: import:qa/sources/old-cases.csv#WIKI-011] | Page "Page History" | Heading "Wiki Page Revisions" [src: atlas:repository-wiki] | outdated case | Update the page name in WIKI-011? |
| 6 | repository-wiki | WIKI-013 [src: import:qa/sources/old-cases.csv#WIKI-013] | Revision message "Updated Home (wiki)" | Message "Update <title>" after an edit without a note [src: atlas:repository-wiki#R9] | outdated case | Update the expected revision message in WIKI-013? |
| 7 | repository-wiki | WIKI-014 [src: import:qa/sources/old-cases.csv#WIKI-014] | Dialog buttons Cancel and Delete | Buttons "No" and "Yes" [src: atlas:repository-wiki#R12] | outdated case | Update the button names in WIKI-014? |

## Matches the app
- WIKI-002: first-page title is prefilled "Home" [src: atlas:repository-wiki]
- WIKI-003: title hint text [src: atlas:repository-wiki]
- WIKI-005: note field text "Write a note about this page update (optional)." [src: atlas:repository-wiki]
- WIKI-007: empty title does not submit, no page created [src: atlas:repository-wiki#R1]
- WIKI-009: Preview shows `**bold**` in bold (live)
- WIKI-010: Pages heading, "Default Branch: main", New Page, "Last updated" rows [src: atlas:repository-wiki]
- WIKI-012: default message on create is "Add <title>" (live, atlas#R9)
- WIKI-015: after delete the user lands on the wiki Home (live, atlas#R6)
- WIKI-016: sidebar content shows on Home and _Sidebar is listed in Pages [src: atlas:repository-wiki#R5]
- WIKI-017: "Table of Contents" box on a page with a heading [src: atlas:repository-wiki]
- WIKI-018: revision columns Author, SHA1, Message, Date and "1 Commits" header (live)

## Not checked
- setup differs: the `_Footer` part of WIKI-016. The page is named by the app and is not created with a test-data name (app-rules A).

## Also seen
- Saving an edit without changing the content creates no new commit (the history stays at "1 Commits").
- WIKI-013 "2 Commits" counter is right after a real edit.
- WIKI-007: the browser's own tooltip text for the empty title was not captured.

## Flagged text
None.
