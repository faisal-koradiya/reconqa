# WA-1 Wiki pages: test cases

Ticket: tickets/wa1-wiki-pages.md · Atlas: wiki.md · Checked live: 2026-12-22

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**2 questions for the team · 1 likely bug · 9 test cases (3 expected to fail today) · 2 old cases (1 to reuse, 1 to update)**

1. **Ask your team:**
   - Ticket: AC2: hint "Enter a title for this Wiki page. …" **App:** «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.» **→ Is "title" or "name" the wanted wording?**
   - Ticket: AC5: revisions listed with the oldest at the top **App:** The newest revision is at the top, the oldest at the bottom **→ Is newest-first intended, so the ticket needs a change?**
2. **Look at these first, they may be bugs:**
   - A save from an older open tab replaced the newer text, with no warning
3. **Update 1 old case:** see "Already covered".
4. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: opened the Wiki tab of a new initialized repository, then clicked «Create the First Page» → «Welcome to the Wiki.» and the button shown; title pre-filled «Home», content «Welcome to the Wiki.».
- AC2: read the hint under the title field → «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.»
- AC3: saved a new page "Release Notes" → address ends in /wiki/Release-Notes, heading «Page:» Release Notes.
- AC4: saved, edited with an empty note, edited with a note → history shows «Add Release Notes», «Update Release Notes», then the typed note.
- AC5: clicked the revision counter → «Wiki Page Revisions», «3 Commits», newest revision at the top.
- AC6: created pages in mixed case and opened the Pages list → Alpha Plan, beta list, Home, Release Notes, Team Handbook, zeta notes, each with «Last updated».
- AC7: «Delete Page», then «No», then again and «Yes» → the dialog text matches; «No» kept the page; «Yes» opened the wiki front page, and the page was gone from the Pages list.
- AC8: saved a second "Release Notes" page → stayed on the form with «A wiki page with the same name already exists.»; one "Release Notes" in the list.

## Cases

### TC-WIKI-001 Check the first page form of an empty wiki
**Priority:** Medium · **Area:** wiki · **Source:** WA-1 AC1 + atlas wiki.md
**Preconditions:** Role: repository owner. A new repository created with "Initialize Repository" ticked, with no wiki pages.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click the Wiki tab | «Welcome to the Wiki.» and the button «Create the First Page» are shown |
| 2 | Click «Create the First Page» | The title field holds «Home» and the content field holds «Welcome to the Wiki.» |

### TC-WIKI-002 Check the hint below the title field
**Priority:** Low · **Area:** wiki · **Source:** WA-1 AC2 + atlas wiki.md, mismatch row 1
**Preconditions:** Role: repository owner. A repository you created for this test.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Wiki tab and open the form for a new page | Below the title field: "Enter a title for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'." (per ticket, currently fails: the app shows «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.», mismatch row 1) |

### TC-WIKI-003 Check history messages with an empty and a filled note
**Priority:** Medium · **Area:** wiki · **Source:** WA-1 AC4, past bug B-1624 + atlas wiki.md
**Preconditions:** Role: repository owner. A repository with a wiki Home page and no page named "Release Notes".

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», enter the title "Release Notes" and some text, leave «Write a note about this page update (optional).» empty, click «Save Page» | The new page opens |
| 2 | Click «Edit», change the text, leave the note empty, click «Save Page» | The changed text is shown |
| 3 | Click «Edit», change the text, type "second edit note" in the note field, click «Save Page» | The changed text is shown |
| 4 | Click the revision counter next to the page name | The «Message» column shows «Add Release Notes», «Update Release Notes» and "second edit note"; «Author» shows your user name in all three rows |

### TC-WIKI-004 Check the revision count and the order of revisions
**Priority:** Medium · **Area:** wiki · **Source:** WA-1 AC5, past bug B-1996 + atlas wiki.md, mismatch row 2
**Preconditions:** Role: repository owner. A repository with a wiki page "Release Notes" saved once and then edited twice, the last time with the note "third save".

| # | Step | Expected |
|---|---|---|
| 1 | Open the page and click the revision counter (3) | «Wiki Page Revisions» is shown with «3 Commits»; every row has a value under «Date» |
| 2 | Read the «Message» column from top to bottom | The oldest revision («Add Release Notes») is at the top (per ticket, currently fails: the app shows the newest, "third save", at the top, mismatch row 2) |

### TC-WIKI-005 Check the Pages list order ignores letter case
**Priority:** Medium · **Area:** wiki · **Source:** WA-1 AC6 + atlas wiki.md
**Preconditions:** Role: repository owner. A repository with the wiki pages Home, "zeta notes", "beta list", "Alpha Plan" and "Team Handbook", created in that order.

| # | Step | Expected |
|---|---|---|
| 1 | Open the address of the repository's wiki with ?action=_pages added | The «Pages» list shows Alpha Plan, beta list, «Home», Team Handbook, zeta notes in that order |
| 2 | Read each row | Each row shows «Last updated» followed by the time |

### TC-WIKI-006 Check a duplicate page title is refused
**Priority:** Medium · **Area:** wiki · **Source:** WA-1 AC8 + atlas wiki.md
**Preconditions:** Role: repository owner. A repository with a wiki page "Release Notes" that holds the text "first version".

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Page», enter the title "Release Notes" and the text "duplicate attempt", click «Save Page» | The form stays open with «A wiki page with the same name already exists.» |
| 2 | Open the wiki address with ?action=_pages added | "Release Notes" is listed once |
| 3 | Click "Release Notes" | The text is still "first version" |

### TC-WIKI-007 Check an older open editor does not overwrite a newer save
**Priority:** High · **Area:** wiki · **Source:** past bug B-2037 + atlas wiki.md, mismatch row 3
**Preconditions:** Role: repository owner. A repository with a wiki page "Release Notes".

| # | Step | Expected |
|---|---|---|
| 1 | Open the page, click «Edit»; open the same edit form in a second browser tab | Both tabs show the edit form |
| 2 | In the first tab replace the text with "from tab A" and click «Save Page» | The page shows "from tab A" |
| 3 | In the second tab replace the text with "from tab B" and click «Save Page» | A warning says the page has changed, and "from tab A" stays on the page (assumed: stale save; currently fails: the app saves "from tab B" with no warning, mismatch row 3) |

### TC-WIKI-008 Check a signed-out visitor cannot open the new page form
**Priority:** High · **Area:** wiki · **Source:** past bugs B-207, B-528 (access by direct address) + atlas wiki.md
**Preconditions:** Role: visitor who is not signed in (a private browser window). A public repository you own, with a wiki Home page.

| # | Step | Expected |
|---|---|---|
| 1 | As the visitor, type the address of the repository's wiki with ?action=_new added | «Page Not Found» is shown and there is no page form |

### TC-WIKI-009 Check the sidebar follows edits and disappears after delete
**Priority:** Medium · **Area:** wiki · **Source:** past bugs B-1057, B-1512, B-577 + atlas wiki.md
**Preconditions:** Role: repository owner. A repository with a wiki Home page and a page "_Sidebar" with the text "side one".

| # | Step | Expected |
|---|---|---|
| 1 | Open the _Sidebar edit form, change the text to "side two", click «Save Page», then click the Wiki tab | Home shows "side two" beside the page, without a hard reload |
| 2 | Make the window 800 pixels wide | The sidebar does not cover the «Edit», «New Page» or «Delete Page» buttons |
| 3 | Widen the window, open the _Sidebar page, click «Delete Page», then «Yes», then click the Wiki tab | No sidebar text and no empty sidebar space is shown on Home |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: hint "Enter a title for this Wiki page. …" | «Enter a name for this Wiki page. Some special names are: 'Home', '_Sidebar' and '_Footer'.» | mismatch | Is "title" or "name" the wanted wording? |
| 2 | AC5: revisions listed with the oldest at the top | The newest revision is at the top, the oldest at the bottom | mismatch | Is newest-first intended, so the ticket needs a change? |
| 3 | AC4 flow (editing a page); nothing about two editors | A save from an older open tab replaced the newer text, with no warning | likely defect (high) | Must a stale save be refused or warned about? |

## Answered by the team
- AC7: Decision 296: after deleting a page the user lands on the wiki front page (Home), not the Pages list; the ticket text is out of date. The app does this.

## Already covered
- AC3: C2815: reuse
- AC7: C4069: update: after «Yes» expect the wiki front page (Home), not the Pages index (Decision 296), and check the page is gone from the Pages list; add the «No» button, which keeps the page.

## Risks covered
- A save from a stale editor overwrites newer work: B-2037, B-708, B-2110, B-2289: TC-WIKI-007
- Wiki history shows a wrong author: B-1624: TC-WIKI-003 (owner only; a second author is not checked)
- Wiki revision dates missing: B-1996: TC-WIKI-004
- Sidebar stale, left empty after delete, or overlapping: B-1057, B-1512, B-577: TC-WIKI-009
- Direct address gives a form to someone without the right: B-207, B-528, B-2381, B-1955, B-982: TC-WIKI-008
- Slow wiki page with many entries: B-752, B-2593, B-1467: not covered by a case (needs bulk data), see Not checked
- Wiki tab stays after the wiki is disabled: B-517: not relevant: this ticket does not switch the wiki off
- List paging repeats entries: B-2606, B-2742, B-731: not relevant: no paging appeared on the wiki lists with these few entries

## Assumptions
- A stale save must warn and keep the newer text (ticket silent): TC-WIKI-007.

## Also seen
- The page header shows «labadmin edited this page» followed by the time.
- The Pages list shows «Default Branch: main».

## Not checked, and why
- TC-WIKI-009 steps 1 and 2 (sidebar refresh after an edit, narrow window): not tried live, expected results are inferred from the past bugs.
- A Read collaborator opening the wiki forms: adding one changes permissions (forbidden action).
- Slow loading with many pages: needs bulk data.
- Controls not tried: «Preview», the editor toolbar, the «Page:» selector, «Code», «Copy hash», «Back to wiki page», the sidebar's «Edit» link, the _Footer page.

## Test data
- Created: repository reconqa-691f85a6, with wiki pages using the ticket's titles inside it.
- Deleted: repository reconqa-691f85a6 (with all its pages).
- Left: none.
