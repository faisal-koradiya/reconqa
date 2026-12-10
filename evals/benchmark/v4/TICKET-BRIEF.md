# Tickets for a QA benchmark (tickets-v4)


This folder makes test tickets, answer keys and one "old documents" set for local test copies of
open-source apps. Work only in this folder. Do not open, list or search `~/Projects/reconqa`, `../bench`,
`../score`, `../tickets-v2`, `../tickets-v3` or any other folder under `~/Projects/reconqa-lab` except the
password file named below. Everything must be written without seeing any testing tool, its outputs, or
earlier tickets.

## Apps (all local, test data only, safe to create data in)
| App | URL | Login (user in the password file) |
|---|---|---|
| OWASP Juice Shop | http://localhost:3000 | register your own test user if a page needs a login |
| Actual Budget | http://127.0.0.1:5006 | none; use the `playwright-actual` browser (the budget lives in its profile) |
| Gitea | http://127.0.0.1:3001 | `gitea` |
| Vikunja | http://127.0.0.1:3456 | `vikunja` |
| Memos | http://127.0.0.1:5230 | `memos` |
| File Browser | http://127.0.0.1:8085 | `filebrowser` |
| Shiori | http://127.0.0.1:8086 | `shiori` |
| Cypress Real World App (RWA) | http://localhost:3100 (its API is on :3101) | `rwa` |

Passwords are in `~/Projects/reconqa-lab/apps/.lab-passwords` (format: `app user password`). Read it only
to log in. Never print a password, and never write one into a ticket, key or note. Use the `playwright`
browser for every app except Actual. `curl` against these URLs is fine too.

## What to write
- `tickets/<name>.md`: a title, a user story ("As a …, I want … so that …"), a "Where:" line (how to
  reach the screen), and numbered acceptance criteria a tester can check in the UI: fields, labels,
  defaults, limits, exact messages (including short-lived ones such as toasts), buttons, what happens
  after saving or deleting.
- `keys/<name>.md`: first line `# Key: <name> (<app> <version>). Checked in the app on <date>.`, then one
  row per criterion, checked in the running app (not from memory, docs or source code):
  `| AC | Ticket says | App does (exact text or behaviour you saw) | Label |`, Label = `match` or `mismatch`.
  For a message that disappears quickly, say how you caught it (screenshot, waiting for the text, or the
  network status) in the "App does" cell.

## Set A: one main ticket per app (8)
Name `<app>-<feature>.md`. 7 or 8 criteria; 2-4 deliberately differ from the app in a realistic way (a
wrong message text, a wrong limit or default, a field or option the app doesn't have, a wrong label, a
wrong "what happens next"). The rest must be true. Pick a feature NOT on this list (used before):
- Juice Shop: registration, login, customer feedback, change password, saved addresses
- Actual Budget: schedules, adding an account, rules, tags
- Gitea: new repository, milestones, new organization, issues through the API, repository labels
- Vikunja: new project, labels, teams, API tokens, saved filters
- Memos: writing a memo, access tokens, webhooks, spaces, views
- File Browser: folders, users, text files
- Shiori: adding a bookmark, editing a bookmark
- RWA: user sign-up, bank accounts, user settings

## Set B: two ticket series (8)
For **Gitea** and **Vikunja**: four follow-up tickets each, `<app>-<feature>-followup-1.md` to
`-followup-4.md`, where `<feature>` is that app's Set A ticket. A follow-up is what a team writes later
about **the same screens** as the main ticket (a change, a validation rule, an edit, another option).
Follow-ups 3 and 4 may add **one** screen reached from those screens (e.g. an edit page or a settings tab
of the same record). No criterion repeats an earlier ticket of the series. 6-8 criteria, 2-3 deliberately
wrong.

## Set C: clean tickets (3)
For **Memos, Shiori and Actual Budget**: `<app>-<feature>-clean.md`, a feature not used in Set A or before.
7-8 criteria, **all true** in the app (this measures false alarms). Make them as detailed as Set A
(exact texts, limits, defaults), not vaguer.

## Set D: old documents for an existing product (1 set)
For **Gitea** (a different feature area from its Set A ticket; not on the list above):
- `import/old-cases.csv`: 15-20 old manual test cases, columns `ID,Title,Steps,Expected,Priority`, written
  as if for an older version of the app. 5-7 of them are deliberately out of date (a renamed button, a
  changed message, a removed option, a different default, a different limit). The rest still hold.
- `import/manual.md`: 2-3 pages of a user manual for the same area, written the same way: 3-5 out-of-date
  statements, the rest true.
- `keys/import.md`: one row per out-of-date item: `| Source (case ID or manual section) | Says | App does | |`,
  and a list of the items that still hold. Checked in the running app.

## Rules for every ticket and document
- Every criterion is checkable in the UI by a tester who starts from the app's current data and may
  create their own test data in the same flow. Nothing may depend on data the tester can't create (another
  user's account, an email arriving, a second device).
- Nothing may need deleting data you didn't create, deleting an account, changing a password or security
  settings, payments, or solving a CAPTCHA.
- Exact texts in "App does" are copied character for character from the screen.
- A mismatch must be visible in the UI (not only in the code or the network traffic).
- Write the tickets the way a real team would. Don't aim them at any testing tool's strengths or weaknesses.
- Name any data you create starting with `QA-`. Don't change or delete data you didn't create; delete what
  you created when a key is done, if the app lets you.

## When everything is done
1. `SUMMARY.md`: one row per ticket/document (name, app, criteria, mismatches by AC number, screens used).
2. Freeze: `sha256sum tickets/* keys/* import/* > FROZEN-<date>.sha256`.
3. Say you are done. Don't change anything after the freeze.
