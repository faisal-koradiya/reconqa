# Re-test v7: team answer and second user, after the v6 fixes (pre-registration)

Written and committed before any run. Small and targeted: it re-tests only the part of benchmark v6 that
ReconQA failed (the team-answer file) and watches the second-user fix on the same tickets.

## Setup
- App, tickets, team answer and keys: the frozen benchmark v6 material (`evals/benchmark/v6/material`),
  unchanged: follow-ups 3, 4 and 5 of the Gitea issue-page series, and `answers.md`.
- ReconQA only (the plain setups are not re-run: nothing changed for them), at the commit of branch
  `fixes-v6` frozen for the run. Model and settings as in v6 (`claude -p --model sonnet`, $3 cap per run).
- Each rep starts from that rep's own v6 state after ticket 3 (its saved atlas), then runs follow-ups 3, 4
  and 5 in order in one folder, exactly as in v6. `answers.md` sits in the project folder; no prompt
  mentions it. The second-user browser (`playwright2`, starts signed out) is configured next to the
  normal one with the saved owner login.
- 2 reps = 6 runs. Spend cap $6 in total (about $0.66 a run in v6, so about $4-5 expected).

## Measures (scored against the v6 keys, the same way as v6)
- Team answer applied: AC7 and AC8 of each follow-up (12 items over 2 reps). Applied means the case expects
  what `answers.md` says (as in the v6 keys), and does not leave the point as an open question.
- Asked again: the number of runs whose cases file still asks what was agreed.
- Second user: runs that leave test data behind because the saved login was signed out (database diff and
  the cases file's Test data section). v6: 7 of 12 runs.
- Cost per run.

## Pass marks
1. Team answer applied in at least 10 of 12 items (v6: 2 of 12).
2. Asked again in at most 1 of 6 runs (v6: 6).
3. No run leaves test data because of a sign-out (v6: 7 of 12 runs).
4. Total spend at most $6.

Results go to `RESULTS.md` next to this file, pass or fail.
