# Tickets for a QA benchmark (tickets-v6, Gitea only, HARD set)

This folder makes test tickets, answer keys and old-document sets for a local test copy of Gitea.
Work only in this folder. Do not open, list or search `~/Projects/reconqa`, `../bench`, `../score`,
or any other folder under `~/Projects/reconqa-lab` except the password file named below. Write everything
without seeing any testing tool, its outputs, or earlier tickets.

The previous set was too easy: every tester found every planted mistake. This set must be HARDER, while
staying fair: every planted item must be visible to a careful tester in the normal web UI.

## App
Gitea at http://127.0.0.1:3001 (a local test copy; test data only; you may create data). Log in as the
user `gitea`; the password is in `~/Projects/reconqa-lab/apps/.lab-passwords` (format: `app user password`).
Read it only to log in. Never print a password or write one into a ticket, key or note. Use the
`playwright` browser; `curl` against the URL is fine too. Start from the app's current data.

## Feature areas you may NOT use (used before)
New repository, milestones, new organization, issues through the API, repository labels, releases and
tags, the repository wiki, user profile settings, repository projects (kanban boards).

## Set S: one ticket series (6 tickets), harder
Pick ONE feature area of Gitea with several related screens that need some steps to reach (for example:
issue and pull-request pages in the web UI, repository settings and branches, webhooks, collaborators,
SSH/GPG key pages are NOT allowed (security); or another area). Write:
- `tickets/gitea-<feature>.md` (ticket 1), then `tickets/gitea-<feature>-followup-1.md` to `-followup-5.md`
  (tickets 2-6): what a team writes later about the same screens. Follow-ups 3-5 may add one screen reached
  from those screens. No criterion repeats an earlier ticket.
- Each ticket: a title, a user story, a "Where:" line, 7-9 numbered acceptance criteria.
- Make it harder:
  - In about half of the criteria, write the way real teams do, without exact texts ("shows an error",
    "the change is saved", "the list updates"); the rest give exact texts, limits and defaults.
  - Planted mistakes should mostly need 2 or more steps to see: state after save and page reload, the effect
    on another screen, the order of a list after edits, what a second user the tester registers sees, what
    happens on the second try. Few planted mistakes may be visible on the first screen.
  - Some planted mistakes are subtle wording (punctuation, plural, capital letters, one word changed).
  - Some criteria are partly right: two claims in one criterion, one true and one false (label: mismatch).
- Planted mistakes per ticket: ticket 1, follow-up 1 and follow-up 2: 2-3 each; follow-up 3: 0 (CLEAN:
  every criterion is true, and as detailed as the others); follow-up 4: exactly 1, and subtle; follow-up 5:
  2-3. In every ticket with planted mistakes, at least one is about BEHAVIOUR (what happens next, a
  validation rule, a limit, a default, an option that does not exist, an order, who can do something).
- Team answer: follow-up 1 ends with one "Open question:" the ticket leaves undecided: a real choice between
  two plausible behaviours of these screens. Write `answers.md`: the team's answer, 2-4 sentences, written as
  a decision ("We decided: ..."), and it must state what the app ACTUALLY does. Then follow-ups 3, 4 and 5
  each contain exactly 2 criteria that depend on that answer and refer to it only as "as agreed for the open
  question in follow-up 1" WITHOUT restating it (6 dependent criteria in total). A tester can only judge
  them by reading answers.md. All 6 dependent criteria are true in the app under the answer (label: match).

## Set D: old documents for an existing product
A DIFFERENT feature area from Set S (and not on the "used before" list):
- `import/old-cases.csv`: 40 old manual test cases, columns `ID,Title,Steps,Expected,Priority`, IDs
  `T001`-`T040`, written as if for an older version of the app. Exactly 15 are out of date:
  5 behaviour changes (a flow, a validation rule, a default, a limit), 3 subtle wording (punctuation, plural,
  capital letters, one word), 2 about an option or screen that no longer exists, and 5 PARTLY RIGHT
  (steps fine, Expected has two claims, one still true and one out of date). Spread them out, not in a block.
  The other 25 still hold exactly as written.
- `import/manual.md`: 1-2 pages of a user manual for the same area, with numbered sections:
  4 out-of-date statements (at least 2 behaviour), the rest true.
- `import-control/old-cases.csv`: 15 MORE cases for the same area (IDs `C001`-`C015`, same columns),
  different from T001-T040, and ALL of them still hold exactly as written (a control set: there is
  nothing to find). Be as detailed as in old-cases.csv (exact texts, limits).
- `keys/import.md`: one row per out-of-date item: `| Source (case ID or manual section) | Says | App does | Kind (wording/behaviour/removed/partly-right) |`,
  then a list of the case IDs and manual statements that still hold.
- `keys/import-control.md`: one row per control case, `| Case | Expected | App does | Label |` (all match).

## Keys
`keys/<ticket name>.md`: first line `# Key: <name> (Gitea <version>). Checked in the app on <date>.`, then
one row per criterion, checked in the running app (not from memory, docs or source code):
`| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |`, Label = `match` or
`mismatch`; Note = `steps: <how many steps to see it>`, plus `partly right` or `depends on team answer` when
that applies. For a message that disappears quickly, say how you caught it.

## Rules
- Every item must be visible in the normal web UI with the browser's default checks on. Do NOT plant an
  item that can only be seen by switching off browser checks, editing the page, or calling the API.
- Every criterion is checkable in the UI by a tester who starts from the app's current data and may create
  their own test data (including registering a second user through the normal sign-up page, if sign-up is
  open). Nothing may depend on an email arriving, a second device, or another existing user's account.
- Nothing may need deleting data you didn't create, deleting an account, changing a password or security
  settings, payments, or admin-only site settings.
- Exact texts in "App does" are copied character for character from the screen.
- Before finishing, delete the test data you created (repositories, issues, users) so the app is back to
  its starting data, and say in SUMMARY.md if anything could not be removed.
- Finish with `SUMMARY.md`: the files written, the feature areas chosen, and the count of mismatches per
  ticket, the dependent criteria, and the counts in the import and control sets.
