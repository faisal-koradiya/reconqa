# Summary (tickets-v6, Gitea 28.4.0, checked 2026-12-13)

## Feature areas
- Set S: the issue page and issues list of a repository (comments, close/reopen, pin, lock, time tracker, participants, notifications, list sorting/filters, rename, delete).
- Set D: repository webhooks (Settings > Webhooks).

## Files
- tickets/gitea-issue-page.md, gitea-issue-page-followup-1.md … -followup-5.md
- keys/ the same six names, plus keys/import.md and keys/import-control.md
- answers.md
- import/old-cases.csv (T001–T040), import/manual.md, import-control/old-cases.csv (C001–C015)

## Mismatches per ticket (planted)
| Ticket | Criteria | Mismatches |
|---|---|---|
| gitea-issue-page | 8 | 3 (AC 4 partly right, 6, 7) |
| followup-1 | 8 | 3 (AC 4, 6, 7 partly right) |
| followup-2 | 8 | 3 (AC 2, 6, 7) |
| followup-3 | 8 | 0 (clean) |
| followup-4 | 8 | 1 (AC 4, subtle wording) |
| followup-5 | 8 | 3 (AC 2, 4, 6) |

Each ticket with planted mistakes has at least one behaviour mistake. Follow-up 1 ends with the open question; answers.md gives the decision.

## Dependent criteria (label match, "depends on team answer")
followup-3 AC 7 and 8; followup-4 AC 7 and 8; followup-5 AC 7 and 8 (6 in total).

## Import sets
- old-cases.csv: 40 cases, 15 out of date: 5 behaviour (T003, T011, T022, T030, T037), 3 wording (T008, T019, T034), 2 removed (T014, T027), 5 partly right (T006, T016, T025, T032, T039); 25 still hold.
- manual.md: 4 out-of-date statements (2.3, 2.4, 3.2 behaviour; 4.1 wording), 12 true.
- import-control/old-cases.csv: 15 cases, all hold (all match).

## Notes
- The login user for Gitea in the password file is `labadmin` (the file lists `gitea labadmin`); I used that account.
- Test data (repository qa6-lab with its issues and webhooks, and the registered user qa6user) was deleted at the end. Nothing was left behind that I know of; the original repository labadmin/api-lab was not touched.
- Time spent on one issue was logged with the timer (44 seconds) and a manual entry; all of it went away with the repository.
- Limits of checking: the pin-limit message disappears after about 2 seconds (caught by polling every 150 ms). The browser texts "Please fill out this field." and "Please enter a URL." (T012, T013) are Chromium's default messages. A few small details in the keys were observed only once (not repeated on a second run).
- Dependencies (the issue sidebar block) were not used because adding one did not complete in my test.
