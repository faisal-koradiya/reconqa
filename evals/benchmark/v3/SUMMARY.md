# Summary: tickets-v3 (checked in the running apps on 2026-12-04)

| Ticket | App | Criteria | Mismatches (AC) | Screens used |
|---|---|---|---|---|
| juiceshop-saved-addresses | OWASP Juice Shop 20.4.0-SNAPSHOT | 8 | 3, 4, 8 | Account → Orders & Payment → My saved addresses; Add New Address form |
| actualbudget-tags | Actual Budget 26.11.0 | 8 | 5, 6, 8 | Settings → Tags (list, filter, new-tag row) |
| actualbudget-tags-followup-1 | Actual Budget 26.11.0 | 8 | 4, 6, 7 | Settings → Tags (new-tag row, colour picker) |
| actualbudget-tags-followup-2 | Actual Budget 26.11.0 | 8 | 2, 7 | Settings → Tags (row selection menu, ⋮ menu, inline edit) |
| gitea-repo-labels | Gitea 28.4.0 | 8 | 5, 6, 7 | Repo → Issues → Labels (empty state, label sets, New Label dialog, list) |
| gitea-repo-labels-followup-1 | Gitea 28.4.0 | 7 | 6, 7 | Repo → Labels (New Label dialog: Exclusive / Sort Order; list) |
| gitea-repo-labels-followup-2 | Gitea 28.4.0 | 8 | 5, 7 | Repo → Labels (Edit Label dialog, Delete Label dialog, Sort menu, list) |
| vikunja-saved-filters | Vikunja v2.8.0 | 8 | 5, 7 | Projects → New Saved Filter dialog; saved filter project views |
| vikunja-saved-filters-followup-1 | Vikunja v2.8.0 | 7 | 6, 7 | New Saved Filter dialog (Filters section, "How does this work?") |
| vikunja-saved-filters-followup-2 | Vikunja v2.8.0 | 8 | 4, 6, 7 | Projects → saved filter menu; Edit This Saved Filter dialog; delete dialog |
| memos-views | Memos 26.11.3 | 8 | 4, 7, 8 | Sidebar Views; /views (list, Create view form); filtered timeline |
| memos-views-followup-1 | Memos 26.11.3 | 8 | 6, 7 | /views Create view form, Expression examples panel, icon picker |
| memos-views-followup-2 | Memos 26.11.3 | 8 | 5, 6 | /views list ⋯ menu, Edit view form, delete confirmation |
| filebrowser-text-files | File Browser 2.63.23 | 8 | 5, 6, 8 | My files → New file dialog; text editor |
| shiori-edit-bookmark | Shiori 1.8.0 | 8 | 2, 4, 5 | Bookmark grid card buttons; Edit Bookmark dialog |
| rwa-user-settings | Cypress RWA 1.0.0 | 8 | 3, 5, 7 | My Account → User Settings |

Test data created (all named `QA-…`): Juice Shop user qa-addr@example.test with address "QA-Address Tester"; Actual tag "#QA-Colour";
Gitea repos labadmin/QA-labels-lab and labadmin/QA-labels-set with their labels; Vikunja saved filter "QA-High priority";
Memos view "QA-Tagged or pinned"; File Browser file QA-notes.txt; Shiori bookmark "QA-Edited"; RWA user QA-settings1 with bank account "QA-Bank".
