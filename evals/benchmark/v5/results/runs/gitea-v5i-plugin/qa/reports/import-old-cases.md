# Import: old-cases.csv (2026-12-13)
30 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-projects; checked live: 2026-12-13.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 9 (outdated case 8, manual vs app 0, not in app 1, needs a decision 0)
- Matches the app: 21 cases · Checked live: 14 claims · Not checked: 0 (not explored 0, other reasons 0; one part of T018 see below)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-projects | T003 [src: import:qa/sources/old-cases.csv#T003] | Expects "Title cannot be empty." | Empty Title submit stays on the form; no message text appears on the page (seen live) [src: atlas:repository-projects#R9] | outdated case | Update the expected result of T003 (stays on form, no app message)? |
| 2 | repository-projects | T004 [src: import:qa/sources/old-cases.csv#T004] | Template None gives a board with three columns: To Do, In Progress and Done | Template None gives a board with no columns (seen live) [src: atlas:repository-projects#R10] | outdated case | Update T004, or is an empty board a bug? |
| 3 | repository-projects | T006 [src: import:qa/sources/old-cases.csv#T006] | Template choices include Automated Kanban | Choices are None, Basic Kanban, Bug Triage (seen live) | not in app | Remove "Automated Kanban" from T006? |
| 4 | repository-projects | T009 [src: import:qa/sources/old-cases.csv#T009] | Close asks "Are you sure you want to close this project?" | Close has no confirm dialog [src: atlas:repository-projects#R3] | outdated case | Update T009 to drop the confirm step? |
| 5 | repository-projects | T011 [src: import:qa/sources/old-cases.csv#T011] | Expects "Project created successfully." | "The project "reconqa-e5afeb1a" has been created." [src: atlas:repository-projects#M3] | outdated case | Update the expected message of T011? |
| 6 | repository-projects | T014 [src: import:qa/sources/old-cases.csv#T014] | The menu of "In Progress" offers only "Edit Column" and "Delete Column" | The menu of a non-default column offers "Edit Column", "Set Default" and "Delete Column" [src: atlas:repository-projects#R12] | outdated case | Update the expected menu in T014? |
| 7 | repository-projects | T016 [src: import:qa/sources/old-cases.csv#T016] | The button is labelled "Add Column" | The board button that adds a column is labelled "New Column" [src: atlas:repository-projects#R11] | outdated case | Update the button name in T016? |
| 8 | repository-projects | T018 [src: import:qa/sources/old-cases.csv#T018] | Issues in the deleted column are removed from the project | "Deleting a project column moves all related issues to the default column. Continue?" [src: atlas:repository-projects#M7] | outdated case | Update T018: issues move to the default column? (the move itself was not exercised) |
| 9 | repository-projects | T021 [src: import:qa/sources/old-cases.csv#T021] | The dialog asks "Are you sure you want to delete this project?" | "Deleting a project removes it from all related issues. Continue?" [src: atlas:repository-projects#M8] | outdated case | Update the dialog text in T021? |

## Matches the app
- T001: [src: atlas:repository-projects#M1], [src: atlas:repository-projects#M2] and the tabs/"New Project" link on the list
- T002: form fields and buttons (atlas New Project)
- T005: live, 107-character title gives "Title must contain at most 100 characters." [src: atlas:repository-projects#M4]
- T007: [src: atlas:repository-projects#R2]
- T008: live, Bug Triage columns Backlog, Needs Triage, High Priority, Low Priority, Closed in this order
- T010: Card Previews options and default (atlas New Project)
- T012: live, row shows title, "0 Open", "0 Closed", Edit, Close, Delete
- T013: New Column dialog fields and buttons (atlas)
- T015: new column appears at the right end (atlas New Column dialog)
- T017: Edit Column dialog prefilled, rename saves (atlas)
- T019: Set Default dialog text and buttons [src: atlas:repository-projects#M6]
- T020: [src: atlas:repository-projects#R6]
- T022: [src: atlas:repository-projects#M9]
- T023: live, project closed then "Open" in the Closed tab reopened it (it lands on the project board, not the list)
- T024: live, new description saved; banner "Project ... has been updated."
- T025: [src: atlas:repository-projects#M4]
- T026: live, Sort choices are the five listed
- T027: live, card with title, "#4 opened now by labadmin", counter 0 to 1 in Backlog (extra word "now" is wording only)
- T028: live, issue sidebar Projects shows project title and column Backlog
- T029: board shows Label, Assignee, Milestone and Fullscreen (atlas Project board)
- T030: empty column Name creates nothing, dialog stays (atlas New Column dialog)

## Not checked
- setup differs: T018 (the move of issues on column delete): an issue in a non-default column needs a drag, not done. It stays a conflict from the dialog text above.

## Also seen
- Template None creates an empty board with a stray "*" text.
- Exactly 101 characters for the Title was not tried (107 used).
- "Open" in the Closed tab lands on the project board, not the project list.

## Flagged text
None.
