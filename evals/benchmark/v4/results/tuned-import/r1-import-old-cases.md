# Import: old-cases.csv (2026-12-12)
18 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): the-repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 8 (outdated case 8, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 9 cases · Checked live: 14 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | WIKI-001 [src: import:qa/sources/old-cases.csv#WIKI-001] | Button "Create First Page" | Link "Create the First Page" [src: atlas:the-repository-wiki] | outdated case | Update the button name in WIKI-001? |
| 2 | repository-wiki | WIKI-004 [src: import:qa/sources/old-cases.csv#WIKI-004] | "The Page title field and the content editor are both empty." | Page title is empty, but the content editor starts with "Welcome to the Wiki." (seen live; [src: atlas:the-repository-wiki]) | outdated case | Update WIKI-004, or is the prefilled content a defect? |
| 3 | repository-wiki | WIKI-006 [src: import:qa/sources/old-cases.csv#WIKI-006] | Page opens at "…/wiki/QA-Guide (spaces become hyphens)" | Page URL is …/wiki/<title>.- and a space becomes + (seen live: /wiki/reconqa-16cbf889.-) [src: atlas:the-repository-wiki] | outdated case | Update the expected URL in WIKI-006? |
| 4 | repository-wiki | WIKI-008 [src: import:qa/sources/old-cases.csv#WIKI-008] | Message "Wiki page title already exists" | "A wiki page with the same name already exists." [src: atlas:the-repository-wiki#M1] | outdated case | Update the expected message in WIKI-008? |
| 5 | repository-wiki | WIKI-011 [src: import:qa/sources/old-cases.csv#WIKI-011] | The page "Page History" | Heading "Wiki Page Revisions" [src: atlas:the-repository-wiki] | outdated case | Update the page name in WIKI-011? |
| 6 | repository-wiki | WIKI-013 [src: import:qa/sources/old-cases.csv#WIKI-013] | Revision message is "Updated Home (wiki)" | Revision message after an edit with an empty note was "Update <title>" (seen live: Update plus the page name) [src: atlas:the-repository-wiki] | outdated case | Update the expected revision message in WIKI-013? |
| 7 | repository-wiki | WIKI-014 [src: import:qa/sources/old-cases.csv#WIKI-014] | Dialog buttons Cancel and Delete | Dialog buttons "No" and "Yes" [src: atlas:the-repository-wiki] | outdated case | Update the button names in WIKI-014? |
| 8 | repository-wiki | WIKI-015 [src: import:qa/sources/old-cases.csv#WIKI-015] | User is returned to "the wiki start page (Home)" | After "Yes" the user lands on the Pages list (seen live: /wiki/?action=_pages); no message [src: atlas:the-repository-wiki#R7] | outdated case | Update where the user lands in WIKI-015? |

## Matches the app
- WIKI-002: first-page title prefilled "Home" [src: atlas:the-repository-wiki]
- WIKI-003: title hint text [src: atlas:the-repository-wiki#M4], also seen live
- WIKI-005: note placeholder, seen live and [src: atlas:the-repository-wiki]
- WIKI-007: empty title does not save, no page created [src: atlas:the-repository-wiki#R1]
- WIKI-009: preview shows bold (observed in atlas) [src: atlas:the-repository-wiki]
- WIKI-010: Pages list heading, "Default Branch: main", New Page, "Last updated" [src: atlas:the-repository-wiki]
- WIKI-012: default message on create follows the pattern "Add <title>" (live: "Add reconqa-16cbf889"; the title is the page name)
- WIKI-017: "Table of Contents" shown for a page with a heading (live)
- WIKI-018: columns Author, SHA1, Message, Date and "1 Commits" header [src: atlas:the-repository-wiki]; "2 Commits" after an edit also seen live

## Not checked
- forbidden action: WIKI-016 (pages "_Sidebar" and "_Footer" cannot be created with the required test-data prefix). Sidebar/footer rendering stays untested.

## Also seen
- The wiki start URL redirects to the Pages list once the wiki has been emptied; the empty-state landing ("Welcome to the Wiki.") could not be reached again, so WIKI-001's other texts rest on the atlas.
- The repository creation form labels the option "Initialize Repository (Adds .gitignore, License and README)".
- The edit commit added by a rename showed 1 commit in the atlas, while an edit without rename showed 2 (see atlas R6).

## Flagged text
None.
