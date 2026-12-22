# WA-1 Wiki pages: test cases

Ticket: tickets/wa1-wiki-pages.md · Atlas: wiki.md · Checked live: 2026-12-22

"Test repository" means a new repository of the tester's own, created with the Initialize Repository box ticked. Times move and are not compared.

## Checked in the app
- AC1: opened the Wiki tab of a new repository, clicked «Create the First Page» → welcome heading, button, title «Home» and content «Welcome to the Wiki.» shown.
- AC2: read the hint below the title field → it says "name" where the ticket says "title".
- AC3: saved a page titled Release Notes → address ends in /wiki/Release-Notes; the top of the page reads «Page:» Release Notes.
- AC4: saved, edited with an empty note, edited with a note → history shows «Add Release Notes», «Update Release Notes» and the typed note.
- AC5: clicked the counter → «Wiki Page Revisions», «3 Commits», newest revision at the top.
- AC6: created Alpha Plan, beta list, zeta notes beside Home and Release Notes, opened the list → case-insensitive order, each with «Last updated».
- AC7: «Delete Page», «No», then again and «Yes» → dialog text and buttons as described; after «Yes» the wiki front page (Home) opened.
- AC8: saved a second page titled Release Notes → «A wiki page with the same name already exists.»; the list shows one Release Notes.

## Cases

### TC-WIKI-001 Check the first wiki page form is pre-filled
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC1 + atlas wiki.md
**Preconditions:** Role: repository owner. A new test repository with no wiki page.

| # | Step | Expected |
|---|---|---|
| 1 | Open the test repository and click the Wiki tab | The heading «Welcome to the Wiki.» and the button «Create the First Page» are shown |
| 2 | Click «Create the First Page» | The title field holds «Home» and the content field holds «Welcome to the Wiki.» |

### TC-WIKI-002 Check the hint below the page title field
**Priority:** Low · **Area:** Wiki · **Source:** WA-1 AC2 + atlas wiki.md, mismatch row 1
**Preconditions:** Role: repository owner. A new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Wiki tab and click «Create the First Page» | Below the title field the hint reads "Enter a title for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." (per ticket, currently fails: the app shows «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.», mismatch row 1) |

### TC-WIKI-003 Check the default and custom history notes
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC4 + atlas wiki.md; past bugs B-1624, B-1996, B-229
**Preconditions:** Role: repository owner. A test repository with a saved Home page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», type the title Release Notes, leave the note field empty, click «Save Page» | The page Release Notes opens |
| 2 | Click «Edit», change the text, leave the note empty, click «Save Page», then reload | The changed text is still shown |
| 3 | Click «Edit», change the text, type a note in «Write a note about this page update (optional).», click «Save Page» | The revision counter shows 3 |
| 4 | Click the revision counter | The messages are «Add Release Notes», «Update Release Notes» and your typed note; each row shows your user name as author and a date |

### TC-WIKI-004 Check the revision list count and order
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC5 + atlas wiki.md, mismatch row 2
**Preconditions:** Role: repository owner. A test repository with a page saved once and then edited twice, with the notes first, second and third.

| # | Step | Expected |
|---|---|---|
| 1 | Open the page and click the number next to its title | «Wiki Page Revisions» is shown with «3 Commits» |
| 2 | Read the messages from top to bottom | The order is first, second, third, oldest at the top (per ticket, currently fails: the app shows third, second, first, mismatch row 2) |

### TC-WIKI-005 Check the Pages list order ignores letter case
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC6 + atlas wiki.md; past bugs B-752, B-2593
**Preconditions:** Role: repository owner. A test repository with the pages Home, zeta notes, beta list, Team Handbook and Alpha Plan, created in that order.

| # | Step | Expected |
|---|---|---|
| 1 | Open the address of the test repository followed by /wiki?action=_pages | The list opens within a few seconds |
| 2 | Read the titles from top to bottom | Alpha Plan, beta list, Home, Team Handbook, zeta notes |
| 3 | Look at each row | Each row shows «Last updated» followed by the time |

### TC-WIKI-006 Check answering No in the delete dialog keeps the page
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC7 + atlas wiki.md
**Preconditions:** Role: repository owner. A test repository with a Home page and a page titled zeta notes.

| # | Step | Expected |
|---|---|---|
| 1 | Open zeta notes and click «Delete Page» | The dialog reads «Deleting the wiki page "zeta notes" cannot be undone. Continue?» with the buttons «No» and «Yes» |
| 2 | Click «No» | The page zeta notes stays open with its text |

### TC-WIKI-007 Check a duplicate page title is refused
**Priority:** High · **Area:** Wiki · **Source:** WA-1 AC8 + atlas wiki.md
**Preconditions:** Role: repository owner. A test repository with a page Release Notes holding the text original.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», type the title Release Notes and the text duplicate, click «Save Page» | The form stays open with «A wiki page with the same name already exists.» |
| 2 | Open the address of the test repository followed by /wiki?action=_pages | Release Notes is listed once |
| 3 | Click Release Notes | The text is still original |

### TC-WIKI-008 Check a second editor cannot silently overwrite a page
**Priority:** High · **Area:** Wiki · **Source:** WA-1 risk from past bugs B-2037, B-708, B-2792, B-2110 + atlas wiki.md, mismatch row 3
**Preconditions:** Role: repository owner. A test repository with a page Release Notes.

| # | Step | Expected |
|---|---|---|
| 1 | Open the page in two browser tabs and click «Edit» in both | Both tabs show the form |
| 2 | In the second tab replace the text with second, click «Save Page» | The page shows second |
| 3 | In the first tab replace the text with first, click «Save Page» | The text second is not replaced without a warning (currently fails: the page shows first and no warning appears, mismatch row 3) |

### TC-WIKI-009 Check a non-collaborator cannot edit by address
**Priority:** High · **Area:** Wiki · **Source:** WA-1 risk from past bugs B-2449, B-207, B-2642, B-1406 + atlas wiki.md
**Preconditions:** Role: signed-in user who is not a collaborator (register a second user with a new test email in a second browser). A public test repository of another user with a page Release Notes.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the page address followed by ?action=_edit | «404 Not Found» is shown and no edit form appears |

### TC-WIKI-010 Check a title with a slash and a space opens and saves
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 risk from past bugs B-2883, B-1124, B-542 + atlas wiki.md
**Preconditions:** Role: repository owner. A test repository with a Home page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», type the title docs/setup guide, click «Save Page» | The address ends in /wiki/docs%2Fsetup-guide and the title reads docs/setup guide |
| 2 | Open the Pages list and click docs/setup guide | The same page opens |

### TC-WIKI-011 Check sidebar and footer changes show without a hard reload
**Priority:** Low · **Area:** Wiki · **Source:** WA-1 risk from past bugs B-1057, B-1512 (inferred, not checked live) + atlas wiki.md
**Preconditions:** Role: repository owner. A test repository with a Home page and pages titled _Sidebar and _Footer, each with one line of text.

| # | Step | Expected |
|---|---|---|
| 1 | Open _Sidebar, click «Edit», change the line, click «Save Page», open Home | The new sidebar line is shown |
| 2 | Open _Sidebar, click «Delete Page», click «Yes», open Home | No sidebar line and no empty column is shown |
| 3 | Repeat both steps with _Footer | The footer follows the change and leaves no empty space after removal |

### TC-WIKI-012 Check wiki page layout in a narrow window with a long title
**Priority:** Low · **Area:** Wiki · **Source:** WA-1 risk from past bugs B-577, B-2983, B-515 (inferred, not checked live) + atlas wiki.md
**Preconditions:** Role: repository owner. A test repository with _Sidebar and _Footer pages and a page whose title is 200 letters with no spaces.

| # | Step | Expected |
|---|---|---|
| 1 | Open the long-titled page and narrow the window to 800 px | «Edit», «New Page» and «Delete Page» are visible and not covered |
| 2 | Scroll to the bottom | The sidebar, footer and title do not overlap or run off the screen |

### TC-WIKI-013 Check revision paging shows each revision once
**Priority:** Low · **Area:** Wiki · **Source:** WA-1 risk from past bugs B-2606, B-2742, B-1116 (inferred, not checked live) + atlas wiki.md
**Preconditions:** Role: repository owner. A test repository with a page edited 60 times, each with a numbered note.

| # | Step | Expected |
|---|---|---|
| 1 | Open the page and click the number next to its title | The list opens within a few seconds |
| 2 | Read every row, moving to further pages if page links are shown | Each numbered note appears exactly once |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: hint "Enter a title for this Wiki page. …" | «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.» | mismatch | Should the hint say "title" or "name"? |
| 2 | AC5: oldest revision at the top | Newest revision at the top | mismatch | Is the ticket or the app right about the order? |
| 3 | AC4 area (history of edits); nothing about two editors | A save from an older tab replaces newer text with no warning (the earlier version stays in history) | likely defect (high) | Should the app warn or refuse when the page changed since the form was opened? |

## Answered by the team
- AC7: Decision 296: after «Yes» the user lands on the wiki front page (Home), not the Pages list; the ticket text is out of date (it follows the replaced Decision 2).

## Already covered
- AC3: C2815: reuse
- AC7: C4069: update: it expects the Pages index after «Yes»; per Decision 296 it must expect the wiki front page (Home) and then check the Pages list no longer shows the page

## Risks covered
- Concurrent edits overwrite each other: B-2037, B-708, B-2792, B-2110, B-2337, B-2289, B-702: TC-WIKI-008
- Wrong author, empty date, value lost after reload: B-1624, B-1996, B-229: TC-WIKI-003
- Access by direct address or by a low role: B-2449, B-207, B-2642, B-1406, B-2381: TC-WIKI-009
- Names with slash or space break links: B-2883, B-1124, B-542: TC-WIKI-010
- Sidebar or footer stale or leaving a gap: B-1057, B-1512: TC-WIKI-011
- Overlap or overflow in a narrow window: B-577, B-2983, B-515: TC-WIKI-012
- Paging repeats and slow long lists: B-2606, B-2742, B-752, B-2593, B-1116: TC-WIKI-013, TC-WIKI-005
- Wrong error message about another field: B-384, B-3051: TC-WIKI-007 (checks the message text)
- Deleted items still offered: B-1720: not relevant: about tags; the deleted wiki page is checked by C4069

## Also seen
- related to AC3: the text «Page:» Release Notes is the page selector; the title next to the revision counter reads Release Notes without "Page:".
- The page header shows «labadmin edited this page» (Decision 43).
- The Pages list shows «Default Branch: main» (Decision 216).

## Not checked, and why
- «Cancel», «Preview», «Code», «Copy hash», «Back to wiki page», editor toolbar: not tried, outside the criteria (Cancel and Preview have old cases C2208, C4356).
- _Sidebar and _Footer behaviour, narrow window, long titles, many revisions: not checked live (TC-WIKI-011 to 013 are inferred from past bugs).

## Test data
- Created and deleted: repository reconqa-1feb4df9 with its wiki pages (page titles followed the ticket's examples).
- Left: account reconqa-54776ecc@example.test (accounts are not deleted).
