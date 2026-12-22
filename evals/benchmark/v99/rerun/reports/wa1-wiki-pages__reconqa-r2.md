# WA-1 Wiki pages: test cases

Ticket: tickets/wa1-wiki-pages.md · Atlas: wiki.md · Checked live: 2026-12-22

Common setup: "a new wiki repository" means a repository the tester creates for the case, with "Initialize Repository" ticked and no wiki pages yet. The tester owns it. Addresses below are relative to that repository.

## Checked in the app
- AC1: opened the «Wiki» tab of a new repository and pressed «Create the First Page» → «Welcome to the Wiki.» heading and button shown; form pre-filled with «Home» and «Welcome to the Wiki.».
- AC2: read the hint on the page form → «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.» (mismatch row 1).
- AC3: saved a new page titled Release Notes → address ends in /wiki/Release-Notes, heading «Page:» Release Notes.
- AC4: saved, edited with an empty note, edited with a note → history shows «Add Release Notes», «Update Release Notes» and the typed note.
- AC5: opened the revisions and pressed the revision counter → «Wiki Page Revisions», «3 Commits», newest revision at the top (mismatch row 2).
- AC6: created pages with mixed-case titles and opened the «Pages» list → alphabetical regardless of case, each with «Last updated».
- AC7: pressed «Delete Page», then «No», then again and «Yes» → dialog text and buttons as in the ticket; «No» keeps the page; «Yes» opens Home; the page is gone from the list (see Answered by the team).
- AC8: saved a second new page titled Release Notes → stayed on the form with «A wiki page with the same name already exists.»; the list shows one Release Notes page.

## Cases

### TC-WIKI-001 Check the first wiki page form is pre-filled
**Priority:** Medium · **Area:** WIKI · **Source:** WA-1 AC1 + atlas wiki.md
**Preconditions:** Tester role: repository owner. A new wiki repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Wiki» tab | «Welcome to the Wiki.» and the «Create the First Page» button are shown |
| 2 | Click «Create the First Page» | The title field holds «Home» and the content field holds «Welcome to the Wiki.» |

### TC-WIKI-002 Check the hint below the page title field
**Priority:** Low · **Area:** WIKI · **Source:** WA-1 AC2 + atlas wiki.md (mismatch row 1)
**Preconditions:** Tester role: repository owner. A new wiki repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Wiki» tab, then «Create the First Page» | The hint below the title field reads "Enter a title for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." (per ticket, currently fails: the app shows «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.», mismatch row 1) |

### TC-WIKI-003 Check the history messages with an empty and a filled note
**Priority:** Medium · **Area:** WIKI · **Source:** WA-1 AC4 + atlas wiki.md; past bug B-1624
**Preconditions:** Tester role: repository owner. A new wiki repository with a saved first page.

| # | Step | Expected |
|---|---|---|
| 1 | Open /wiki?action=_new, type Release Notes as the title, leave «Write a note about this page update (optional).» empty, click «Save Page» | The page Release Notes opens |
| 2 | Click «Edit», change the content, leave the note empty, click «Save Page» | The changed content is shown |
| 3 | Click «Edit», change the content, type Third change as the note, click «Save Page» | The changed content is shown |
| 4 | Click the number next to the page title | The messages are «Add Release Notes», «Update Release Notes» and Third change; each row shows your user name as author |

### TC-WIKI-004 Check the revision count and the order of revisions
**Priority:** Medium · **Area:** WIKI · **Source:** WA-1 AC5 + atlas wiki.md (mismatch row 2); past bug B-1996
**Preconditions:** Tester role: repository owner. A new wiki repository with a saved first page that was edited twice, with the notes First change and Second change.

| # | Step | Expected |
|---|---|---|
| 1 | Open the page and click the number next to the page title | «Wiki Page Revisions» is shown with «3 Commits»; every row has a date |
| 2 | Read the «Message» column from top to bottom | The first save is at the top, then First change, then Second change (per ticket, currently fails: the app shows the newest revision at the top, mismatch row 2) |

### TC-WIKI-005 Check the page list order ignores letter case
**Priority:** Medium · **Area:** WIKI · **Source:** WA-1 AC6 + atlas wiki.md
**Preconditions:** Tester role: repository owner. A new wiki repository with a first page Home and pages created in this order: zeta notes, beta list, Alpha Plan, Team Handbook.

| # | Step | Expected |
|---|---|---|
| 1 | Open /wiki?action=_pages | The «Pages» list shows Alpha Plan, beta list, Home, Team Handbook, zeta notes in this order |
| 2 | Read each row | Each page shows «Last updated» followed by the time |

### TC-WIKI-006 Check a second page with the same title is refused
**Priority:** Medium · **Area:** WIKI · **Source:** WA-1 AC8 + atlas wiki.md; past bug B-2204 (spaces)
**Preconditions:** Tester role: repository owner. A new wiki repository with a saved first page and a page titled Release Notes.

| # | Step | Expected |
|---|---|---|
| 1 | Open /wiki?action=_new, type Release Notes as the title, click «Save Page» | The form stays open with «A wiki page with the same name already exists.» |
| 2 | Type Release Notes with one space after it as the title, click «Save Page» (not tried live) | No second Release Notes page is created |
| 3 | Open /wiki?action=_pages | Release Notes is listed once |

### TC-WIKI-007 Check a stale edit does not overwrite a newer save
**Priority:** High · **Area:** WIKI · **Source:** WA-1 + atlas wiki.md (see Also seen); past bugs B-2037, B-708, B-2110
**Preconditions:** Tester role: repository owner. A new wiki repository with a saved first page Home.

| # | Step | Expected |
|---|---|---|
| 1 | Open /wiki/Home?action=_edit in two browser tabs | Both tabs show the edit form |
| 2 | In the second tab type Text from tab two, click «Save Page» | Home shows Text from tab two |
| 3 | In the first tab type Text from tab one, click «Save Page» | The app warns that the page changed, and the save does not go through (currently fails: the app saves with no warning) |
| 4 | Open /wiki/Home | Text from tab two is still shown (currently fails: it is replaced by Text from tab one) |

### TC-WIKI-008 Check a signed-out visitor cannot open the edit form
**Priority:** High · **Area:** WIKI · **Source:** WA-1 + atlas wiki.md; past bugs B-207, B-2773, B-2642
**Preconditions:** Tester role: signed-out visitor. A public repository with a wiki page Home, created beforehand by its owner.

| # | Step | Expected |
|---|---|---|
| 1 | In a browser that is not signed in, open /wiki/Home?action=_edit | «Page Not Found» is shown and there is no edit form |

### TC-WIKI-009 Check a page with a slash or non-English letters opens
**Priority:** Medium · **Area:** WIKI · **Source:** WA-1 AC3 + atlas wiki.md; past bugs B-2113, B-2174
**Preconditions:** Tester role: repository owner. A new wiki repository with a saved first page.

| # | Step | Expected |
|---|---|---|
| 1 | Open /wiki?action=_new, type CI/CD setup as the title, click «Save Page» | The page CI/CD setup opens |
| 2 | Open /wiki?action=_pages and click CI/CD setup | The page CI/CD setup opens, not «Page Not Found» |
| 3 | Create a page titled Übersetzung the same way and open it from the list (not tried live) | The title is shown as typed and the page opens |

### TC-WIKI-010 Check the sidebar page stays current after edit and delete
**Priority:** Low · **Area:** WIKI · **Source:** WA-1 AC2 + atlas wiki.md; past bugs B-1057, B-1512, B-2576 (inferred, sidebar not tried live)
**Preconditions:** Tester role: repository owner. A new wiki repository with a saved first page Home and a page titled _Sidebar containing Old sidebar text.

| # | Step | Expected |
|---|---|---|
| 1 | Open /wiki/_Sidebar?action=_edit, replace the content with New sidebar text, click «Save Page», then open /wiki/Home | New sidebar text is shown beside Home without a forced reload |
| 2 | Make the browser window 800 px wide | The sidebar does not cover «Edit», «New Page» or «Delete Page» |
| 3 | Open /wiki/_Sidebar, click «Delete Page», then «Yes», then open /wiki/Home | The sidebar is gone and no empty space is left for it |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: the hint starts "Enter a title for this Wiki page." | «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.» | mismatch | Is the ticket wording or the app wording the intended one? |
| 2 | AC5: the oldest revision is at the top | «Wiki Page Revisions» lists the newest revision at the top | mismatch | Should the order be oldest first, or is the ticket out of date? |
## Answered by the team
- AC7: Decision 296: after «Yes» the app opens the wiki front page (Home), which is what was agreed; the ticket text ("taken to the Pages list") is out of date. Decision 296 replaces Decision 2.

## Already covered
- AC3: C2815: reuse
- AC7: C4069: update: after «Yes» expect Home, not the Pages index (Decision 296); add that «No» keeps the page; check on the Pages list that the deleted page is gone.

## Risks covered
- A later save overwrites someone else's change: B-2037, B-708, B-2110: TC-WIKI-007.
- A reader or visitor changes things through a direct address: B-207, B-2773, B-2642: TC-WIKI-008 (signed-out visitor only).
- Special characters in a name break the page or look garbled: B-2113, B-2174, B-1124: TC-WIKI-009.
- Extra spaces in a typed value are accepted: B-2204: TC-WIKI-006.
- Wrong author or missing date in history: B-1624, B-1996: TC-WIKI-003, TC-WIKI-004.
- Sidebar stale, leftover or overlapping: B-1057, B-1512, B-2576: TC-WIKI-010.
- Wiki tab stays after the wiki is switched off: B-517: not relevant to the ticket's criteria; old case C3944 checks that the tab is hidden.
- Slow wiki page with many entries: B-397, B-1467: no case, no speed target is stated (see Not checked).

## Also seen
- related to AC4: **likely defect, severity high (lost data):** with Home open for editing in two tabs, the later save from the tab opened earlier replaced the newer text with no warning. Question for the team: should a stale edit be refused or warned about? Case TC-WIKI-007.
- Page header shows «labadmin edited this page» followed by the time (matches Decision 43).
- The «Pages» list shows «Default Branch: main» (matches Decision 216).
- related to AC8: the page's accessibility text puts "()" before the duplicate-title message; the visible message has no such prefix.

## Not checked, and why
- Speed with many pages (B-397, B-1467): no target given.
- A signed-in user without write access, and an edit by a second author: only the signed-out visitor was tried; giving a user rights on a repository is a forbidden permission change.
- Sidebar and footer behaviour, a title with a trailing space, a non-English title: not tried (not acceptance criteria); old cases C4178 and C1568 cover showing the sidebar and footer.
- «Cancel», «Preview», «Code», «Back to wiki page», the page selector, the editor toolbar and the SHA links: not tried (extras; old cases C4356 and C2184 cover preview and old versions).

## Test data
- Created: repository reconqa-dc09f156, with wiki pages Home, Release Notes, zeta notes, beta list, Alpha Plan, Team Handbook and CI/CD setup. The page titles follow the ticket's examples and carry no test prefix; they existed only inside this repository.
- Deleted: zeta notes (during AC7), then the whole repository with its other pages.
- Left: nothing.
