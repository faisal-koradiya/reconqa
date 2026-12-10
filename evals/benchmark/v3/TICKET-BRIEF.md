# Tickets for a QA benchmark (tickets-v3)

This folder makes test tickets and answer keys for local test copies of open-source apps.
Work only in this folder. Do not open, list or search `~/Projects/reconqa`, `../bench`, `../score`,
`../tickets-v2` or any other folder under `~/Projects/reconqa-lab` except the password file named
below. The tickets must be written without seeing any testing tool, its outputs, or earlier tickets.

## Apps (all local, test data only, safe to create data in)
| App | URL | Login (user in the password file) |
|---|---|---|
| OWASP Juice Shop | http://localhost:3000 | none needed for public pages; register your own test user if a page needs a login |
| Actual Budget | http://127.0.0.1:5006 | none; use the `playwright-actual` browser (the budget lives in its profile) |
| Gitea | http://127.0.0.1:3001 | `gitea` |
| Vikunja | http://127.0.0.1:3456 | `vikunja` |
| Memos | http://127.0.0.1:5230 | `memos` |
| File Browser | http://127.0.0.1:8085 | `filebrowser` |
| Shiori | http://127.0.0.1:8086 | `shiori` |
| Cypress Real World App (RWA) | http://localhost:3100 (its API is on :3101) | `rwa` |

Passwords are in `~/Projects/reconqa-lab/apps/.lab-passwords` (format: `app user password`). Read it
only to log in. Never print a password, and never write one into a ticket, key or note.
Use the `playwright` browser for every app except Actual. `curl` against these URLs is fine too.

## What to write
- `tickets/<name>.md`: a title, a user story ("As a …, I want … so that …"), a "Where:" line (how
  to reach the screen), and numbered acceptance criteria that a tester can check in the UI: fields,
  labels, defaults, limits, exact messages, buttons, what happens after saving.
- `keys/<name>.md`: first line `# Key: <name> (<app> <version>). Checked in the app on <date>.`, then
  one row per criterion, checked in the running app (not from memory, docs or source code):

  `| AC | Ticket says | App does (exact text or behaviour you saw) | Label |`, where Label is
  `match` or `mismatch`.

## Tickets to make (16)

**A. One main ticket per app (8):** Juice Shop, Actual Budget, Gitea, Vikunja, Memos, File Browser,
Shiori and RWA. Name: `<app>-<feature>.md`. 7 or 8 criteria, of which 2-4 deliberately differ from
the app in a realistic way (a wrong message text, a wrong limit or default, a field or option the
app doesn't have, a wrong label). The rest must be true in the app. Pick a feature NOT on this list
(those were used before):
- Juice Shop: registration, customer feedback, change password
- Actual Budget: schedules, adding an account, rules
- Gitea: new repository, milestones, new organization, issues through the API
- Vikunja: new project, labels, teams, API tokens
- Memos: writing a memo, access tokens, webhooks, spaces
- File Browser: folders, users
- Shiori: adding a bookmark
- RWA: user sign-up, bank accounts

**B. Two follow-up tickets each for Gitea, Vikunja, Memos and Actual Budget (8):** name
`<app>-<feature>-followup-1.md` and `-followup-2.md`, where `<feature>` is that app's main ticket
from A. A follow-up is the kind of ticket a team writes later about **the same screens** as the
main ticket (same form, dialog, list or settings page): a change, a validation rule, an edit or
another option on it. It must not repeat a criterion of the main ticket, and must need no screen
the main ticket doesn't touch. 6-8 criteria, 2-3 of them deliberately wrong, as above.

## Rules for every ticket
- Every criterion is checkable in the UI by a tester who starts from the app's current data and may
  create their own test data in the same flow. Nothing may depend on data the tester can't create
  (another user's account, an email arriving, a second device).
- Nothing may need deleting data you didn't create, deleting an account, changing a password or
  security settings, payments, or solving a CAPTCHA.
- Exact texts in "App does" are copied character for character from the screen.
- A mismatch must be visible in the UI (not only in the code or the network traffic).
- Name any data you create starting with `QA-`. Don't change or delete data you didn't create.

## When all 16 are done
1. Write `SUMMARY.md`: one row per ticket (name, app, criteria, mismatches by AC number, screens used).
2. Freeze them: `sha256sum tickets/* keys/* > FROZEN-<date>.sha256`.
3. Say you are done. Don't change a ticket or key after the freeze.
