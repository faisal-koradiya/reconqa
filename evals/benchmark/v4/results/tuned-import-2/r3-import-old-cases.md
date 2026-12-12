# Import: old-cases.csv (2026-12-12)
18 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-wiki; checked live: 2026-12-12.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 6 (outdated case 6, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 11 cases · Checked live: 14 claims · Not checked: 2 (not explored 0, other reasons 2)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-wiki | WIKI-001 [src: import:qa/sources/old-cases.csv#WIKI-001] | Expects a "Create First Page" button | Link "Create the First Page" [src: atlas:repository-wiki#Wiki start (no pages)] | outdated case | Update the button name in WIKI-001? |
| 2 | repository-wiki | WIKI-004 [src: import:qa/sources/old-cases.csv#WIKI-004] | Expects the Page title field and the content editor are both empty on New Page | Title is empty, but the content editor is prefilled with "Welcome to the Wiki." on a wiki that already has pages [src: atlas:repository-wiki#New page] | outdated case | Is the prefilled content intended? If yes, update WIKI-004; if not, it is an app bug. |
| 3 | repository-wiki | WIKI-008 [src: import:qa/sources/old-cases.csv#WIKI-008] | Expects the message "Wiki page title already exists" | "() A wiki page with the same name already exists." [src: atlas:repository-wiki#M1] | outdated case | Update the expected message in WIKI-008? |
| 4 | repository-wiki | WIKI-011 [src: import:qa/sources/old-cases.csv#WIKI-011] | Expects a page called "Page History" | Heading "Wiki Page Revisions" [src: atlas:repository-wiki#Revisions] | outdated case | Update the page name in WIKI-011? |
| 5 | repository-wiki | WIKI-013 [src: import:qa/sources/old-cases.csv#WIKI-013] | Expects the revision message "Updated Home (wiki)" | Message is "Update" followed by the page title (seen live: Update plus the page title) [src: atlas:repository-wiki#Revisions] | outdated case | Update the default edit message in WIKI-013? The "2 Commits" part still holds. |
| 6 | repository-wiki | WIKI-014 [src: import:qa/sources/old-cases.csv#WIKI-014] | Expects the dialog buttons Cancel and Delete | Buttons "No" and "Yes" [src: atlas:repository-wiki#Delete page confirm] | outdated case | Update the button names in WIKI-014? |

## Matches the app
- WIKI-002: first page form is prefilled with `Home` [src: atlas:repository-wiki#R2]
- WIKI-003: hint text is the same [src: atlas:repository-wiki#M4]
- WIKI-005: note field label/placeholder text is the same (seen live as the field name "Write a note about this page update (optional).")
- WIKI-006: after save the page opens with "<user> edited this page", Edit, New Page, Delete Page (seen live). The URL rule "spaces become hyphens" is backed by [src: atlas:repository-wiki#R5]; with the test name (it has a hyphen) the URL used "+" instead, see Also seen.
- WIKI-009: Preview shows bold text and headings (seen live)
- WIKI-010: Pages list heading "Pages", "Default Branch: main", New Page link, rows with "Last updated" and relative time (seen live, [src: atlas:repository-wiki#Pages list])
- WIKI-012: default message on create is "Add" plus the page title (seen live: "Add <title>")
- WIKI-015: after confirming delete the user lands on the wiki start page and the page is gone from Pages (seen live, [src: atlas:repository-wiki#R8])
- WIKI-016: the _Sidebar text shows on other pages and _Sidebar is in the Pages list (seen live, [src: atlas:repository-wiki#R7]); the footer part is under Not checked
- WIKI-017: "Table of Contents" box lists the headings (seen live)
- WIKI-018: columns Author, SHA1, Message, Date and heading "N Commits" (seen live)

## Not checked
- setup differs: WIKI-016 (the `_Footer` part). `_Footer` is a reserved name and test pages must carry the test prefix, so it can't be created.
- person needed: WIKI-007. The "browser blocks the submit and asks to fill in the title" tooltip is the browser's own; the atlas only shows the form stays at `?action=_new` with no page text [src: atlas:repository-wiki#R4].

## Also seen
- A test title with a hyphen in its prefix ("reconqa-… QA Guide") gets the URL `…+QA+Guide.-` instead of hyphens; worth a case with a hyphenated title.
- "Initialize Repository" (WIKI-001 precondition) was not looked for; the wiki start page was checked in the atlas, not in a freshly created repo.
- WIKI-013 "2 Commits" holds for an edit without rename; after rename+edit the atlas saw 1 commit [src: atlas:repository-wiki#R9].

## Flagged text
None.
