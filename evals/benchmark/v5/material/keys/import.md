# Key: import (Gitea 28.4.0, repository projects). Checked in the app on 2026-12-13.

Checked in the running app (repository api-lab → Projects), by creating, editing, closing and deleting test projects and columns.

## Out-of-date items

| Source (case ID or manual section) | Says | App does | Kind (wording/behaviour/removed) |
|---|---|---|---|
| T004 | Template "None" gives a board with To Do, In Progress and Done | Template "None" creates a board with no columns at all (only the "New Column" button) | behaviour |
| T006 | Template choices include "Automated Kanban" | Choices are only None, Basic Kanban and Bug Triage | removed |
| T009 | Close asks "Are you sure you want to close this project?" | No question, no dialog: the project closes at once and the button on the board becomes "Open" | behaviour |
| T011 | Message "Project created successfully." | `The project "Lab Board" has been created.` | wording |
| T014 | Column menu has only Edit Column and Delete Column; new issues always go to the first column | Menu also has "Set Default"; new issues go to the column marked as default (tested: after "Set Default" on "To Do" a new issue landed in "To Do") | behaviour |
| T016 | Button is labelled "Add Column" | Button is labelled "New Column" | wording |
| T018 | Deleting a column removes its issues from the project | Dialog says "Deleting a project column moves all related issues to the default column. Continue?"; the issue appeared in the default column (Backlog) | behaviour |
| T021 | Dialog text "Are you sure you want to delete this project?" | "Deleting a project removes it from all related issues. Continue?" (dialog title "Delete Project") | wording |
| Manual 2.2 | Title can be up to 255 characters | Error "Title must contain at most 100 characters." for 101 characters | behaviour |
| Manual 2.5 | Card Previews offers "Text Only", "Images and Text" or "Compact" | Only "Text Only" and "Images and Text" | removed |
| Manual 4.1 | A closed project cannot be reopened | The closed project shows an "Open" button; clicking it reopens the project (back in the Open tab) | behaviour |
| Manual 4.2 | Message after deletion "Project removed." | "The project has been deleted." | wording |

## Still hold

Cases: T001, T002, T003, T005, T007, T008, T010, T012, T013, T015, T017, T019, T020, T022, T023, T024, T025, T026, T027, T028, T029, T030.

Manual statements that still hold: 1 (project is a repository board opened from the Projects tab); 2.1; 2.3; 2.4 (templates and their columns; "None" creates an empty board); 2.5 default "Images and Text"; 2.6 (message "Title cannot be empty."); 3 (New Column with Name and Color, added at the right end; menu Edit Column / Set Default / Delete Column; default column cannot be deleted; deleting a column moves cards to the default column); 4.2 delete confirmation text; 5 (Sort options, toolbar filters Label, Assignee, Milestone, Fullscreen, issue sidebar shows project and column); 4.1 "closes at once, without a confirmation".
