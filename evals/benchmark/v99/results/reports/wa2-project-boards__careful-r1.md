# WA-2 Repository project boards: manual test cases

Checked on 2026-12-22 at http://127.0.0.1:3001 (footer version 28.4.0), in Chromium. Quoted text was copied from the app.

**Common setup**, used where a case says "Setup":
- Role: repository owner `labadmin`.
- Create a new repository with a name starting `qa-` (use a new one for each case).
- Open its "Projects" tab.

"Board K" means: press "New Project", enter the Title `qa-kanban`, choose Template "Basic Kanban", press "Create Project", then open `qa-kanban`.

## Ticket and app disagree

| AC | Ticket says | App does | Verdict |
|----|-------------|----------|---------|
| 3 | "Basic Kanban" starts with three columns: "To Do", "In Progress", "Done" | Four columns: "Backlog", "To Do", "In Progress", "Done". "Backlog" is the default. | Ticket or app is wrong. No decision found; ask the product team. |
| 5 | Card shows "#<number> opened by <user>" | Card shows the time too: "#1 opened now by labadmin" | Probably a wording slip in the ticket. |
| 6 | "Set this column as default for uncategorized issues and pull requests" | "Set this column as default for uncategorized issues and pulls" | Wording differs. |
| 7 | "Delete Column" is not offered for a column with cards | It is offered. The dialog says "Deleting a project column moves all related issues to the default column. Continue?" and the cards move to the default column. | **Ticket is outdated.** Decision 298 allows this, so it is not a bug. |

AC 1, 2, 4 and 8 matched what I saw. For AC 2, the counters "1 Open" and "0 Closed" apply only when the repository had no project before.

## Suspected defects outside the criteria

1. A Title made only of spaces is accepted. The message is `The project " " has been created.` and the list gets an entry with no visible name.
2. A column Name made only of spaces is accepted, and a column with a blank header is added.

## Existing team cases: reuse or update (not rewritten here)

| ID | Covers | Action |
|----|--------|--------|
| C4284 | AC 5, new issue lands in the default column | **Update.** Expected: the card is in the column marked as default, with the title and "#<number> opened <time> by <user>". Lower the priority from High to Medium (review 488). Start the title with "Check". Name the role. |
| C4673 | AC 7, deleting a column with cards | **Update, it contradicts Decision 298.** New title: "Check that deleting a column with cards moves them to the default column". Preconditions: Setup, Board K, one issue on the board, then "Set Default" on "To Do", so the card stays in the non-default "Backlog". Steps: 1. Open the "Backlog" menu. 2. Choose "Delete Column". 3. Press "Confirm". Expected: the dialog "Delete Column" shows "Deleting a project column moves all related issues to the default column. Continue?"; "Backlog" is gone; the card is in "To Do". Medium. |
| C2143 | Dragging a card | **Update** for B-327: also expect each column's number to equal the cards visible in it, before and after reload. |
| C3670 | Column colour | Reuse. |
| C3996 | Rename a column | Reuse. |
| C3946 | Delete a board | **Update.** The dialog "Delete Project" shows "Deleting a project removes it from all related issues. Continue?" with "No" and "Yes". Afterwards "The project has been deleted." is shown. |
| C4878 | Edit a board's title | Reuse. |
| C3674 | Board name on the issue page | Reuse. |
| C1488 | Fullscreen | Reuse. I saw "Exit Fullscreen" appear but did not press it. |
| C4150 | Filter by assignee | Reuse. Not run in this session. |
| C2617 | Board menu in a narrow window (B-154) | Reuse. Not run in this session. |

All these need "Check" at the start of the title and a role in the preconditions where missing.

## New cases

### N01: Check the fields and defaults of the New Project form (AC 1), Low
Preconditions: Setup.
1. Press "New Project".
2. Open the "Template" list.
3. Open the "Card Previews" list.

Expected:
- The form has "Title", "Description (optional)", "Template" and "Card Previews", and the buttons "Cancel" and "Create Project".
- "Template" shows "Select a project template to get started" and offers "None", "Basic Kanban" and "Bug Triage".
- "Card Previews" shows "Images and Text" and offers "Text Only" and "Images and Text".

### N02: Check that a project cannot be created without a Title (AC 1), Medium
Preconditions: Setup.
1. Press "New Project".
2. Leave "Title" empty and press "Create Project".

Expected: The form stays open with the browser message "Please fill out this field." (wording from Chromium). No project is created.

### N03: Check the 100 character limit of the project Title, Medium
Preconditions: Setup. Have ready a 101 character text and a 100 character text, both starting `qa-`.
1. Press "New Project".
2. Enter the 101 character text and press "Create Project".
3. Replace it with the 100 character text and press "Create Project".

Expected:
- After step 2: "Title must contain at most 100 characters." is shown.
- After step 3: the Projects list shows a message starting `The project "qa-`.

### N04: Check the message and counters after creating a project (AC 2), Medium
Preconditions: Setup. The repository has no projects.
1. Press "New Project".
2. Enter the Title `qa-Sprint Board`.
3. Press "Create Project".

Expected: The Projects list shows `The project "qa-Sprint Board" has been created.`, "1 Open" and "0 Closed".

### N05: Check a Title made only of spaces (suspected defect 1), Medium
Preconditions: Setup.
1. Press "New Project".
2. Enter three spaces as the Title.
3. Press "Create Project".

Expected: No project is created. **This fails today:** `The project " " has been created.` is shown. Confirm the wanted behaviour with the product team.

### N06: Check the columns of a Basic Kanban board (AC 3), Medium
Preconditions: Setup.
1. Create Board K.
2. Read the column headers from left to right.
3. Open the "Backlog" menu.

Expected: The columns are "Backlog", "To Do", "In Progress", "Done". The "Backlog" menu offers only "Edit Column". (AC 3 lists three columns; see the table above.)

### N07: Check the columns of the Bug Triage and None templates (AC 1), Low
Preconditions: Setup.
1. Create `qa-bug` with Template "Bug Triage" and open it.
2. Go back to "Projects".
3. Create `qa-none` with Template "None" and open it.

Expected: `qa-bug` has "Backlog", "Needs Triage", "High Priority", "Low Priority", "Closed". `qa-none` has no columns and shows "New Column".

### N08: Check that a new column with a colour is added at the right end (AC 4), Medium
Preconditions: Setup, Board K.
1. Press "New Column".
2. Enter the Name `qa-Review` and the Color `#ff0000`.
3. Press "Create Column".

Expected: The dialog "New Column" has "Name", "Color", "Cancel" and "Create Column". `qa-Review` appears to the right of "Done" with a red background.

### N09: Check the Name and Color validation of a new column (AC 4), Low
Preconditions: Setup, Board K.
1. Press "New Column".
2. Press "Create Column" with "Name" empty.
3. Enter the Name `qa-col` and the Color `zzz`, then press "Create Column".

Expected:
- After step 2: the dialog stays open and no column is added.
- After step 3: `invalid column color "zzz", expected a 6-digit hex string like #FF0000` is shown, the dialog stays open and no column is added.

### N10: Check Set Default with Cancel and then Confirm (AC 6), Medium
Preconditions: Setup, Board K.
1. Open the "In Progress" menu and choose "Set Default".
2. Press "Cancel".
3. Choose "Set Default" for "In Progress" again and press "Confirm".
4. Open the menus of "In Progress" and "Backlog".

Expected:
- The dialog "Set Default" shows "Set this column as default for uncategorized issues and pulls" with "Cancel" and "Confirm".
- After step 2: "Backlog" is still the default.
- After step 4: "In Progress" offers only "Edit Column". "Backlog" offers "Edit Column", "Set Default" and "Delete Column".

### N11: Check that Cancel on Delete Column keeps the column and its card (AC 7), Medium
Preconditions: Setup, Board K. Create the issue `qa-card` with `qa-kanban` chosen in its "Projects" box. On the board, "Set Default" on "To Do".
1. Open the "Backlog" menu and choose "Delete Column".
2. Press "Cancel".
3. Reload the page.

Expected: "Backlog" is still there with `qa-card` in it.

### N12: Check that Close and Open work on the board page (AC 8), Medium
Preconditions: Setup, Board K.
1. Press "Close" on the board page.
2. Go to "Projects".
3. Open `qa-kanban` from the closed list and press "Open".

Expected:
- After step 1: no confirmation appears and the button reads "Open".
- After step 2: the counter shows "1 Closed".
- After step 3: the button reads "Close" again.

### N13: Check that an issue's Projects box lists a closed board (AC 8), Low
Preconditions: Setup, Board K. Press "Close" on the board.
1. Go to "Issues" and press "New Issue".
2. Open the "Projects" box.

Expected: `qa-kanban` is listed under "Closed Projects".

### N14: Check that a read-only user gets no board controls (B-2642), High
Preconditions: Setup, Board K (the repository is public). As a site admin, create the user `qa-reader` and add it under Settings > Collaborators with "Read". Role for the steps: `qa-reader`.
1. Sign in as `qa-reader`.
2. Open the board `qa-kanban`.
3. Open the address `<repository>/projects/new`.

Expected: The board shows no "New Column", "Edit", "Close", "Delete" or column menus. Step 3 opens a page whose tab title starts "Page Not Found".

### N15: Check that a read-only user cannot move cards (B-1406), High
Preconditions: As N14, plus one issue `qa-card` on the board, in "Backlog". Role for the steps: `qa-reader`.
1. Sign in as `qa-reader` and open the board.
2. Try to drag `qa-card` to "Done".
3. Reload the page.

Expected: `qa-card` is still in "Backlog".

### N16: Check that deleting an issue removes its card and lowers the count (B-2570), Medium
Preconditions: Setup, Board K. Create the issue `qa-card` with `qa-kanban` chosen in its "Projects" box.
1. Open the issue and press "Delete".
2. Press "Yes" in "Delete this issue?".
3. Open the board and reload once.

Expected: `qa-card` is gone and "Backlog" shows 0.

## Not checked

- **B-530, card left behind after issue transfer:** I saw no transfer control on the issue page, so I could not try it.
- **Read-only user sending requests directly:** I tested only the screen and drag and drop (B-1406, B-2642).
- **Closed board:** it still showed "New Column"; I did not try adding columns or moving cards on it.
- **Cards on a "None" template board** (no columns), and pull requests as cards.
- **Filters (Decision 102), "Sort" menu (Decision 153) and "Cancel" on the New Project form:** not exercised.
- **Default project mode "All projects" (Decision 277):** I did not find the setting on the repository settings page I looked at.
- **B-2337, stale settings form:** it concerns repository settings, outside this ticket.
- **German, narrow window and phone layouts, and speed** (the many "Boards" bugs): the old "Boards" cases cover the layout and German ones; none were run.
- **Other browsers.**

## Test data

Created and then deleted:
- Repository `labadmin/qa-wa2-board`, with its projects, columns and issues. This included a few boards and one column without a `qa-` name (`Sprint Board`, the blank-title and blank-name entries), all inside that repository.
- User `qa-reader`.

Afterwards the repository address returned 404, and no `qa-` entry showed on the dashboard or in the admin user list. I saw nothing left to remove. I did not check server logs or audit logs, which may still record these actions.
