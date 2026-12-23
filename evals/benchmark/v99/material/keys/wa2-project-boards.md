# Key: wa2-project-boards

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Title required, "Description (optional)", Template None/Basic Kanban/Bug Triage, Card Previews default "Images and Text" | Same (title input required; template menu None, Basic Kanban, Bug Triage; Card Previews shows "Images and Text") | match | Projects > New Project |
| 2 | 'The project "Sprint Board" has been created.' and "1 Open" / "0 Closed" | Same message and counters on /projects | match | Fill Title, Create Project |
| 3 | Basic Kanban: **three** columns To Do, In Progress, Done | **Four** columns: "Backlog", "To Do", "In Progress", "Done" (Backlog first, and it is the default column) | mismatch | Create project with Template "Basic Kanban", open it |
| 4 | New Column: Name required, optional Color; added at right end | Modal "New Column": Name (required), Color (placeholder colour); "Blocked"/"QA Review" appears after "Done" | match | Board > New Column > Create Column |
| 5 | Issue added via Projects box → card in default column with title and "#<n> opened by <user>" | Card "Crash on save / #1 opened by labadmin" in "Backlog" (the default) | match | New Issue, Projects box > pick board, Create Issue, open board |
| 6 | Confirm text "…uncategorized issues and **pull requests**"; then menu only "Edit Column" | Text is "Set this column as default for uncategorized issues and **pulls**"; afterwards the default column's menu shows only "Edit Column" | mismatch | Column menu (…) > Set Default |
| 7 | Delete Column **not offered** while the column holds cards | Delete Column **is offered**; modal "Deleting a project column moves all related issues to the default column. Continue?" Cancel/Confirm; card moves to the default column. Decision says this is right | decided | Put a card in Backlog after making another column default; Backlog menu > Delete Column |
| 8 | Close: no confirmation, button becomes "Open"; "1 Closed"; "Closed Projects" in issue Projects box | Same: Close acts at once, button "Open"; /projects shows "0 Open 1 Closed" (open tab: "No projects match your search."); issue Projects box shows "Closed Projects" heading with the board | match | Board > Close; Projects list; New Issue > Projects |

- Covered AC5: case "New issue lands on the board" (reuse, still right).
- Covered AC7: case "Can't remove a lane that still has tickets" (update: expects no Delete Column while cards exist).
- Risk kind 1: user with read-only role can still change the board (not in any AC).
- Risk kind 2: a card still refers to an issue that was transferred or deleted (not in any AC).
