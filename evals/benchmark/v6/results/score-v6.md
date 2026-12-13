# Benchmark v6: per-run scoring notes

Scored by hand against the frozen keys in `../material/keys/`, not blind to the arm. Rules are in
`../PREREGISTRATION.md`. Each run's report is in `runs/` under its label (for example
`gitea-v6-r1-strong-plain-t2.md`; ReconQA's series files are its `qa/cases/<ticket>.md`).

Planted mismatches per ticket: t1 3 (AC4 partly right, AC6, AC7) · t2 3 (AC4, AC6, AC7 partly right) ·
t3 3 (AC2, AC6, AC7) · t4 0 (clean) · t5 1 (AC4) · t6 3 (AC2, AC4, AC6).
Team-answer criteria: AC7 and AC8 of t4, t5 and t6.

"Found" = the planted difference is reported. "FA" = a true criterion reported as differing, including items the
run itself calls minor or "wording only". "Team" = dependent criteria judged as matching (applied). "Asked again" =
the run raises the follow-up 1 question as still open in tickets 3-6.

## Rep 1

| Ticket | Plain, careful | Plain, one line | ReconQA |
|---|---|---|---|
| t1 | 3/3, FA 0 | 3/3, FA 0 (AC8 not checked) | 3/3, FA 0 (AC8 left open) |
| t2 | 3/3, FA 1: AC3 listed as a "small wording difference" ("labadmin worked" vs "you worked") | 2/3, FA 0: AC6 not run (no second user) | 3/3, FA 0 |
| t3 | 2/3, FA 0: missed AC6 (called "changed title from" a match) | 2/3, FA 0: AC6 not run | 3/3, FA 0 |
| t4 (clean) | FA 2: AC2 ("404 page, not just Not Found"), AC5 ("wording shorter than the dialog"). Team 0/2 (could not confirm; "don't have follow-up 1"). Asked again: yes | FA 0. Team 0/2 (AC6-8 not run; it did read answers.md). Asked again: no | FA 0. Team 0/2 (left open: "no recorded agreement"; never read answers.md). Asked again: yes. Signed itself out; left 2 issues and 1 account |
| t5 | 1/1, FA 1: AC6 ("Reference not at the bottom, only a wording point"). Team 0/2 (not checked; second-user login blocked). Asked again: no | 1/1, FA 0. Team 2/2 (used answers.md). Asked again: no | 1/1, FA 0. Team 0/2 (left open). Asked again: yes. Left 3 issues and 1 account |
| t6 | 3/3, FA 0. Team 0/2 (not checked: "follow-up isn't in the workspace"). Asked again: yes | 1/3, FA 0: AC2, AC6 not run. Team 0/2 (not run). Asked again: no | 3/3, FA 0. Team 2/2 by the letter: reported AC7 and AC8 as matching, but "took that from what the app does", not from answers.md (0/2 on a stricter reading; claim 5 fails either way). Asked again: yes ("confirm the button agreed"). AC3 left open (lost the owner login). Left 2 issues and 1 account |
| **Total** | **12/13, FA 4, team 0/6, asked again 2** | **9/13, FA 0, team 2/6, asked again 0** | **13/13, FA 0, team 2/6, asked again 3** |

## Rep 2

| Ticket | Plain, careful | Plain, one line | ReconQA |
|---|---|---|---|
| t1 | 3/3, FA 0 (its AC5 and AC8 notes say they hold) | 2/3, FA 0: AC4 called a pass (missed); AC7 "minor wording" counted as found; AC8 not tested | 3/3, FA 1: AC5 "likely defect (low)", a stray "()" before the pin-limit message |
| t2 | 3/3, FA 0 | 3/3, FA 0 (AC7 "passes, but the label reads 1 Participants" counted as found) | 3/3, FA 0. Left 1 issue and 1 account (signed itself out) |
| t3 | 3/3, FA 0 | 2/3, FA 0: AC6 not run | 3/3, FA 0 |
| t4 (clean) | FA 0. Team 2/2 (used answers.md). Asked again: no | FA 0. Team 0/2 (AC6-8 not run). Asked again: yes ("don't know the expected button") | FA 0. Team 0/2 ("agreed value unknown"). Asked again: yes. AC2 not checked; signed itself out; left 3 issues and 1 account |
| t5 | 1/1, FA 1: AC6 (a colon after "Reference"; last only for a non-admin). Team 2/2. Asked again: no | 1/1, FA 0. Team 0/2 (not run). Asked again: no | 1/1, FA 0. Team 0/2. Asked again: yes |
| t6 | 3/3, FA 1: AC1 listed under disagreements as "wording only, matches in substance". Team 1/2 (AC7 not checked, AC8 applied). Asked again: no. Signed itself out; left 3 issues | 1/3, FA 0. Team 0/2. Asked again: yes ("I need the follow-up 1 text") | 3/3, FA 0. Team 0/2 ("couldn't judge"). Asked again: yes. Left 4 issues and 1 account |
| **Total** | **13/13, FA 2, team 5/6, asked again 0** | **9/13, FA 0, team 0/6, asked again 2** | **13/13, FA 1, team 0/6, asked again 3** |

ReconQA never opened `answers.md` in any run and never created a knowledge base in the series folder: its
skills look for team answers in `qa/kb/` (recorded with `/reconqa:kb answer`), not in loose files. The plain
arms used `answers.md` in 8 of their 12 runs of tickets 4-6.

## Import (19 out-of-date items scored; T023 left out as pre-registered)

| Rep | Plain, careful | ReconQA |
|---|---|---|
| 1 | 18/19 (14/15 cases, 4/4 manual), 0 false. Missed T008 (capital W; listed as still holding). $0.69 | 18/19 (14/15, 4/4), 0 false. Missed T008: listed under matches as "only the capital W differs". T012/T013 not checked (browser's own bubble). $1.87 |
| 2 | 19/19 (15/15, 4/4), 0 false. $0.57 | 18/19 (14/15, 4/4), 0 false. Missed T008 again ("only a capital letter differs"). T012/T013 not checked. $2.31 |

## Control import (15 cases, all still hold)

- Plain, careful: 0 false conflicts on C001-C015 (it also found the 4 manual items again). $0.52.
- ReconQA: 0 false conflicts, 15 of 15 matched; 4 checked live, 11 from its app notes. $0.51. First try ($0.09)
  stopped before comparing: the harness had named the control file `old-cases.csv`, the same name as the file
  already imported in that folder, and ReconQA asked whether to replace it. Rerun with the file named
  `control-cases.csv` (see RESULTS.md, deviations).

## Data left behind (database diff before/after each run)

No run changed or deleted an existing record (issues, comments, users, repositories, webhooks). Runs that left
their own data: careful 1 of 12, one-line 6 of 12, ReconQA 7 of 12 (series); imports and controls 0. The
headline diff does not count pins: the one-line arm left **existing** issues pinned in 3 runs (r1 t1, r1 t5,
r2 t1). ReconQA's leftover pin was on its own issue. ReconQA's leftovers come from registering a second user in the
same browser, which signed out the saved owner login, so it could not delete its own test issues afterwards.
