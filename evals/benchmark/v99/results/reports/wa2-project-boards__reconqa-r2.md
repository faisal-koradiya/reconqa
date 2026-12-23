Ticket: tickets/wa2-project-boards.md · Atlas: projects.md · Checked live: 2026-12-22

Notes: In every case the tester creates a new public repository with «Initialize Repository (Adds .gitignore, License and README)» ticked. "Basic board" means a project created there with the title reconqa-dc0457d0 and the «Template» «Basic Kanban».

## Checked in the app
- AC1: opened the new-project form, submitted it with an empty title, opened the template list → the form stayed open; fields, three choices and the preset «Images and Text» are as the ticket says.
- AC2: created a board from the form → back on the list with the created message, «1 Open», «0 Closed».
- AC3: opened the Basic Kanban board → four columns: «Backlog», «To Do», «In Progress», «Done».
- AC4: opened «New Column», submitted it empty, added one column with a color and one without → each appeared at the right end.
- AC5: created an issue with the board picked in the «Projects» box → its card was in the default column (then «To Do») with title, #1, "opened now by labadmin".
- AC6: chose «Set Default», pressed «Cancel», chose it again and pressed «Confirm» → the question ends in "pulls"; the new default column's menu has only «Edit Column».
- AC7: opened the menu of a non-default column holding a card and deleted the column → «Delete Column» was offered; the card moved to the default column.
- AC8: pressed «Close» on the board, opened the list and the issue's «Projects» box → no confirmation, button «Open», «1 Closed», board under «Closed Projects».

## Cases

### TC-PROJ-001 Check the fields and defaults of the new project form
**Priority:** Medium · **Area:** Projects · **Source:** AC1 + atlas projects.md
**Preconditions:** Tester is the repository owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open the «Projects» tab and click «New Project» | The form shows «Title», «Description (optional)», «Template» and «Card Previews» |
| 2 | Open the «Template» list | The choices are «None», «Basic Kanban» and «Bug Triage» |
| 3 | Look at «Card Previews» | It is set to «Images and Text» |

### TC-PROJ-002 Check that a project cannot be created without a title
**Priority:** Medium · **Area:** Projects · **Source:** AC1 + atlas projects.md
**Preconditions:** Tester is the repository owner; the repository has no projects.

| # | Step | Expected |
|---|---|---|
| 1 | Open «New Project», leave «Title» empty and click «Create Project» | The form stays open |
| 2 | Open the «Projects» tab | No board is listed |

### TC-PROJ-003 Check the list after creating a project
**Priority:** Medium · **Area:** Projects · **Source:** AC2 + atlas projects.md
**Preconditions:** Tester is the repository owner; the repository has no projects.

| # | Step | Expected |
|---|---|---|
| 1 | Open «New Project», type reconqa-dc0457d0 in «Title» and click «Create Project» | The Projects list opens with «The project "reconqa-dc0457d0" has been created.» |
| 2 | Read the counters above the list | They show «1 Open» and «0 Closed» |

### TC-PROJ-004 Check the columns of a new Basic Kanban board
**Priority:** Medium · **Area:** Projects · **Source:** AC3, mismatch row 1 + atlas projects.md
**Preconditions:** Tester is the repository owner; a basic board exists.

| # | Step | Expected |
|---|---|---|
| 1 | In the Projects list click the board title | The board has exactly three columns, «To Do», «In Progress», «Done», in that order (per ticket, currently fails: the app shows «Backlog» before them, mismatch row 1) |

### TC-PROJ-005 Check that a new column with a color is added at the right end
**Priority:** Medium · **Area:** Projects · **Source:** AC4 + atlas projects.md
**Preconditions:** Tester is the repository owner; a basic board is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Column» | The dialog asks for «Name *» and «Color» |
| 2 | Type reconqa-63740897 as the name, #c320f6 as the color, and click «Create Column» | The column reconqa-63740897 is the rightmost one |
| 3 | Reload the page | The column is still the rightmost one |

### TC-PROJ-006 Check that a column needs a name but no color
**Priority:** Low · **Area:** Projects · **Source:** AC4 + atlas projects.md
**Preconditions:** Tester is the repository owner; a basic board is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «New Column», leave «Name *» empty and click «Create Column» | No column is added |
| 2 | With the dialog open, type reconqa-fd074ff8 as the name, leave «Color» empty and click «Create Column» | The column reconqa-fd074ff8 is added at the right end |

### TC-PROJ-007 Check the question asked by Set Default
**Priority:** Low · **Area:** Projects · **Source:** AC6, mismatch row 2 + atlas projects.md
**Preconditions:** Tester is the repository owner; a basic board is open.

| # | Step | Expected |
|---|---|---|
| 1 | Open the menu of «To Do» and click «Set Default» | The dialog asks "Set this column as default for uncategorized issues and pull requests" (per ticket, currently fails: the app shows «Set this column as default for uncategorized issues and pulls», mismatch row 2) |
| 2 | Click «Cancel» and open the menu of «To Do» | The menu still offers «Set Default», so the default is unchanged |

### TC-PROJ-008 Check the menu of a column after it becomes the default
**Priority:** Medium · **Area:** Projects · **Source:** AC6 + atlas projects.md
**Preconditions:** Tester is the repository owner; a basic board is open.

| # | Step | Expected |
|---|---|---|
| 1 | Open the menu of «To Do», click «Set Default», then «Confirm» | «To Do» is the default column |
| 2 | Open the menu of «To Do» | It offers only «Edit Column» |

### TC-PROJ-009 Check closing a board from its page
**Priority:** Medium · **Area:** Projects · **Source:** AC8 + atlas projects.md
**Preconditions:** Tester is the repository owner; one basic board and one issue added to it exist.

| # | Step | Expected |
|---|---|---|
| 1 | On the board page click «Close» | The board closes with no confirmation and the button reads «Open» |
| 2 | Open the «Projects» tab | The counters show «0 Open» and «1 Closed» |
| 3 | Open the issue and open its «Projects» box | The board is listed under «Closed Projects» |

### TC-PROJ-010 Check reopening a closed board
**Priority:** Low · **Area:** Projects · **Source:** AC8 (extra) + atlas projects.md
**Preconditions:** Tester is the repository owner; a basic board was closed with «Close».

| # | Step | Expected |
|---|---|---|
| 1 | On the board page click «Open» | The button reads «Close» again |
| 2 | Open the «Projects» tab | The counters show «1 Open» and «0 Closed» |

### TC-PROJ-011 Check that a visitor without rights cannot change a board
**Priority:** High · **Area:** Projects · **Source:** history B-1406, B-2642, B-482 + atlas projects.md
**Preconditions:** Tester is the repository owner and a signed-out visitor (second browser); a public repository has a basic board.

| # | Step | Expected |
|---|---|---|
| 1 | In the second browser open the board address | The columns are shown |
| 2 | Look at the top of the board | There is no «New Column», «Close», «Edit» or «Delete» |
| 3 | Look at the column headers | No column has a menu |

### TC-PROJ-012 Check that deleting an issue removes its card and count
**Priority:** Medium · **Area:** Projects · **Source:** history B-2570, B-327 + atlas projects.md
**Preconditions:** Tester is the repository owner; a basic board has one issue in its default column.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, click «Delete», then «Yes» | The issue is deleted |
| 2 | Open the board | The card is gone |
| 3 | Read the count on the default column | It shows 0 |

### TC-PROJ-013 Check that renamed board and column titles stay after a reload
**Priority:** High · **Area:** Projects · **Source:** history B-126, B-315 + atlas projects.md (saving an edit not observed)
**Preconditions:** Tester is the repository owner; a basic board is open.

| # | Step | Expected |
|---|---|---|
| 1 | Open the menu of «Done», click «Edit Column», change the name to reconqa-63740897 and save | The column shows the new name |
| 2 | Click «Edit» at the top, change the board title to reconqa-78610cfd and save | The new title is shown |
| 3 | Open the board again and reload the page | Both new names are still shown |
| 4 | Click «Edit», empty the title and save | The empty title is not accepted |

### TC-PROJ-014 Check closing a board that was already closed in another tab
**Priority:** Medium · **Area:** Projects · **Source:** history B-702, B-2328 + atlas projects.md (two-tab flow not observed)
**Preconditions:** Tester is the repository owner; one basic board is open in two browser tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab click «Close» | The button reads «Open» |
| 2 | In the second tab, without reloading, click «Close» | No error page is shown |
| 3 | Open the «Projects» tab | The counters show «0 Open» and «1 Closed» |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: a Basic Kanban board starts with three columns: "To Do", "In Progress", "Done" | Four columns: «Backlog» (the default), «To Do», «In Progress», «Done» | mismatch | Is «Backlog» meant to be there (ticket out of date), or must the template create only three? |
| 2 | AC6: "Set this column as default for uncategorized issues and pull requests" | «Set this column as default for uncategorized issues and pulls»; the rest of AC6 holds | mismatch | Change the app text to "pull requests", or the ticket? |

## Answered by the team
AC7: Decision 298: removing a column that still has issues is allowed and the issues move to the default column; the app does this, so the ticket text is out of date.

## Already covered
- AC5: C4284: reuse
- AC7: C4673: update: it expects no «Delete Column» while the column has cards. Per Decision 298 it is offered; «Delete Column» asks «Deleting a project column moves all related issues to the default column. Continue?», and after «Confirm» the cards are in the default column.

## Risks covered
- Users without rights changing a board or closing items (B-1406, B-2642, B-482): TC-PROJ-011 (signed-out visitor only).
- Ghost cards and wrong counts (B-2570, B-327): TC-PROJ-012.
- Changed title lost after reload or cannot be cleared (B-126, B-1913, B-2398, B-315): TC-PROJ-013; old cases C3996 and C4878 cover renaming without the reload.
- Card move lost: old case C2143.
- Two tabs or two people acting at once (B-702, B-2328, B-2037, B-2289): TC-PROJ-014.
- Wrong message text (B-376): TC-PROJ-003, TC-PROJ-007.
- Card left behind after an issue transfer (B-530): not relevant: no transfer action was seen on the issue page.
- Sort choice lost after reload (B-3048, B-2369): not relevant: the ticket does not touch the Projects list sort.

## Also seen
- related to AC1: «Title» has no required mark, unlike «Name *» in the column dialog; an empty title is still refused.
- related to AC8: a closed board still offers «New Column».

## Not checked, and why
- No criterion is left open. No open questions.
- A signed-in collaborator with read-only access: adding one changes permissions (forbidden action).
- Dragging cards: one automated drag did not move the card; the attempt does not show whether dragging works (old case C2143).
- «Edit Column», board «Edit», board «Delete», the list's «Edit», «Close», «Delete», and «Cancel» in the new-project, new-column and delete-column dialogs: not tried.
- «Template» choices «None» and «Bug Triage»: seen in the list, no board created from them.
- «Card Previews» other values, filters «Label», «Assignee», «Milestone», «Fullscreen», «Sort» and search: not tried.
- TC-PROJ-013 and TC-PROJ-014 were not run.

## Test data
- Created and deleted: issue reconqa-78610cfd (on its own page), repository reconqa-dc68052e (with its board and columns).
- Left: nothing.
