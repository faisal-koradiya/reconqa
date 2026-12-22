# WA-2 Repository project boards: test cases and mismatches

Run on 2026-12-22 against http://127.0.0.1:3001 (Gitea lab, version 28.4.0) as `labadmin`, in the new repository `labadmin/wa-test-board`.

## Mismatches

| # | AC | Ticket says | App does | Assessment |
|---|----|-------------|----------|------------|
| M1 | 3 | A Basic Kanban board starts with three columns: To Do, In Progress, Done. | Four columns: **Backlog**, To Do, In Progress, Done. Backlog is the default column, so new cards land there. | Ticket or app to be corrected. No decision found that covers it. |
| M2 | 7 | "Delete Column" is not offered for a column that holds cards. | It is offered. It asks "Deleting a project column moves all related issues to the default column. Continue?" and the card moves to the default column. | **The ticket is out of date.** Decision 298 allows this, and the app follows the decision. Update AC 7. Old case C4673 expects the old behaviour; retire or rewrite it. |
| M3 | 6 | The question reads "Set this column as default for uncategorized issues and pull requests". | The dialog ("Set Default") reads "Set this column as default for uncategorized issues and **pulls**". | Wording only. Fix the text or the ticket. |

AC 1, 2, 4, 5 and 8 matched in what was run. The rest of AC 6 also matched: nothing changes on Cancel, and after Confirm the column offers only "Edit Column".

## Test cases

Role: "repo owner" is `labadmin`. "Test repo" is a repository with no boards unless the preconditions say otherwise. Priority is High only for lost data or wrong access.

| ID | AC | Title | Preconditions | Steps | Expected | Priority | Result |
|----|----|-------|---------------|-------|----------|----------|--------|
| T01 | 1 | Check the fields of the New Project form | Repo owner; test repo | 1. Open Projects. 2. Click New Project. 3. Open Template. 4. Open Card Previews. | "Title", "Description (optional)", "Template" and "Card Previews" are shown. Template offers "None", "Basic Kanban", "Bug Triage". Card Previews is "Images and Text". | Low | Pass |
| T02 | 1 | Check that a project needs a title | Repo owner; New Project form open | 1. Leave Title empty. 2. Click Create Project. | The form stays open and Title is marked as required. No project is created. | Medium | Pass |
| T03 | 2 | Check the message and counters after creating a project | Repo owner; test repo | 1. Create a project titled "Sprint Board". | The Projects list shows 'The project "Sprint Board" has been created.', "1 Open" and "0 Closed". | Medium | Pass (note 1) |
| T04 | 3 | Check the columns of a Basic Kanban board | Repo owner; test repo | 1. Create a project with Template "Basic Kanban". 2. Open it. | Per ticket: "To Do", "In Progress", "Done", in this order. | Medium | **Fail (M1)** |
| T05 | 1 | Check the columns of a Bug Triage board | Repo owner; test repo | 1. Create a project with Template "Bug Triage". 2. Open it. | "Backlog", "Needs Triage", "High Priority", "Low Priority", "Closed" are shown (recorded from the app; the ticket does not list them). | Low | Pass |
| T06 | 1 | Check a board with Template "None" | Repo owner; test repo | 1. Create a project with Template "None". 2. Open it. | The board has no columns and offers "New Column" (recorded from the app). | Low | Pass |
| T07 | 4 | Check that a new column is added at the right end | Repo owner; Basic Kanban board open | 1. Click New Column. 2. Enter Name "Review" and Color #ff0000. 3. Click Create Column. | "Review" is the rightmost column and its header is red. | Medium | Pass |
| T08 | 4 | Check that a column needs a name and not a color | Repo owner; New Column dialog open | 1. Click Create Column with Name empty. 2. Enter a Name, leave Color empty. 3. Click Create Column. | Step 1: Name is marked as required. Step 3: the column is added without a color. | Low | Step 1 pass; steps 2-3 not run |
| T09 | 5 | Check that a new issue appears in the default column | Repo owner; Basic Kanban board | 1. Open New Issue and enter a title. 2. In "Projects" pick the board. 3. Create the issue. 4. Open the board. | The card is in the default column with the title and "#<number> opened by labadmin". | Medium | Pass (default: Backlog) |
| T10 | - | Check that a dragged card stays in its new column | Repo owner; board with one card | 1. Drag the card to "Done". 2. Reload the page. | The card is in "Done". The counter of "Done" is 1 and of the old column 0. | Medium | Pass |
| T11 | 6 | Check that cancelling Set Default changes nothing | Repo owner; "To Do" is not the default | 1. Open the menu of "To Do". 2. Click Set Default. 3. Click Cancel. | The question is shown at step 2. After step 3 the default column and the menus are unchanged. | Medium | Pass (wording: M3) |
| T12 | 6 | Check the menus after setting a new default column | Repo owner; "To Do" is not the default | 1. Choose Set Default on "To Do". 2. Click Confirm. 3. Open the menus of "To Do" and the old default. | "To Do" offers only "Edit Column". The old default offers "Edit Column", "Set Default", "Delete Column". | Medium | Pass |
| T13 | 7 | Check deleting a column that holds a card | Repo owner; a card in non-default "Done"; "To Do" is the default | 1. Open the menu of "Done". 2. Click Delete Column. 3. Click Confirm. 4. Reload the page. | "Done" is gone and the card is in "To Do" (decision 298). | High | Pass against decision 298; **fails AC 7 (M2)** |
| T14 | 8 | Check closing a board | Repo owner; one open board | 1. Open the board. 2. Click Close. 3. Open the Projects list. | No confirmation is shown and the button changes to "Open". The list shows "0 Open" and "1 Closed". | Medium | Pass |
| T15 | 8 | Check a closed board in an issue's Projects box | Repo owner; a closed board | 1. Open an issue. 2. Open the "Projects" box. | The board is listed under "Closed Projects". | Low | Pass |
| T16 | 8 | Check reopening a closed board | Repo owner; a closed board holding a card | 1. Open the board. 2. Click Open. | The button changes to "Close" and the card is in the same column. | Medium | Pass |
| T17 | - | Check that a reader cannot change a board | Reader (Read permission only); board with a card | 1. Open the board. 2. Look for New Column, column menus and Close. 3. Drag the card. 4. Reload. | No controls to change the board are shown and the card has not moved (from B-1406, B-2642). | High | Not run (note 2) |
| T18 | - | Check the board after an issue is transferred | Repo owner; issue on a board; second repository | 1. Transfer the issue to the second repository. 2. Open the board. | No card that leads to a 404 is shown (from B-530). | Medium | Not run |

## Related old cases

- **C4673** ("Can't remove a lane that still has tickets"): contradicts decision 298. Retire or replace with T13.
- **C4284** (new issue lands on the board): same as T09. It is marked High, but by review note 488 (High only for lost data or wrong access) it is Medium.
- **C2143** (drag a card), **C3996** (rename a column), **C3670** (column color), **C3946** (delete a board), **C4878** (edit a board title), **C1488** (Fullscreen), **C4150** (filter by assignee): still useful regression cases around this ticket. Only C2143 (as T10) and part of C3670 (in T07) were exercised here.

## Notes

1. The message was read with a second board titled "Msg Check" (the "Sprint Board" message was only partly captured). "1 Open / 0 Closed" was read after that second board was deleted again, leaving only "Sprint Board".
2. T17 needs a second user with Read permission. I did not create one. It is the most important gap, because both past bugs were about wrong access.
3. Left on the test instance: repository `labadmin/wa-test-board` with issue #1 and the boards "Sprint Board" (default is now "To Do", "Done" deleted, "Review" added), "T None" and "T Bug".
