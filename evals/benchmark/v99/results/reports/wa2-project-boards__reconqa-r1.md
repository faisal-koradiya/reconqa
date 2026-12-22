Ticket: tickets/wa2-project-boards.md · Atlas: projects.md · Checked live: 2026-12-22

"Test repository" means a new public repository with a `reconqa-` name, created by the tester.

## Checked in the app
- AC1: opened the «New Project» form, submitted it with an empty title, opened «Template» → the form stayed open; the fields and the choices «None», «Basic Kanban», «Bug Triage» are there; «Card Previews» reads «Images and Text».
- AC2: created a board with a test name from «Basic Kanban» → back on the list with «The project "reconqa-69b6136c" has been created.», «1 Open», «0 Closed».
- AC3: opened that board → four columns: «Backlog», «To Do», «In Progress», «Done».
- AC4: submitted «New Column» empty, used «Cancel», then created a column with a name only → dialog stayed open on empty; the new column is last on the right.
- AC5: made «To Do» default, created an issue with the board picked in «Projects» → card in «To Do» with the title and "#1 opened now by labadmin".
- AC6: chose «Set Default», cancelled, repeated and confirmed → dialog «Set this column as default for uncategorized issues and pulls»; afterwards the menu has only «Edit Column».
- AC7: opened the menu of a non-default column holding a card, chose «Delete Column», confirmed → offered; the card moved to «Backlog».
- AC8: pressed «Close» on the board → no dialog, button reads «Open»; list shows «1 Closed»; the new-issue «Projects» box lists the board under «Closed Projects».

### TC-PRJ-001 Check the New Project form fields, template choices and required title
**Priority:** Medium · **Area:** Projects · **Source:** WA-2 AC1 + atlas projects.md
**Preconditions:** Tester is signed in as the owner of a test repository with no boards.

| # | Step | Expected |
|---|---|---|
| 1 | Open the «Projects» tab and click «New Project» | The form shows «Title», «Description (optional)», «Template» and «Card Previews» set to «Images and Text» |
| 2 | Open the «Template» list | The choices are «None», «Basic Kanban», «Bug Triage» |
| 3 | Leave «Title» empty and click «Create Project» | The form stays open and no board is created |

---

### TC-PRJ-002 Check the message and counters after creating a board
**Priority:** Medium · **Area:** Projects · **Source:** WA-2 AC2 + atlas projects.md
**Preconditions:** Tester is signed in as the owner of a test repository with no boards.

| # | Step | Expected |
|---|---|---|
| 1 | On «New Project» type reconqa-69b6136c in «Title» and click «Create Project» | The Projects list opens with «The project "reconqa-69b6136c" has been created.» |
| 2 | Read the counters above the list | They read «1 Open» and «0 Closed» |

---

### TC-PRJ-003 Check the starting columns of a Basic Kanban board
**Priority:** Medium · **Area:** Projects · **Source:** WA-2 AC3 + atlas projects.md, mismatch row 1
**Preconditions:** Tester is signed in as the owner of a test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Create a board with «Template» set to «Basic Kanban» | The board is listed |
| 2 | Click the board name | Exactly three columns: «To Do», «In Progress», «Done» (per ticket, currently fails: the app shows «Backlog» before them, mismatch row 1) |

---

### TC-PRJ-004 Check adding a column with New Column
**Priority:** Medium · **Area:** Projects · **Source:** WA-2 AC4 + atlas projects.md
**Preconditions:** Tester is signed in as the owner of a test repository with a «Basic Kanban» board open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Column», leave «Name *» empty and click «Create Column» | The dialog stays open and no column is added |
| 2 | Click «Cancel» | The board is unchanged |
| 3 | Click «New Column», type reconqa-col in «Name *», leave «Color» empty, click «Create Column» | The column reconqa-col is last on the right |
| 4 | Reload the page | The column reconqa-col is still last on the right |

---

### TC-PRJ-005 Check the Set Default confirmation and the default column menu
**Priority:** Medium · **Area:** Projects · **Source:** WA-2 AC6 + atlas projects.md, mismatch row 2
**Preconditions:** Tester is signed in as the owner of a test repository with a «Basic Kanban» board open.

| # | Step | Expected |
|---|---|---|
| 1 | Open the menu of «To Do» and click «Set Default» | The dialog reads "Set this column as default for uncategorized issues and pull requests" (per ticket, currently fails: the app shows «Set this column as default for uncategorized issues and pulls», mismatch row 2) |
| 2 | Click «Cancel» and open the «To Do» menu again | «Set Default» is still offered |
| 3 | Click «Set Default», then «Confirm», and open the «To Do» menu | The menu offers only «Edit Column» |

---

### TC-PRJ-006 Check closing and reopening a board
**Priority:** Medium · **Area:** Projects · **Source:** WA-2 AC8 + atlas projects.md
**Preconditions:** Tester is signed in as the owner of a test repository with one open board.

| # | Step | Expected |
|---|---|---|
| 1 | On the board page click «Close» | No confirmation appears and the button reads «Open» |
| 2 | Open the «Projects» tab | The counters read «0 Open» and «1 Closed» |
| 3 | Start a new issue and open the «Projects» box | The board is listed under «Closed Projects» |
| 4 | Open the board and click «Open» | The button reads «Close» again |

---

### TC-PRJ-007 Check that a user without write access gets no board controls
**Priority:** High · **Area:** Projects · **Source:** history bugs B-1406, B-2642 + atlas projects.md
**Preconditions:** Tester has two roles: repository owner (test repository with a board and one card) and a second user with no access rights on it (register one at «Register Account» in a second browser, with a new test email).

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open the board address | Columns and the card are shown |
| 2 | (second user) Look at the board header and column headers | No «Edit», «Close», «Delete», «New Column» or column menu is shown |

---

### TC-PRJ-008 Check that deleting an issue removes its card and count
**Priority:** Medium · **Area:** Projects · **Source:** history bugs B-327, B-2570 + atlas projects.md
**Preconditions:** Tester is signed in as the owner of a test repository with a board and one issue on it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Delete», then «Yes» | The issue list opens without the issue |
| 2 | Open the board once | No card for the issue is shown and its column count is 0 |

---

### TC-PRJ-009 Check the board after an issue is transferred
**Priority:** Medium · **Area:** Projects · **Source:** history bug B-530 (inferred, not checked live) + atlas projects.md
**Preconditions:** Tester is signed in as the owner of two test repositories; the first has a board with one issue card.

| # | Step | Expected |
|---|---|---|
| 1 | Transfer the issue to the second repository | The issue opens in the second repository |
| 2 | Open the first repository's board | No card for the issue is shown and no card link leads to a missing page |

---

### TC-PRJ-010 Check Close from an out-of-date second tab
**Priority:** Medium · **Area:** Projects · **Source:** history bugs B-2328, B-702 (inferred, not checked live) + atlas projects.md
**Preconditions:** Tester is signed in as the owner of a test repository with one open board, open in two tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab click «Close» | The button reads «Open» |
| 2 | In the second tab, without reloading, click «Close» | The board stays closed and no error page appears |
| 3 | Open the «Projects» tab | The counters read «0 Open» and «1 Closed» |

---

### TC-PRJ-011 Check a very long column name
**Priority:** Low · **Area:** Projects · **Source:** history bug B-515 (inferred, not checked live) + atlas projects.md
**Preconditions:** Tester is signed in as the owner of a test repository with a board open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Column», type 100 characters without spaces in «Name *», click «Create Column» | The column is added or the dialog stays open with a message |
| 2 | Look at the whole board | The other columns and the header buttons stay readable and reachable |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: a «Basic Kanban» board starts with three columns: To Do, In Progress, Done | Four columns: «Backlog» (default), «To Do», «In Progress», «Done» | mismatch | Is «Backlog» expected, and does AC3 need updating? |
| 2 | AC6: "Set this column as default for uncategorized issues and pull requests" | «Set this column as default for uncategorized issues and pulls» (the rest of AC6 holds) | mismatch | Which wording is intended? |

## Answered by the team
AC7: Decision 298: removing a column that still has issues is allowed and they move to the default column; the ticket text is out of date. The app does this.

## Already covered
- AC5: C4284: reuse
- AC7: C4673: update: it expects no Delete Column while cards are in the column. Per Decision 298, expect «Delete Column» to be offered for a non-default column with cards, the dialog «Deleting a project column moves all related issues to the default column. Continue?», and the cards in the default column after «Confirm».

## Risks covered
- User without write access changes a board: B-1406, B-2642: TC-PRJ-007
- Wrong card count or ghost card: B-327, B-2570: TC-PRJ-008
- Card left after issue transfer: B-530: TC-PRJ-009
- Acting from an out-of-date tab: B-2328, B-702: TC-PRJ-010
- Change lost after reload: B-1795, B-1913: TC-PRJ-004 step 4; card moves by drag are in old case C2143
- Cancel changes something: B-1916: TC-PRJ-004 step 2, TC-PRJ-005 step 2
- Empty required value: B-771, B-2823: TC-PRJ-001 step 3, TC-PRJ-004 step 1
- Long text breaks layout: B-515: TC-PRJ-011
- Settings saved over a colleague's newer values: B-2037, B-2337: not relevant: no criterion edits an existing board or settings form
- Sort and filter state lost: B-2369, B-1400: not relevant: no criterion sorts or filters

## Also seen
- «Delete» on the board asks «Deleting a project removes it from all related issues. Continue?».
- The issue page's «Projects» box has a menu showing the card's column.
- «Title» has no required marker, while «Name *» in «New Column» has one.

## Not checked, and why
- Dragging a card between columns: the driver's drag did not move it, so this says nothing about the app.
- Board «Edit», «Fullscreen», the «Label», «Assignee» and «Milestone» filters, column «Edit Column»: outside the criteria.
- Projects list «Edit», «Close», «Delete», search and «Sort»: outside the criteria.
- Delete board «Confirm»: not tried; the board went with the test repository.
- «New Project» «Cancel», «Template» set to «None» or «Bug Triage», the «Color» field with a value: not tried (extra-action limit).
- Opening board addresses or forms directly, or dragging, as a user without write access: not tried.
- TC-PRJ-009, TC-PRJ-010, TC-PRJ-011: written from past bugs, not run here.

## Test data
- Created and deleted: repository reconqa-7f6e5161 (with its board and columns), issue reconqa-1090b143.
- Left: account reconqa-67f680ca@example.test (accounts are not deleted).
