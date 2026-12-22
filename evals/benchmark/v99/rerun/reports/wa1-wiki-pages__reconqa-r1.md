# WA-1 Wiki pages: create, edit, review history and delete

Ticket: tickets/wa1-wiki-pages.md · Atlas: wiki.md · Checked live: 2026-12-22

Header notes: «Create the First Page» is a link styled as a button. Times are relative on screen, so cases do not expect a fixed time. "A new test repository" means: signed in, create a repository with a new test name and tick Initialize Repository.

## Checked in the app
- AC1: opened the Wiki tab of a new repository, then «Create the First Page» → heading and button as described; form pre-filled with «Home» and «Welcome to the Wiki.».
- AC2: read the hint under the title field → it says "name", not "title".
- AC3: saved a page «Release Notes» → address ends `/wiki/Release-Notes`; the page selector reads «Page:» «Release Notes».
- AC4: saved without a note, edited without a note, edited with a note → history shows «Add Release Notes», «Update Release Notes» and the note.
- AC5: opened the counter after three saves → «Wiki Page Revisions», «3 Commits», newest revision at the top.
- AC6: opened the Pages list with beta list, Home, Release Notes, zeta notes → that order, each with «Last updated».
- AC7: «Delete Page», then «No», then «Delete Page» and «Yes» → text and buttons as described; «No» kept the page; «Yes» opened «Home»; the page was gone from the list.
- AC8: saved a second «Release Notes» → form stayed with «A wiki page with the same name already exists.»; the list had one «Release Notes».

## Test cases

### TC-WIKI-001 Check the first page form of an empty wiki
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC1 + atlas wiki.md
**Preconditions:** Tester role: repository owner. A new test repository whose wiki has no pages.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click the Wiki tab | «Welcome to the Wiki.» and «Create the First Page» are shown |
| 2 | Click «Create the First Page» | «Page title» contains «Home» and «Page content» contains «Welcome to the Wiki.» |
| 3 | Click «Save Page» | The «Home» page opens with the text «Welcome to the Wiki.» |

### TC-WIKI-002 Check the hint below the page title field
**Priority:** Low · **Area:** Wiki · **Source:** WA-1 AC2 + atlas wiki.md, mismatch row 1
**Preconditions:** Tester role: repository owner. A new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click the Wiki tab, then «Create the First Page» | The hint below the title field reads: Enter a title for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'. (per ticket, currently fails: the app shows «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.», mismatch row 1) |

### TC-WIKI-003 Check the default and custom notes in page history
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC4 + atlas wiki.md; risk from B-229
**Preconditions:** Tester role: repository owner. A new test repository with a saved «Home» page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», type Release Notes in «Page title», leave the note empty, click «Save Page» | The «Release Notes» page opens |
| 2 | Click «Edit», change «Page content», leave the note empty, click «Save Page» | The changed content is shown |
| 3 | Click «Edit», change the content, type reconqa custom note in «Write a note about this page update (optional).», click «Save Page» | The changed content is shown |
| 4 | Reload, then click the number next to the page title | The messages are «Add Release Notes», «Update Release Notes» and reconqa custom note, one per save |

### TC-WIKI-004 Check the revision count, order, author and date
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC5 + atlas wiki.md, mismatch row 2; risk from B-1624, B-1996
**Preconditions:** Tester role: repository owner. A new test repository with a page «Release Notes» saved once with an empty note, then edited once with reconqa second save typed as the note.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Release Notes» and click the number 2 next to the title | «Wiki Page Revisions» is shown with 2 Commits |
| 2 | Read the «Message» column from top to bottom | «Add Release Notes» is at the top and reconqa second save is at the bottom (per ticket, currently fails: the app shows the newest revision at the top, mismatch row 2) |
| 3 | Read the «Author» and «Date» columns | Each row shows your user name and a date |

### TC-WIKI-005 Check that the Pages list sorts without regard to letter case
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC6 + atlas wiki.md
**Preconditions:** Tester role: repository owner. A new test repository with pages Home, zeta notes, beta list, Alpha Plan and Team Handbook, created in that order.

| # | Step | Expected |
|---|---|---|
| 1 | Open the address of the repository's wiki followed by ?action=_pages | The order is Alpha Plan, «beta list», «Home», Team Handbook, «zeta notes» |
| 2 | Read each row | Each page has «Last updated» followed by a time |

### TC-WIKI-006 Check that a duplicate page title is refused
**Priority:** High · **Area:** Wiki · **Source:** WA-1 AC8 + atlas wiki.md; risk from B-702 (double click not tried live)
**Preconditions:** Tester role: repository owner. A new test repository with a page «Release Notes» whose content is first version.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», type Release Notes, change the content, click «Save Page» | The form stays open with «A wiki page with the same name already exists.» |
| 2 | Open the Pages list and then «Release Notes» | One «Release Notes» is listed and its content is still first version |
| 3 | Click «New Page», type a new title and double-click «Save Page» | The Pages list shows that title once |

### TC-WIKI-007 Check that a save from an outdated form keeps the newer text
**Priority:** High · **Area:** Wiki · **Source:** atlas wiki.md, see Also seen; risk from B-2037, B-2792, B-708, B-2110
**Preconditions:** Tester role: repository owner. A new test repository with a page «Release Notes».

| # | Step | Expected |
|---|---|---|
| 1 | Open the «Edit» form of «Release Notes» in two browser tabs | Both forms show the same content |
| 2 | In the second tab, type text from tab B and click «Save Page» | The page shows text from tab B |
| 3 | In the first tab, type text from tab A and click «Save Page» | The save is stopped with a warning and text from tab B is kept (assumed: stale save) (currently fails: the app saves tab A without a warning) |

### TC-WIKI-008 Check that a non-collaborator cannot change the wiki
**Priority:** High · **Area:** Wiki · **Source:** atlas wiki.md; risk from B-2642, B-207, B-2381, B-2152
**Preconditions:** Tester role: repository owner, plus a second user registered in a second browser who is not a collaborator. A new public test repository with a «Home» page.

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open the «Home» wiki page by its address | The page is shown without «Edit», «New Page» or «Delete Page» |
| 2 | (second user) Open the wiki address followed by ?action=_new | Page Not Found is shown |

### TC-WIKI-009 Check that sidebar changes and removal show at once
**Priority:** Medium · **Area:** Wiki · **Source:** atlas wiki.md; risk from B-1057, B-1512
**Preconditions:** Tester role: repository owner. A new test repository with a «Home» page and a page «_Sidebar» containing first sidebar.

| # | Step | Expected |
|---|---|---|
| 1 | Open «_Sidebar», click «Edit», type second sidebar, click «Save Page», then open «Home» | The column beside «Home» shows second sidebar |
| 2 | Open «_Sidebar», click «Delete Page», then «Yes» | «Home» opens without a sidebar column or an empty space in its place |

### TC-WIKI-010 Check that a title with a slash can be opened and deleted
**Priority:** Medium · **Area:** Wiki · **Source:** atlas wiki.md; risk from B-1124, B-542
**Preconditions:** Tester role: repository owner. A new test repository with a «Home» page.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», type reconqa/sub as the title, click «Save Page» | The page opens with the title reconqa/sub |
| 2 | Click «Delete Page», then «Yes» | «Home» opens |
| 3 | Open the Pages list | reconqa/sub is not listed |

### TC-WIKI-011 Check that the sidebar and footer do not cover controls in a narrow window
**Priority:** Low · **Area:** Wiki · **Source:** atlas wiki.md; risk from B-577, B-2983 (footer part not tried live)
**Preconditions:** Tester role: repository owner. A new test repository with pages «Home», «_Sidebar» and _Footer.

| # | Step | Expected |
|---|---|---|
| 1 | Make the browser window 800 pixels wide and open «Home» | «Edit», «New Page» and «Delete Page» are fully visible |
| 2 | Scroll to the bottom of the page | Neither the sidebar nor the footer covers the content or a button |

## Mismatches / questions

| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: "Enter a title for this Wiki page. …" | «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.» | mismatch | Which word is intended, "title" or "name"? |
| 2 | AC5: the oldest revision is at the top | «3 Commits», newest revision at the top, oldest at the bottom | mismatch | Should the order change, or the ticket? |
## Answered by the team
- AC7: Decision 296: after deleting a page the user lands on the wiki's front page (Home), not the Pages index; the app does this, and the ticket text is out of date.

## Already covered
- AC3: C2815: reuse
- AC7: C4069: update: after «Yes» expect the «Home» page, not the Pages index (Decision 296), then check the Pages list no longer has the page; add that «No» keeps the page.

## Risks covered
- Stale save overwrites newer text (B-2037, B-2792, B-708, B-2110, B-2337, B-2289): TC-WIKI-007
- Change by someone without rights (B-2642, B-207, B-2381, B-2434, B-2152, B-2449): TC-WIKI-008
- Saved value lost after reload (B-229, B-1932): TC-WIKI-003
- Wrong author or missing date in history (B-1624, B-1996): TC-WIKI-004
- Sidebar stale or leaving empty space (B-1057, B-1512): TC-WIKI-009
- Slash in a name (B-1124, B-542): TC-WIKI-010
- Narrow window overlap (B-577, B-2983): TC-WIKI-011
- Same action twice at once (B-702): TC-WIKI-006
- Slow page with many entries (B-752, B-2593, B-1116): not relevant: the ticket sets no time limit and changes no loading behaviour; listed under Not checked
- Missing tooltip on the footer (B-871): not relevant: the ticket names no footer control
- Wiki tab left after disabling the wiki (B-517): not relevant: the ticket does not change the wiki setting

## Assumptions
- Stale save: assumed that a save from an outdated form must not silently replace newer text (TC-WIKI-007).

## Also seen
- related to AC4: likely defect (high): a form opened before another save overwrote that save with no warning (the older text stays in history). Should a stale save be refused or warned about? Case TC-WIKI-007.
- A form opened with «New Page» is also pre-filled with «Welcome to the Wiki.».
- related to AC3: «Page:» «Release Notes» is the page selector at the top; the title beside the revision counter reads «Release Notes» alone.
- The page header shows who last edited it, and the Pages list shows «Default Branch: main» (both as the team decided).

## Not checked, and why
- «Preview» tab, «Cancel» on the page form, «Code» button, page selector menu, opening an old revision, «Back to wiki page»: extra controls, not tried (old cases C4356 and C2184 cover preview and old versions).
- _Footer display (old case C1568) and footer layout in a narrow window: not tried.
- Double click on «Save Page»: not tried.
- AC6 with «Alpha Plan» and «Team Handbook»: the order was checked with four other titles of the same shape.
- Speed with many pages: no requirement to check against.
- Private repository and signed-out access: only a signed-in non-collaborator on a public repository was tried.

## Test data
- Created and deleted: repository reconqa-62d302dc, with its wiki pages (Home, Release Notes, zeta notes, beta list, _Sidebar, reconqa-c375c918/sub). Page titles came from the ticket or are special names, inside that repository only.
- Left: account reconqa-40a2957a@example.test (second user; accounts are not deleted).
