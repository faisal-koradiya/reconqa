# User manual: Repository projects (kanban boards)

## 1. What a project is
A project is a kanban board that belongs to a repository. It collects the repository's issues and pull requests as cards, arranged in columns. Open it from the "Projects" tab of the repository.

## 2. Creating a project
1. On the Projects tab click "New Project".
2. Enter a Title. The title is required and can be up to 255 characters long.
3. Optionally write a Description. Markdown is supported.
4. Choose a Template: None, Basic Kanban or Bug Triage. "Basic Kanban" creates the columns Backlog, To Do, In Progress and Done. "Bug Triage" creates Backlog, Needs Triage, High Priority, Low Priority and Closed. "None" creates an empty board without columns.
5. Choose the Card Previews: "Text Only", "Images and Text" or "Compact". "Images and Text" is the default.
6. Click "Create Project". If the title is empty the message "Title cannot be empty." is shown.

## 3. Working with columns
- Click "New Column" above the board, enter a Name and pick a Color, then click "Create Column". The new column is added at the right end of the board.
- Open the menu of a column to use "Edit Column", "Set Default" or "Delete Column".
- The default column receives new issues and pull requests that are added to the project without a column. The default column is marked by a tooltip on its name and cannot be deleted; make another column the default first.
- When you delete a column, its cards are moved to the default column.

## 4. Closing and deleting
- "Close" on a project closes it at once, without a confirmation. A closed project is hidden for good and cannot be reopened; create a new project instead.
- "Delete" asks for a confirmation ("Deleting a project removes it from all related issues. Continue?"). After the deletion the project list shows the message "Project removed."

## 5. Finding your way
The project list can be sorted with the "Sort" dropdown (Oldest, Alphabetically, Reverse alphabetically, Most recently updated, Least recently updated). Inside a board the toolbar offers the filters Label, Assignee and Milestone and a Fullscreen mode. The sidebar of an issue shows in which project and column the issue is.
