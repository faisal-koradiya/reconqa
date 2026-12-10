# Key re-check, tickets-v3 (4 Dec 2026, before any v3 run)

Each app was reset to the benchmark's start data. Then a fresh headless Claude Code session (Sonnet), separate from the one that wrote the keys, checked every key row in the running app: one session per app, using the same saved logins as the benchmark runs. Juice Shop and RWA have no saved login, so their sessions signed up their own `QA-` user. Cost: $2.69.

| Key | Rows | Agree | Disagree | Not checkable |
|---|---|---|---|---|
| actualbudget-tags-followup-1 | 8 | 8 | none | none |
| actualbudget-tags-followup-2 | 8 | 8 | none | none |
| actualbudget-tags | 8 | 8 | none | none |
| filebrowser-text-files | 8 | 8 | none | none |
| gitea-repo-labels-followup-1 | 7 | 7 | none | none |
| gitea-repo-labels-followup-2 | 8 | 8 | none | none |
| gitea-repo-labels | 8 | 8 | none | none |
| juiceshop-saved-addresses | 8 | 8 | none | none |
| memos-views-followup-1 | 8 | 8 | none | none |
| memos-views-followup-2 | 8 | 8 | none | none |
| memos-views | 8 | 8 | none | none |
| rwa-user-settings | 8 | 8 | none | none |
| shiori-edit-bookmark | 8 | 8 | none | none |
| vikunja-saved-filters-followup-1 | 7 | 7 | none | none |
| vikunja-saved-filters-followup-2 | 8 | 8 | none | none |
| vikunja-saved-filters | 8 | 8 | none | none |

**Total: 126 rows, 126 agree.** No row is left out of scoring. The keys are unchanged (`sha256sum -c FROZEN-2026-12-04.sha256` passes).

Notes: the Gitea and RWA sessions were run twice. The first time, Gitea's checker opened a hostname the browser doesn't allow, and RWA's checker was told it had a saved login. Neither first try checked any row. Shiori's start data has no bookmarks, so its checker made its own (the ticket says a tester may).
