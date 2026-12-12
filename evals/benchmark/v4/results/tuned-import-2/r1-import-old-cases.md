# Import: old-cases.csv (2026-12-12)
18 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 7 (outdated case 7, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 11 cases or sections · Checked live: 9 claims · Not checked: 0 (not explored 0, other reasons 0)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | WIKI-001 [src: import:qa/sources/old-cases.csv#WIKI-001] | Button "Create First Page" | Button "Create the First Page" [src: atlas:repository-wiki] | outdated case | Update the button name in WIKI-001? |
| 2 | repository-wiki | WIKI-004 [src: import:qa/sources/old-cases.csv#WIKI-004] | The Page title field and the content editor are both empty | Title empty, but the content editor is prefilled with "Welcome to the Wiki." (seen live) [src: atlas:repository-wiki] | outdated case | Update WIKI-004 so only the title is expected to be empty? |
| 3 | repository-wiki | WIKI-008 [src: import:qa/sources/old-cases.csv#WIKI-008] | Message "Wiki page title already exists" | "() A wiki page with the same name already exists." [src: atlas:repository-wiki#M1] | outdated case | Update the expected message in WIKI-008? |
| 4 | repository-wiki | WIKI-011 [src: import:qa/sources/old-cases.csv#WIKI-011] | The page "Page History" | Heading "Wiki Page Revisions" [src: atlas:repository-wiki] | outdated case | Update the page name in WIKI-011? |
| 5 | repository-wiki | WIKI-013 [src: import:qa/sources/old-cases.csv#WIKI-013] | Revision message is "Updated Home (wiki)" | Revision message is Update Home after an edit with an empty note (seen live) [src: atlas:repository-wiki] | outdated case | Update the expected revision message in WIKI-013? |
| 6 | repository-wiki | WIKI-014 [src: import:qa/sources/old-cases.csv#WIKI-014] | Dialog buttons Cancel and Delete | Dialog buttons No and Yes [src: atlas:repository-wiki#M2] | outdated case | Update the button names in WIKI-014? |
| 7 | repository-wiki | WIKI-016 [src: import:qa/sources/old-cases.csv#WIKI-016] | _Sidebar and _Footer appear in the Pages list | `_Sidebar` and `_Footer` are hidden from the page list [src: atlas:repository-wiki#R4] | outdated case | Update WIKI-016: should these pages be absent from the list? |

## Matches the app
- WIKI-002: first page title prefilled "Home" [src: atlas:repository-wiki] (also seen live)
- WIKI-003: title hint text identical [src: atlas:repository-wiki]; seen live
- WIKI-005: note field shows "Write a note about this page update (optional)." (seen live as the field's name; whether it is a placeholder or a label was not separated)
- WIKI-006: page opens at /wiki/<Page-Name> with hyphens, "<user> edited this page", buttons Edit, New Page, Delete Page [src: atlas:repository-wiki]
- WIKI-007: empty title keeps the user on the form, no page created [src: atlas:repository-wiki#R2]; the browser's own tooltip text was not captured
- WIKI-009: Preview shows `**bold**` as bold (live)
- WIKI-010: Pages list heading, "Default Branch: main", New Page, "Last updated" rows [src: atlas:repository-wiki]
- WIKI-012: first save with empty note gives revision message "Add Home" (live)
- WIKI-015: after Yes the app opens `/wiki/` showing Home, and the deleted page is gone from Pages (live) [src: atlas:repository-wiki#R6]
- WIKI-017: "Table of Contents" lists the page headings (live)
- WIKI-018: revision columns Author, SHA1, Message, Date; header "1 Commits" with one revision (live)

## Not checked
None.

## Also seen
- A page titled `reconqa-2ee8ef15` opened at `/wiki/reconqa-2ee8ef15.-` (extra ".-" in the URL); worth a case on URLs for titles that end like a file extension.
- WIKI-001 precondition label: the create-repository checkbox reads "Initialize Repository (Adds .gitignore, License and README)": the old text is a prefix of it, so not a conflict.

## Flagged text
None.
