# WA-1 Wiki pages: test cases and mismatches

Checked on 2026-12-22 against http://127.0.0.1:3001 (Gitea 28.4.0) as `labadmin`, in the new repository `labadmin/wa-test-wiki`. Guest and reader roles were not tested.

## Mismatches

| # | Where | Ticket or history says | App does | What to do |
|---|---|---|---|---|
| M1 | AC7, old case C4069 | After "Yes" you land on the "Pages" list | You land on the wiki front page (Home). The deleted page is gone from the Pages list | **The app is right.** Decision 296 replaces decision 2. Update AC7 and C4069 |
| M2 | AC2 | Hint reads "Enter a **title** for this Wiki page. …" | "Enter a **name** for this Wiki page. …" | Product to choose the wording; no decision found |
| M3 | AC5 | Oldest revision at the top | Newest at the top ("Fix typo note", "Update Release Notes", "Add Release Notes") | Product to confirm. No decision found; newest first looks like the intended history order, so the ticket is probably wrong |
| M4 | Not in ticket; bug B-2037 (marked Done) | A second save from an outdated form loses the first edit without warning | **Still happens.** Tab A saved, then tab B saved: the page shows only B's text, with no warning | Reopen B-2037. Its severity is "Low", but page content is replaced, so raise it |

M4 was checked on the current page only. Tab A's text may still be in the revision history; that was not checked.

## Acceptance criteria results

| AC | Result |
|---|---|
| 1 Empty wiki, pre-filled first page | Pass |
| 2 Hint below title | **Fail** (M2) |
| 3 "Release Notes" address and heading | Pass |
| 4 Default and custom history notes | Pass |
| 5 Revision counter, "<n> Commits", order | Counter and "3 Commits" pass; order **fails** (M3) |
| 6 Alphabetical list with "Last updated" | Pass |
| 7 Delete confirmation and destination | Dialog, "No" and removal pass; destination differs from the ticket (M1) |
| 8 Duplicate title | Pass |

## Test cases

Common precondition: you are logged in as the repository owner (maintainer) of a test repository created with "Initialize Repository" ticked. Run TC-01 first, on a repository with no wiki.

| ID | Section | Title | Steps | Expected | Priority | Source | Result |
|---|---|---|---|---|---|---|---|
| TC-01 | Wiki | Check the first page form on an empty wiki | 1. Open the Wiki tab. 2. Press "Create the First Page". | Step 1 shows "Welcome to the Wiki." and the button. The form has title "Home" and content "Welcome to the Wiki.". | Medium | AC1 | Pass |
| TC-02 | Wiki | Check the hint on the page form | 1. Open New Page. 2. Read the text below the title field. | "Enter a title for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." is shown. | Low | AC2 | Fail (M2) |
| TC-03 | Wiki | Check that a two-word title gets a dashed address | 1. Open New Page. 2. Type title "Release Notes" and any text. 3. Press "Save Page". | The address ends in /wiki/Release-Notes and the heading is "Page: Release Notes". | Medium | AC3, C2815 | Pass |
| TC-04 | Wiki | Check the default history notes | 1. Create "Release Notes" with an empty note. 2. Edit the text, leave the note empty and save. 3. Open the revisions. | "Add Release Notes" and "Update Release Notes" are listed. | Medium | AC4 | Pass |
| TC-05 | Wiki | Check that a filled-in note is recorded on a first save | 1. Create a page with the note "My first note". 2. Open its revisions. | "My first note" is listed instead of "Add <title>". | Medium | AC4 | Pass |
| TC-06 | Wiki | Check that a filled-in note is recorded on an edit | 1. Edit a page with the note "Fix typo note". 2. Open its revisions. | "Fix typo note" is listed instead of "Update <title>". | Medium | AC4 | Pass |
| TC-07 | Wiki | Check the revision counter and list | 1. Save a page three times. 2. Press the counter next to the heading. | "Wiki Page Revisions" and "3 Commits" are shown. Each row has a date. | Medium | AC5, B-1996 | Pass |
| TC-08 | Wiki | Check the order of revisions | 1. Open the revisions of a page saved three times. | The oldest revision is at the top. | Low | AC5 | Fail (M3) |
| TC-09 | Wiki | Check the order of the Pages list | 1. Create "zeta notes", "beta list", "Team Handbook" and "Alpha Plan". 2. Open the Pages list. | The order is Alpha Plan, beta list, Home, Team Handbook, zeta notes (plus any other pages in their places). Each has "Last updated" and a time. | Low | AC6 | Pass |
| TC-10 | Wiki | Check that "No" keeps the page | 1. Open "beta list". 2. Press "Delete Page". 3. Press "No". | The dialog reads 'Deleting the wiki page "beta list" cannot be undone. Continue?' with "No" and "Yes". The page stays. | High | AC7 | Pass |
| TC-11 | Wiki | Check that "Yes" deletes the page | 1. Open "beta list". 2. Press "Delete Page". 3. Press "Yes". 4. Open the Pages list. | After step 3 the Home page is shown. "beta list" is not in the list. | High | AC7, Decision 296, replaces C4069 | Pass |
| TC-12 | Wiki | Check that a duplicate title is refused | 1. Open New Page. 2. Type the title of an existing page and new text. 3. Press "Save Page". 4. Open the existing page and the Pages list. | "A wiki page with the same name already exists." is shown on the form. The old text is unchanged and there is no second page. | High | AC8 | Pass |
| TC-13 | Wiki | Check that a second editor cannot silently overwrite a save | 1. Open one page for editing in two tabs. 2. Change and save tab A. 3. Change and save tab B. | Tab B shows a warning that the page has changed, and tab A's text is kept. | High | B-2037 | **Fail** (M4) |
| TC-14 | Wiki | Check a title with a question mark | 1. Create a page "FAQ?". 2. Open the Pages list. 3. Click "FAQ?". | The "FAQ?" page opens with its text. | Medium | B-1688 | Pass |
| TC-15 | Wiki | Check a title with a slash | 1. Create a page "CI/CD setup". 2. Open the Pages list. 3. Click "CI/CD setup". | The page opens with its text. | Medium | B-2113 | Pass |
| TC-16 | Wiki | Check the sidebar and footer pages | 1. Create "_Sidebar" with text. 2. Create "_Footer" with text. 3. Open Home. | Both texts are shown with the Home page. | Low | C4178, C1568 | Pass (text shown; position not checked) |
| TC-17 | Wiki | Check that an edited sidebar is shown at once | 1. Edit "_Sidebar" and save. 2. Open Home. | The new sidebar text is shown without a hard reload. | Medium | B-1057 | Pass |
| TC-18 | Wiki | Check a link between two pages | 1. Add [[Release Notes]] to a page and save. 2. Click the link. | The "Release Notes" page opens. | Medium | C3405 | Pass |
| TC-19 | Wiki | Check a table in a page | 1. Add a three-column Markdown table to a page. 2. Save. | The table is shown with a header row of three cells. | Low | C2157 | Pass (borders not checked) |
| TC-20 | Wiki | Check the Preview tab | 1. Open New Page. 2. Type "# Heading" and a list. 3. Press "Preview". | The heading and list are shown formatted. | Low | C4356 | Pass |
| TC-21 | Wiki | Check that Cancel does not save | 1. Open Home and press "Edit". 2. Change the text. 3. Press "Cancel". 4. Accept the leave-page prompt. | Home shows the old text. | Medium | C2208 | Pass |
| TC-22 | Wiki | Check an old version of a page | 1. Open the revisions of a page edited twice. 2. Click the SHA of the oldest one. | The first version's text is shown. | Low | C2184 | Pass (shown as a commit diff) |

## Not covered

- External wiki (C2657, decision 178) and switching the wiki off (C3944, B-517).
- Page deletion when there is no Home page, and deletion of Home itself.
- Removing "_Sidebar" (B-1512), and history author for web edits beyond the owner's own (B-1624).
- German language, narrow window, dark theme, slow connection and performance cases.
