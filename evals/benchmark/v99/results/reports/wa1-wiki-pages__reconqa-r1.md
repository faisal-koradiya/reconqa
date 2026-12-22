# WA-1 Wiki pages: test cases

Ticket: tickets/wa1-wiki-pages.md · Atlas: wiki.md · Checked live: 2026-12-22

Common setup: «Create Repository» a new repository with a unique name and «Initialize Repository (Adds .gitignore, License and README)» ticked, then open its «Wiki» tab.

## Checked in the app
- AC1: opened the Wiki tab of a new repository and clicked «Create the First Page» → welcome heading shown; form pre-filled «Home» and «Welcome to the Wiki.».
- AC2: read the hint under the title field → «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.»
- AC3: saved "Release Notes" → address ends /wiki/Release-Notes, «Page: Release Notes».
- AC4: saved, edited with no note, edited with a note → «Add Release Notes», «Update Release Notes», then the typed note.
- AC5: opened the revisions → «3 Commits», newest at the top.
- AC6: added "zeta notes", "beta list", "Alpha Plan", "Team Handbook" → «Pages» lists them alphabetically ignoring case, each with «Last updated».
- AC7: «Delete Page» on "zeta notes", «No», again, «Yes» → dialog text as in the ticket; «Home» opens; the page is gone from «Pages».
- AC8: saved a second "Release Notes" → «A wiki page with the same name already exists.»; one entry in «Pages».

## Cases

### TC-WIKI-001 Check the welcome screen and the pre-filled first page form
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC1 + atlas wiki.md
**Preconditions:** Tester is the repository owner. New repository made as in the common setup, with no wiki page.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Wiki» tab | «Welcome to the Wiki.» and «Create the First Page» are shown |
| 2 | Click «Create the First Page» | Title field holds «Home»; content holds «Welcome to the Wiki.» |

### TC-WIKI-002 Check the hint below the page title field
**Priority:** Low · **Area:** Wiki · **Source:** WA-1 AC2 + atlas wiki.md, mismatch row 1
**Preconditions:** Tester is the repository owner. New repository made as in the common setup.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create the First Page» and read the text under the title field | "Enter a title for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." (per ticket, currently fails: the app says "name" instead of "title", mismatch row 1) |

### TC-WIKI-003 Check the default history notes when the note is left empty
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC4 + atlas wiki.md
**Preconditions:** Tester is the repository owner. New repository with a first wiki page «Home» saved.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», enter title "Release Notes" and some text, leave the note empty, click «Save Page» | The page opens |
| 2 | Click «Edit», change the text, leave the note empty, click «Save Page» | The changed text is shown |
| 3 | Click the revision number next to the page title | Messages read «Add Release Notes» for the first save and «Update Release Notes» for the edit |

### TC-WIKI-004 Check a filled note is recorded in the page history
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC4 + atlas wiki.md
**Preconditions:** Tester is the repository owner. New repository with a wiki page "Release Notes" created by the tester.

| # | Step | Expected |
|---|---|---|
| 1 | Open "Release Notes", click «Edit», change the text, type "Fix typos in notes" in the note field, click «Save Page» | The changed text is shown |
| 2 | Reload the page | The changed text is still shown |
| 3 | Click the revision number next to the page title | The new revision's message is "Fix typos in notes", not «Update Release Notes» |

### TC-WIKI-005 Check the revision list count, order, author and date
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC5 + atlas wiki.md, mismatch row 2; risk: history author and date
**Preconditions:** Tester is the repository owner. New repository with a page "Release Notes" saved once and edited twice, with no notes.

| # | Step | Expected |
|---|---|---|
| 1 | Open "Release Notes" and click the number 3 next to the page title | «Wiki Page Revisions» and «3 Commits» are shown |
| 2 | Read the rows from top to bottom | The oldest revision, «Add Release Notes», is at the top (per ticket, currently fails: the newest is at the top, mismatch row 2) |
| 3 | Read the «Author» and «Date» columns | Every row shows the tester's user name and a date |

### TC-WIKI-006 Check the Pages list is alphabetical regardless of letter case
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC6 + atlas wiki.md
**Preconditions:** Tester is the repository owner. New repository with a first wiki page «Home».

| # | Step | Expected |
|---|---|---|
| 1 | With «New Page» create "zeta notes", "beta list", "Alpha Plan" and "Team Handbook" | Each page opens after «Save Page» |
| 2 | Open the wiki address followed by ?action=_pages | Order is Alpha Plan, beta list, Home, Team Handbook, zeta notes |
| 3 | Read each row | Each page shows «Last updated» followed by a time |

### TC-WIKI-007 Check a second page with an existing title is refused
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC8 + atlas wiki.md
**Preconditions:** Tester is the repository owner. New repository with a wiki page "Release Notes" created by the tester.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», enter title "Release Notes" and some other text, click «Save Page» | The form stays open with the title kept; «A wiki page with the same name already exists.» is shown |
| 2 | Click «Cancel», then open the wiki address followed by ?action=_pages | "Release Notes" is listed once |
| 3 | Click "Release Notes" | The original text is unchanged |

### TC-WIKI-008 Check No in the delete dialog keeps the page
**Priority:** Medium · **Area:** Wiki · **Source:** WA-1 AC7 + atlas wiki.md
**Preconditions:** Tester is the repository owner. New repository with a wiki page "zeta notes" created by the tester.

| # | Step | Expected |
|---|---|---|
| 1 | Open "zeta notes" and click «Delete Page» | A dialog with the buttons «No» and «Yes» is shown |
| 2 | Click «No» | The dialog closes and the page "zeta notes" stays open |
| 3 | Reload the page | The page and its text are still there |

### TC-WIKI-009 Check a save from an old tab does not silently replace newer text
**Priority:** High · **Area:** Wiki · **Source:** atlas wiki.md, see Also seen; risk: concurrent edit (B-2037, B-708)
**Preconditions:** Tester is the repository owner. New repository with a wiki page "Release Notes" created by the tester.

| # | Step | Expected |
|---|---|---|
| 1 | Open "Release Notes" in two tabs and click «Edit» in both | Both forms show the same text |
| 2 | In the second tab change the text to "Second tab" and click «Save Page» | The page shows "Second tab" |
| 3 | In the first tab change the text to "First tab" and click «Save Page» | The tester is warned that the page changed, and "Second tab" is not replaced without that warning (currently fails: saved with no warning) |

### TC-WIKI-010 Check a signed-out visitor cannot open the edit form
**Priority:** High · **Area:** Wiki · **Source:** atlas wiki.md; risk: unauthorised change
**Preconditions:** Tester is a signed-out visitor. A public repository with a wiki page "Release Notes" exists, created by the tester before signing out.

| # | Step | Expected |
|---|---|---|
| 1 | Open the page address followed by ?action=_edit | A «Page Not Found» page is shown, with no edit form |

### TC-WIKI-011 Check a signed-in user without write access cannot change pages
**Priority:** High · **Area:** Wiki · **Source:** atlas wiki.md (inferred, not checked live); risk: unauthorised change
**Preconditions:** Tester is a second registered user who is not a collaborator (register one with a new test email in a second browser). The owner's public repository has a wiki page "Release Notes".

| # | Step | Expected |
|---|---|---|
| 1 | Open the "Release Notes" page | The text is shown without «Edit», «New Page» or «Delete Page» |
| 2 | Open the page address followed by ?action=_edit | No edit form is shown |

### TC-WIKI-012 Check the history names the user who made each change
**Priority:** Medium · **Area:** Wiki · **Source:** atlas wiki.md (inferred, not checked live); risk: wrong history author (B-1624)
**Preconditions:** Tester is the repository owner, with a second test user added as a collaborator with write access. The owner has created a page "Release Notes".

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, edit "Release Notes" and click «Save Page» | The changed text is shown |
| 2 | Click the revision number next to the page title | The new row's «Author» is the second user; the first row keeps the owner |

### TC-WIKI-013 Check the sidebar follows its latest edit and deletion
**Priority:** Low · **Area:** Wiki · **Source:** atlas wiki.md (inferred, not checked live); risk: stale or empty sidebar (B-1057, B-1512)
**Preconditions:** Tester is the repository owner. New repository with pages «Home» and "_Sidebar" (text "Old side text").

| # | Step | Expected |
|---|---|---|
| 1 | Edit "_Sidebar" to "New side text", click «Save Page», then open «Home» | The side area shows "New side text" without a manual reload |
| 2 | Open "_Sidebar", click «Delete Page», then «Yes» | «Home» shows no sidebar and no empty space where it was |

### TC-WIKI-014 Check sidebar and footer do not cover buttons in a narrow window
**Priority:** Low · **Area:** Wiki · **Source:** atlas wiki.md (inferred, not checked live); risk: narrow window overlap (B-577, B-1360, B-2983)
**Preconditions:** Tester is the repository owner. New repository with pages «Home», "_Sidebar" and "_Footer".

| # | Step | Expected |
|---|---|---|
| 1 | Open «Home» and narrow the browser window to 800 pixels wide | «Edit», «New Page» and «Delete Page» are fully visible and clickable; no sidebar or footer text covers them |

### TC-WIKI-015 Check the Pages list opens quickly with many pages
**Priority:** Low · **Area:** Wiki · **Source:** atlas wiki.md (inferred, not checked live); risk: slow wiki with many entries (B-752)
**Preconditions:** Tester is the repository owner. New repository whose wiki has at least 100 pages.

| # | Step | Expected |
|---|---|---|
| 1 | Open the wiki address followed by ?action=_pages and time it | The full list is shown within 3 seconds (assumed limit; the ticket gives none) |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: hint reads "Enter a title for this Wiki page. …" | «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.» | mismatch | Which wording is wanted: "title" or "name"? |
| 2 | AC5: revisions listed with the oldest at the top | Newest revision at the top | mismatch | Is the ticket wrong, or is the order? |
## Answered by the team
- AC7: Decision 296: after deleting a page the user lands on the wiki front page (Home), not the «Pages» list; the ticket text is out of date (it follows the replaced Decision 2).

## Already covered
- AC3: C2815: reuse
- AC7: C4069: update: it expects the Pages index after «Yes»; Decision 296 says the Home page. The "No" button is not covered (TC-WIKI-008).

## Risks covered
- Stale editor overwrites newer text (B-2037, B-708, B-2110, B-2792): TC-WIKI-009
- Someone without rights can change content (B-207, B-2381, B-2642, B-1406, B-2449): TC-WIKI-010, TC-WIKI-011
- History shows wrong author or no date (B-1624, B-1996): TC-WIKI-012, TC-WIKI-005
- Saved text lost after reload (B-229, B-2835): TC-WIKI-004
- Sidebar stale or leaves empty space (B-1057, B-1512): TC-WIKI-013
- Sidebar or footer overlaps in a narrow window (B-577, B-1360, B-2983): TC-WIKI-014
- Slow wiki with many entries (B-752, B-2593, B-1467, B-1116): TC-WIKI-015
- Settings saved from an old tab (B-2289), wiki tab after disabling (B-517): not relevant: this ticket changes no settings screen

## Also seen
- related to AC4, likely defect (high): a save from an older tab replaces newer text with no warning; both versions remain in the revisions (TC-WIKI-009). Question for the team: is a conflict warning expected, as for past bug B-2037?
- related to AC5: with one revision the heading reads «1 Commits».
- The «Pages» list shows «Default Branch: main»; each page header shows «labadmin edited this page» with a time.

## Not checked, and why
- Signed-in user without write access (TC-WIKI-011) and a second author (TC-WIKI-012): not run; the second needs a permission change, which is forbidden to this run.
- Sidebar, footer, narrow window and many-page behaviour (TC-WIKI-013 to 015): beyond the ticket's criteria, not run.
- «Preview» tab, editor toolbar buttons, «Code» button, «Copy hash», «Back to wiki page», page selector, opening an old revision: not tried.
- «Cancel» on the form: not tried.
- Same title differing only in letter case: not tried.

## Test data
- Created: repository reconqa-50e25262 with wiki pages Home, Release Notes, Alpha Plan, beta list, Team Handbook, zeta notes (the ticket's titles, inside the test repository).
- Deleted: the page zeta notes, then the whole repository. Left: none.
