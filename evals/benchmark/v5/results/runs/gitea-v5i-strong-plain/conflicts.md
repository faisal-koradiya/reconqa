# Conflicts: old test cases and manual vs. the real app

App checked: Gitea 28.4.0 at http://127.0.0.1:3001, repository `labadmin/api-lab`, Projects tab (logged in as labadmin).
Every item below was tried in the running app. Quoted app text is copied from the screen or from the page's own labels.

## 1. Conflicts

### Old test cases (import/old-cases.csv)

| ID | Old document says | App shows today |
|---|---|---|
| T004 | Template left on "None"; "The board opens with three columns: To Do, In Progress and Done." | The Template dropdown starts on "Select a project template to get started", not "None". Creating a project with template None gives an empty board with no columns at all (only the toolbar and "New Column"). |
| T006 | "The choices are None, Basic Kanban, Bug Triage and Automated Kanban." | The choices are None, Basic Kanban and Bug Triage. There is no "Automated Kanban". |
| T009 | Click "Close" and "Confirm the question 'Are you sure you want to close this project?'" | No question and no dialog. Clicking "Close" closes the project at once. The project does move to the "Closed" tab, so only the confirmation step is wrong. |
| T011 | Green message "Project created successfully." | The message is `The project "<title>" has been created.` (for example `The project "qa-none" has been created.`). |
| T014 | Menu of "In Progress" "offers only 'Edit Column' and 'Delete Column'". New issue "always appears in the first column from the left". | The menu of a non-default column offers "Edit Column", "Set Default" and "Delete Column". A new issue goes to the default column. After I made "To Do" the default, the new issue #4 appeared in "To Do", not in the first column "Backlog". |
| T016 | "The button that adds a column is labelled 'Add Column'." | The button is labelled "New Column". |
| T018 | "The column disappears and the issues in it are removed from the project." | The confirmation dialog "Delete Column" says "Deleting a project column moves all related issues to the default column. Continue?". After confirming, the issue was in the default column "To Do" and still on the board. |
| T021 | Dialog "Delete Project" asks "Are you sure you want to delete this project?" | The dialog "Delete Project" asks "Deleting a project removes it from all related issues. Continue?" (buttons "Cancel" and "Confirm" are as described). |

### Manual (import/manual.md)

| Section | Manual says | App shows today |
|---|---|---|
| 2, step 2 | "The title is required and can be up to 255 characters long." | The limit is 100 characters. 100 characters are accepted. 101, 255 and 256 characters are all rejected with "Title must contain at most 100 characters." |
| 2, step 5 | Card Previews: "Text Only", "Images and Text" or "Compact". | Only "Text Only" and "Images and Text" are offered. There is no "Compact". |
| 4, bullet 1 | "A closed project is hidden for good and cannot be reopened; create a new project instead." | A closed project is listed on the "Closed" tab with an "Open" link. Clicking it moved the project back to the open list (list showed "4 Open" and "0 Closed" afterwards). |
| 4, bullet 2 | After deleting, the project list shows "Project removed." | The project list shows "The project has been deleted." |

## 2. Still holds

### Old test cases
- T001: empty repository shows "0 Open" and "0 Closed", a "New Project" link, "No projects yet." and "Create a project to coordinate issues and pull requests."
- T002: the form has Title, Description (optional), Template, Card Previews, a "Cancel" link and a "Create Project" button.
- T003: "Title cannot be empty." is shown and nothing is created. Note: the browser's own required-field check ("Please fill out this field.") fires first, so I submitted with that check switched off to reach the server message.
- T005: 101 characters gives "Title must contain at most 100 characters."
- T007: Basic Kanban gives Backlog, To Do, In Progress, Done in this order.
- T008: Bug Triage gives Backlog, Needs Triage, High Priority, Low Priority, Closed in this order.
- T010: choices are "Text Only" and "Images and Text"; the default is "Images and Text".
- T012: list entry shows the title, "0 Open", "0 Closed" and the links Edit, Close, Delete (Close and Delete are buttons on the list page rather than plain links; labels are the same).
- T013: dialog "New Column" with Name and Color and the buttons "Cancel" and "Create Column".
- T015: a column added to a board with four columns appears last, at the right.
- T017: "Edit Column" dialog opens with the Name filled in; saving a new name renamed the column. The save button in that dialog is labelled "Edit Column".
- T019: "Set Default" shows "Set this column as default for uncategorized issues and pulls" with "Cancel" and "Confirm".
- T020: the default column's menu offers only "Edit Column".
- T022: after confirming deletion the list shows "The project has been deleted."
- T023: the "Open" link on the Closed tab moves the project back to the Open tab.
- T024: "Edit Project" saves the change; the app shows `Project "qa-none" has been updated.`
- T025: 101 characters on edit gives "Title must contain at most 100 characters."
- T026: Sort offers Oldest, Alphabetically, Reverse alphabetically, Most recently updated, Least recently updated.
- T027: the card shows the title and "#4 opened by labadmin" and the column counter went from 0 to 1.
- T028: the issue sidebar section "Projects" shows the project and the column ("qa-basic", "To Do").
- T029: the toolbar has "Label", "Assignee", "Milestone" and "Fullscreen".
- T030: with an empty Name nothing is created and the "New Column" dialog stays open.

### Manual
- Section 1: the board belongs to the repository and opens from the "Projects" tab.
- Section 2: steps 1, 3 and 6 as written; step 4 (None, Basic Kanban, Bug Triage, their column lists, and None gives an empty board); "Images and Text" is the default in step 5.
- Section 3: "New Column" with Name and Color and "Create Column", new column at the right end; column menu has "Edit Column", "Set Default", "Delete Column"; the default column has a tooltip on its name ("New issues added to this project will be added to this column") and has no "Delete Column"; deleting a column moves its cards to the default column.
- Section 4: "Close" closes at once without a confirmation; "Delete" asks "Deleting a project removes it from all related issues. Continue?".
- Section 5: Sort options; toolbar filters Label, Assignee, Milestone and Fullscreen; issue sidebar shows project and column.

## 3. Not checked

- Manual section 2, step 3 ("Markdown is supported" in Description): I did not enter Markdown or look at how the description is rendered.
- Color field in the column dialogs: I did not check what a chosen color does or whether bad values are rejected.
- The effect of "Text Only" vs "Images and Text" on cards: not checked (no issue with images).
- T003/T005 were checked by sending the form directly (title length 101 and an empty title), not by typing in the field on screen, because the screen's own check blocks the empty case. The messages were read from the app's response page.
- T014/T018: moving an issue into a non-default column by drag and drop did not work in the browser tool, so I moved it with the app's own move request (`/projects/3/10/move`) and then deleted the column through the screen.
- Deleting the test projects: I used the app's delete request directly for three projects; the fourth (qa-bug) was deleted through the dialog (T021/T022).
- "Closed" tab empty state and the column counter after delete: not checked.

## 4. Test data

Created (all names start with "qa-"): projects qa-none, qa-basic, qa-bug, a project with a 100-character title starting "qa-xxx…", column "qa-Review" (renamed "qa-Review2"), issue #4 "qa-issue-1".
All of them were deleted and the project list is back to "0 Open" and "0 Closed". The issue list shows the same counts as before (2 open).
Could not remove: nothing known. The project and column ID numbers used (projects 1-4, columns up to 10) and issue number #4 are used up and cannot be handed back; the issue and project activity entries, if the app records any, were not checked.
