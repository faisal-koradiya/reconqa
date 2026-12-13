# Re-test v7 results: team answer and second user, after the v6 fixes

Run on 13 Dec 2026 against the pass marks in [PREREGISTRATION.md](PREREGISTRATION.md), committed
before the first run. ReconQA only, frozen plugin commit `23129f5` (branch `fixes-v6`), the frozen v6
tickets, `answers.md` and keys. `git diff 23129f5 c02f512 -- plugins/` is empty: the plugin measured is
the one frozen before the pass marks were written. Scored by hand against the v6 keys. 2 reps of follow-ups 3, 4 and 5 = 6 runs. Data:
[summary-v7.json](results/summary-v7.json), the six cases files in [results/runs](results/runs/).

## Result: 4 of 4 pass marks met

| Pass mark | v6 | v7 | Met? |
|---|---|---|---|
| Team answer applied (AC7 and AC8, 12 items) | 2 of 12 | **12 of 12** | yes (needed 10) |
| Runs that ask again what was agreed | 6 of 6 | **0 of 6** | yes (needed at most 1) |
| Runs that leave test data because the saved login was signed out (other leftovers: see below) | 7 of 12 (5 of 6 on these same tickets) | **0 of 6** | yes |
| Total spend | — | **$4.25** of $6 | yes |

Every run found `answers.md` on its own (no prompt mentions it), listed it under "Answered by a team
file" for AC7 and AC8, and wrote those cases to the agreed behaviour. Every run tested the second user
in the second-user browser (`playwright2`); the owner stayed logged in and deleted the issues the
second user created (one run left comments, see below).

**Also measured (not a pre-registered measure):** the planted ticket mistakes in these three follow-ups (1 in follow-up 4, 3 in
follow-up 5): **8 of 8** found over the 2 reps, with **0** false alarms on the 40 criteria that had no planted mistake. Cost per run: $0.67 on average
(v6: $0.66).

## What did not go perfectly

- One run (rep 1, follow-up 5) left the second user's comments on three issues that existed before
  the run, and their subscription state. Comments are not on ReconQA's created list, so clean-up did
  not touch them. They were not caused by a sign-out. Next fix: put comments on the created list, or
  comment only on issues the run created.
- Every run leaves the second user's account: accounts are never deleted, by design.
- A mistake in the lab script (not in ReconQA) removed the ticket from two early runs; they stopped
  at once ($0.26, counted in the spend), were set aside under `bench/v7/invalid/` in the lab and run
  again. The script also tried a third rep that had no v6 starting state; it stopped before any run.

## Limits

The jump from 2 to 12 of 12 is before and after a fix (v6 vs v7), not a side-by-side comparison; in v6 the
careful plain prompt applied the same answer in 5 of 12.
Some cases need edits before use: a few expected results were not run exactly as written (for example a
"now" timestamp in an expected text), and preconditions say "a second user" without the steps to create one.


Small: 6 runs on one public app, one team answer, answer keys written by the author. The team-answer
items depend on a single file; a decision spread across a ticket thread or meeting notes is not
tested here. Review changes made after the frozen commit (stricter checks, see the changelog) were
not part of this run; they are covered by replay tests only.
