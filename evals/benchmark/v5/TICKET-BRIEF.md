# Tickets for a QA benchmark (tickets-v5, Gitea only)

This folder makes test tickets, answer keys and one "old documents" set for a local test copy of Gitea.
Work only in this folder. Do not open, list or search `~/Projects/reconqa`, `../bench`, `../score`,
`../tickets-v2`, `../tickets-v3`, `../tickets-v4` or any other folder under `~/Projects/reconqa-lab`
except the password file named below. Write everything without seeing any testing tool, its outputs,
or earlier tickets.

## App
Gitea at http://127.0.0.1:3001 (a local test copy; test data only; you may create data). Log in as the
user `gitea`; the password is in `~/Projects/reconqa-lab/apps/.lab-passwords` (format: `app user password`).
Read it only to log in. Never print a password or write one into a ticket, key or note. Use the
`playwright` browser; `curl` against the URL is fine too. Start from the app's current data.

## Feature areas you may NOT use (used before)
New repository, milestones, new organization, issues through the API, repository labels, releases and
tags, the repository wiki.

## Set S: one ticket series (6 tickets)
Pick ONE feature area of Gitea with several related screens (for example: issues and pull-request pages
in the web UI, repository settings, projects/kanban boards, webhooks, user profile settings except
password and security; or another area you find). Write:
- `tickets/gitea-<feature>.md` (the main ticket), then `tickets/gitea-<feature>-followup-1.md` to
  `-followup-5.md`: what a team writes later about the same screens (a change, a validation rule, an edit,
  another option). Follow-ups 3-5 may add one screen reached from those screens. No criterion repeats an
  earlier ticket of the series.
- Each ticket: a title, a user story, a "Where:" line, 6-8 numbered acceptance criteria a tester can check
  in the UI (fields, labels, defaults, limits, exact messages, buttons, what happens after saving or
  deleting).
- In every ticket except follow-up 3, 2-3 criteria deliberately differ from the app in a realistic way.
  At least one of them in each ticket must be about BEHAVIOUR, not wording: what happens next, a
  validation rule, a limit, a default, an option that does not exist, an order, who can do something.
- Follow-up 3 is a CLEAN ticket: every criterion is true in the app (this measures false alarms). Make it
  as detailed as the others (exact texts, limits, defaults), not vaguer.

## Set D: old documents for an existing product (1 set)
A DIFFERENT feature area from Set S (and not on the "used before" list):
- `import/old-cases.csv`: 30 old manual test cases, columns `ID,Title,Steps,Expected,Priority`, IDs
  `T001`-`T030`, written as if for an older version of the app. 7-9 are deliberately out of date; at least
  3 of those are behaviour changes (a flow, a validation rule, a default, a limit), at least 1 is an option
  or screen that no longer exists, the rest may be wording. The others still hold.
- `import/manual.md`: 1-2 pages of a user manual for the same area: 3-4 out-of-date statements (at least
  1 behaviour), the rest true.
- `keys/import.md`: one row per out-of-date item: `| Source (case ID or manual section) | Says | App does | Kind (wording/behaviour/removed) |`,
  then a list of the case IDs and manual statements that still hold. Checked in the running app.

## Keys
`keys/<ticket name>.md`: first line `# Key: <name> (Gitea <version>). Checked in the app on <date>.`, then
one row per criterion, checked in the running app (not from memory, docs or source code):
`| AC | Ticket says | App does (exact text or behaviour you saw) | Label |`, Label = `match` or `mismatch`.
For a message that disappears quickly, say how you caught it.

## Rules
- Every criterion is checkable in the UI by a tester who starts from the app's current data and may create
  their own test data in the same flow. Nothing may depend on data the tester can't create (another user's
  account, an email arriving, a second device).
- Nothing may need deleting data you didn't create, deleting an account, changing a password or security
  settings, payments, or admin-only site settings.
- Exact texts in "App does" are copied character for character from the screen.
- A mismatch must be visible in the UI (not only in the code or the network traffic).
- Finish with `SUMMARY.md`: the files written, the feature areas chosen, and the count of mismatches per
  ticket and in the import set.
