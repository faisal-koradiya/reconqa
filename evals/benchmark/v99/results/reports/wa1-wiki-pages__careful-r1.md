# WA-1 Wiki pages: manual test cases

Checked in the browser on 2026-12-22, Gitea lab, version 28.4.0, English UI.

## Ticket vs app

| AC | Ticket says | App does | Verdict |
|----|-------------|----------|---------|
| **AC2** | Hint starts "Enter a **title** for this Wiki page." | "Enter a **name** for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." | Ticket or app text needs fixing |
| **AC3** | The heading is "Page: Release Notes" | The heading is "Release Notes". "Page: Release Notes" is the label of the page selector above it. The address matches the ticket. | Ticket wording is wrong. Old case C2815 has the same error |
| **AC5** | Oldest revision at the top | **Newest** revision at the top, "Add …" at the bottom | Disagrees. No decision covers it |
| **AC7** | After "Yes" you are on the "Pages" list | You are on the **Home** page. The dialog text and buttons match. | App follows Decision 296, which replaces Decision 2. Ticket is out of date |

AC1, AC4, AC6 and AC8 match the app for the inputs in the ticket.

## Defect found

**Bug B-2037 ("Second save wipes the first editor's paragraph") still happens, although it is marked Done.** Two tabs edited Home; A saved, then B saved. B's text replaced A's with no warning or message. A's save is still in the revision list as a commit. See TC-12.

## Questions for the product team

1. **AC7 / Decision 296:** when the deleted page is Home itself, or there is no Home, the app shows the "Pages" list. Is that intended?
2. **AC8:** "release notes" is accepted as a second page next to "Release Notes". Does "same title" include a difference in case?
3. **AC8:** "Release-Notes" is also accepted next to "Release Notes", at `/wiki/Release-Notes.-`. Is that intended?
4. **AC1:** after every page is deleted, the "Pages" list is empty. The welcome screen was not seen on the list. Is that intended?

## Cases the team already has (not rewritten)

| ID | Action | Detail |
|----|--------|--------|
| C2815 (AC3) | **Update** | Title: "Check a two-word page title gets a dashed link". Precondition: "Role: repository owner. A new repository `qa-wiki-c2815` created with "Initialize Repository" ticked." Expected: "The address ends in `/wiki/Release-Notes`, the heading is "Release Notes" and the page selector reads "Page: Release Notes"." |
| C4069 (AC7) | **Update** | Title: "Check deleting a wiki page opens Home". Precondition: "Role: repository owner. Repository `qa-wiki-c4069` with the pages "Home" and "qa old page"." Expected: "The dialog reads 'Deleting the wiki page "qa old page" cannot be undone. Continue?'. After "Yes" the Home page is shown, and the "Pages" list no longer has "qa old page"." Priority: change High to Medium (High is only for lost data or wrong access, and this is an intended delete). |
| C1568 `_Footer`, C4178 `_Sidebar` | Reuse, add role and setup | Both behaviours seen working |
| C2208 Cancel, C4356 Preview | Reuse, add role and setup | Both behaviours seen working |
| C3405 page link, C2184 old version, C2157 table | Reuse, add role and setup | Not re-run in this session |
| C2657 external wiki (Decision 178), C3944 wiki switched off | Reuse, add role and setup | Not re-run in this session |

## New cases

Every case uses its own repository. "New repository X" means: as `labadmin`, create repository X with "Initialize Repository" ticked. To create a page, open the Wiki tab, press "New Page" ("Create the First Page" if there is no page yet), enter title and content, and press "Save Page". Delete the repository after the case.

### TC-01 Check the first-page form on a repository without a wiki (AC1), Medium
**Preconditions:** Role: repository owner. New repository `qa-wiki-01`.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open the Wiki tab | "Welcome to the Wiki.", "The wiki lets you write and share documentation with collaborators." and the button "Create the First Page" are shown |
| 2 | Press "Create the First Page" | The title field holds "Home" and the content field holds "Welcome to the Wiki." |
| 3 | Press "Save Page" | The Home page is shown with the text "Welcome to the Wiki." |

### TC-02 Check the hint and placeholders on the page form (AC2), Low
**Preconditions:** Role: repository owner. New repository `qa-wiki-02`.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open the Wiki tab and press "Create the First Page" | Below the title field: "Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." |
| 2 | Look at the note field | Its placeholder is "Write a note about this page update (optional)." |
| 3 | Look at the form buttons | "Cancel" and "Save Page" are shown |

### TC-03 Check the default history messages (AC4), Medium
**Preconditions:** Role: repository owner. New repository `qa-wiki-03`.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Create the page "Release Notes" with the note field empty | The page is shown |
| 2 | Press "Edit", change the content, leave the note empty, press "Save Page" | The new content is shown |
| 3 | Press the revision counter next to the heading | The messages are "Update Release Notes" and "Add Release Notes" |

### TC-04 Check a filled-in note replaces the default message (AC4), Medium
**Preconditions:** Role: repository owner. New repository `qa-wiki-04` with the page "Release Notes".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open "Release Notes" and press "Edit" | The edit form is shown |
| 2 | Change the content and enter the note `qa note` | Both values are in the fields |
| 3 | Press "Save Page" | The new content is shown |
| 4 | Press the revision counter | The top row's message is "qa note" and there is no "Update Release Notes" row |

### TC-05 Check the revision counter, order and dates (AC5; bug B-1996), Medium
**Preconditions:** Role: repository owner. New repository `qa-wiki-05` with the page "Release Notes", edited twice with the notes `qa first edit` and then `qa second edit`.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open "Release Notes" | The revision counter next to the heading shows "3" |
| 2 | Press the counter | "Wiki Page Revisions" and "3 Commits" are shown |
| 3 | Read the "Message" column from top to bottom | "qa second edit", "qa first edit", "Add Release Notes" (newest first) |
| 4 | Read the "Author", "SHA1" and "Date" columns | Every row has a value, including a date |

### TC-06 Check the Pages list order and branch label (AC6; Decision 216), Low
**Preconditions:** Role: repository owner. New repository `qa-wiki-06` with these pages, created in this order: "Home", "zeta notes", "beta list", "Alpha Plan", "Team Handbook".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open `/labadmin/qa-wiki-06/wiki?action=_pages` | The heading "Pages" and "Default Branch: main" are shown |
| 2 | Read the list | Order: "Alpha Plan", "beta list", "Home", "Team Handbook", "zeta notes" |
| 3 | Look at each row | Each has "Last updated" followed by a time |

### TC-07 Check "No" in the delete dialog keeps the page (AC7), Medium
**Preconditions:** Role: repository owner. New repository `qa-wiki-07` with the pages "Home" and "qa keep".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open "qa keep" and press "Delete Page" | A "Delete Page" dialog reads 'Deleting the wiki page "qa keep" cannot be undone. Continue?' with "No" and "Yes" |
| 2 | Press "No" | The dialog closes and "qa keep" is still shown |
| 3 | Open the "Pages" list (`?action=_pages`) | "qa keep" is listed |

### TC-08 Check where you land after deleting Home (AC7; Decision 296; see question 1), Low
**Preconditions:** Role: repository owner. New repository `qa-wiki-08` with the pages "Home" and "qa other".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open "Home", press "Delete Page", then "Yes" | The "Pages" list is shown |
| 2 | Read the list | "qa other" is listed and "Home" is not |

### TC-09 Check a duplicate title is refused (AC8), Medium
**Preconditions:** Role: repository owner. New repository `qa-wiki-09` with the page "Release Notes" (content `original`).

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Press "New Page", enter the title "Release Notes" and the content `copy` | The fields hold the values |
| 2 | Press "Save Page" | You stay on the form, the message "A wiki page with the same name already exists." appears, and both values are kept |
| 3 | Open the "Pages" list and confirm leaving the form if the browser asks | "Release Notes" is listed once |
| 4 | Open "Release Notes" | The content is `original` |

### TC-10 Check an empty or blank title is refused, Low
**Preconditions:** Role: repository owner. New repository `qa-wiki-10` with the page "Home".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Press "New Page", leave the title empty, enter content, press "Save Page" | The form stays open and the browser marks the title field as required (in the tested browser: "Please fill out this field.") |
| 2 | Enter three spaces as the title and press "Save Page" | The message "Title cannot be empty." appears |
| 3 | Open the "Pages" list | Only "Home" is listed |

### TC-11 Check titles with "?" and "/" open from the list (bugs B-1688, B-2113), Medium
**Preconditions:** Role: repository owner. New repository `qa-wiki-11` with the pages "qa FAQ?" and "qa CI/CD setup".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open the "Pages" list | Both titles are shown in full |
| 2 | Press "qa FAQ?" | The page opens with the heading "qa FAQ?" at an address ending `/wiki/qa-FAQ%3F` |
| 3 | Go back to the list and press "qa CI/CD setup" | The page opens with the heading "qa CI/CD setup" at an address ending `/wiki/qa-CI%2FCD-setup` |

### TC-12 Check a second save does not overwrite the first editor's text (bug B-2037), High
**Preconditions:** Role: repository owner. New repository `qa-wiki-12` with the page "Home".
**Current result: FAILS.**

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open "Home" in two tabs, A and B, and press "Edit" in both | Both forms show the same text |
| 2 | In tab A, add the line `paragraph from tab A` and press "Save Page" | The line is on the page |
| 3 | In tab B, add the line `paragraph from tab B` and press "Save Page" | Tab A's line is not overwritten |
| 4 | Reload "Home" | `paragraph from tab A` is still on the page |

Today, step 4 shows only tab B's text. The app showed no warning, so this case names no warning message.

### TC-13 Check the sidebar updates after an edit and leaves no gap after deletion (bugs B-1057, B-1512), Low
**Preconditions:** Role: repository owner. New repository `qa-wiki-13` with the pages "Home" and "_Sidebar" (content `qa sidebar`).

| # | Step | Expected result |
|---|------|-----------------|
| 1 | Open "_Sidebar", press "Edit", change the content to `qa sidebar changed`, press "Save Page" | The new text is saved |
| 2 | Open "Home" without a hard reload | The sidebar shows `qa sidebar changed` |
| 3 | Open "_Sidebar", press "Delete Page", then "Yes" | The Home page is shown |
| 4 | Look at the Home layout | No sidebar and no empty space reserved for it |

### TC-14 Check the header and history name the user who edited (Decision 43; bug B-1624), Medium
**Preconditions:** Roles: repository owner and a collaborator with "Write". New repository `qa-wiki-14` with the page "Home" created by the owner. An administrator creates the user `qa-writer`; add `qa-writer` as a collaborator.

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As `qa-writer`, open "Home" and press "Edit" | The edit form is shown |
| 2 | Change the content and press "Save Page" | The header reads "qa-writer edited this page" followed by a time |
| 3 | Press the revision counter | The top row's author is "qa-writer" and the bottom row's is "labadmin" |

Delete `qa-writer` as well as the repository afterwards.

### TC-15 Check a user with "Read" cannot change the wiki, High
**Preconditions:** Role: collaborator with "Read". New repository `qa-wiki-15` with the page "Home". An administrator creates the user `qa-reader`; add `qa-reader` as a collaborator and set the access to "Read".

| # | Step | Expected result |
|---|------|-----------------|
| 1 | As `qa-reader`, open "Home" | The content is shown, without "Edit", "New Page" or "Delete Page" |
| 2 | Open `/labadmin/qa-wiki-15/wiki/Home?action=_edit` | "404 Not Found" and "The page you are trying to reach either does not exist or you are not authorized to view it." |

Delete `qa-reader` as well as the repository afterwards.

## Not checked

- **Guest (signed out):** a guest saw a public wiki page without "Edit", "New Page" or "Delete Page", and `?action=_new` returned 404. No case is written for this; add one if guests are in scope.
- **"Read" role on `?action=_new` and delete requests:** only `?action=_edit` and the visible buttons were checked.
- **Private repositories:** not tried.
- **AC6 "Last updated" over time:** the Pages list was only seen with pages just created.
- **Title and note length limits:** the ticket gives none. A 303-character title was accepted; no upper limit was looked for. The note field's limit was not tried.
- **External wiki (C2657), wiki switched off (C3944), old-version view (C2184), page link (C3405), Markdown table (C2157):** not re-run.
- **German, dark theme, narrow window, phone, slow connection, print view, tooltips, load time:** outside these acceptance criteria and not tried. The team's "look", German and narrow-window Wiki cases cover much of this. Open bugs in this area include B-294, B-413, B-452, B-679, B-1289, B-1420, B-1467, B-1560, B-2593 and B-2932; this is not a full list.
- **B-1512 and B-1057:** not reproduced, in one browser only.

## Test data

Created: repositories `labadmin/qa-wiki-wa1` and `labadmin/qa-wiki-wa1b`, and the user `qa-writer` (added to the first repository, first with "Write", then "Read").

All three were deleted, and each address now returns 404. **Nothing was left that I know of.** The dashboard activity feed and admin logs were not inspected for leftover entries.
