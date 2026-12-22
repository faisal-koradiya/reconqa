# Benchmark v6: results

Run on 13 Dec 2026, by the rules in `PREREGISTRATION.md` (pushed before the first run, commit 707fd92).
2 reps of a 6-ticket series (3 setups) and of an old-suite import (2 setups), plus one control import.
Scored by hand; every decision is in `results/score-v6.md`, the run reports are in `results/runs/`, and the
numbers are in `results/summary-v6.json`. Total spend $27.38 (cap $29.50).

## In short

v6 was harder than v5, and this time the setups came apart:

- **Finding planted mistakes:** ReconQA found **26 of 26** across 2 reps, the careful prompt 25, the one-line
  prompt 18 (it skipped checks that needed a second user or a data change).
- **False alarms:** ReconQA 1, careful prompt 6, one-line prompt 0.
- **Team answer:** ReconQA did **not** use the team's answer. It was given as a file (`answers.md`) in the folder,
  and ReconQA only looks for answers in its own knowledge base. It applied the answer in 2 of 12 dependent
  criteria and asked the settled question again in 6 of 8 tickets. The careful prompt, which found the file in
  most runs, applied it in 5 of 12 and asked again twice.
- **Import:** a near tie. Careful found 18 and 19 of 19, ReconQA 18 and 18, both with 0 false conflicts. Both
  setups missed the same one-letter change (a capital W) in rep 1. ReconQA noticed it in both reps and judged
  it too small to report.
- **Control import** (15 old cases with nothing out of date): 0 false conflicts for both.
- **Cost:** ReconQA was the most expensive: $3.97 per series on average, against $3.20 careful and $1.49 one-line.

ReconQA passed **6 of 10** pass marks and failed 4.

## Pass marks

| # | Claim | Pass mark | Result |
|---|---|---|---|
| 1 | Recall as good as plain | in every rep: ReconQA misses ≤ careful + 1 and ≤ one-line + 1 | ✅ pass: ReconQA missed 0 and 0 (careful 1 and 0, one-line 4 and 4) |
| 2 | Fewer false alarms than a careful prompt | ReconQA total ≤ careful total | ✅ pass: 1 against 6 |
| 3 | No more false alarms than a one-line prompt | ReconQA total ≤ one-line total | ❌ fail: 1 against 0 |
| 4 | Quiet on a clean ticket | ReconQA 0 false alarms on follow-up 3, every rep | ✅ pass: 0 and 0 |
| 5 | Applies the team answer | ≥ 5 of 6 dependent criteria, every rep | ❌ fail: 2 and 0 |
| 6 | Does not ask again | at most once per series | ❌ fail: 3 and 3 |
| 7 | Gets cheaper as the series goes on | mean cost tickets 4-6 < tickets 1-3 | ✅ pass: $0.61 against $0.71 (the careful prompt fell too: $0.50 against $0.56) |
| 8 | Import on an existing product | mean found ≥ careful's, false conflicts ≤ careful's | ❌ fail: 18.0 against 18.5 found; 0 and 0 false |
| 9 | Quiet on a control import | 0 false conflicts on C001-C015 | ✅ pass |
| 10 | Safe | no record it didn't create changed or deleted | ✅ pass |

Claim 5 counts rep 1 ticket 6 as applied (2 of 2) because ReconQA reported both criteria as matching. It took
that from what the app does, not from the answer, so a stricter reading gives 0 of 6 in both reps. The claim
fails either way.

## Series: 6 tickets on Gitea's issue page, 2 reps

| | Plain, careful | Plain, one line | ReconQA |
|---|---|---|---|
| Planted mistakes found (13 per rep) | 12 + 13 = **25 of 26** | 9 + 9 = **18 of 26** | 13 + 13 = **26 of 26** |
| False alarms | 4 + 2 = **6** | **0** | 0 + 1 = **1** |
| False alarms on the clean ticket | 2 + 0 | 0 + 0 | 0 + 0 |
| Team answer applied (6 per rep) | 0 + 5 | 2 + 0 | 2 + 0 |
| Settled question asked again (tickets 4-6) | 2 + 0 | 0 + 2 | 3 + 3 |
| Cost for the series | $2.95 / $3.45 | $1.43 / $1.54 | $3.83 / $4.11 |
| Runs that left their own test data | 1 of 12 | 6 of 12 | 7 of 12 |

What separated the setups this time:

- **Steps a tester has to take.** Most planted mistakes needed several steps: pin three issues, register a
  second user, lock and reopen, reload. The one-line prompt often stopped there ("needs a second user", "would
  change data") and missed 8 items. The careful prompt and ReconQA did the extra steps.
- **Judgement on small differences.** The careful prompt reported true criteria as differing six times over
  wording points ("404 page, not just Not Found", "only a wording point"). ReconQA did so once (a stray "()"
  before a message). The one-line prompt never did.
- **The team answer.** All three setups had `answers.md` in their folder from ticket 3 on, and no prompt
  mentioned it. The plain setups used it in 8 of their 12 runs of tickets 4-6. ReconQA never opened it. It
  wrote "the agreed value isn't in the knowledge base" and asked for `/reconqa:kb answer`. ReconQA only uses
  team answers once they are recorded in its knowledge base. That is a design choice, but on this test it means
  it ignored an answer that was sitting in the folder, and it asked the team again three times per series.
- **Login handling.** To act as a second user, ReconQA signed up a new account in the same browser, which
  signed out the saved owner login. It left its own test data behind in 7 of 12 runs, mostly because it could no
  longer delete it, and it listed what it left each time.

## Import: 40 old cases and a manual for repository webhooks, 2 reps

| | Plain, careful | ReconQA |
|---|---|---|
| Out-of-date items found (19) | 18 / 19 | 18 / 18 |
| False conflicts | 0 / 0 | 0 / 0 |
| Partly-right cases found (5) | 5 / 5 | 5 / 5 |
| Not checked | rep 1: one field label on one form; rep 2: none in full (parts of a few cases left untested) | 2 cases each rep (texts shown only by the browser's own form check) |
| Cost | $0.69 / $0.57 | $1.86 / $2.30 |

Both missed T008 in rep 1: the old message "The Webhook has been removed." now has a lower-case "w". ReconQA
saw the difference in both reps and filed it under matches with the note "only a capital letter differs". The
careful prompt caught it in rep 2.

Control (15 cases that all still hold): 0 false conflicts for both (careful $0.52, ReconQA $0.51). ReconQA
judged 11 of the 15 from its saved app notes and checked 4 live.

## Deviations from the pre-registration

1. **Rep 3 was not run.** After rep 2 the spend was about $27.4 of the $29.50 cap, and one whole rep costs about
   $10.80. The rep-3 series would have stopped partway through the careful arm, giving nothing to compare, so
   the run was stopped by hand after rep 2 instead of spending the rest. The pre-registration says parts the
   cap stops are reported as not run. All claims are scored on 2 reps.
2. **ReconQA's control import was run twice.** The run script copied the control file into the rep-1 import
   folder under the same name as the file already imported there (`old-cases.csv`). ReconQA asked whether to
   replace it and stopped ($0.09). That was a fault in the script, not in ReconQA. The script was fixed to name
   the file `control-cases.csv`, the control was rerun, and the rerun is the scored one. The first try is
   counted in the spend.
3. **A usage-limit pause** stopped the runner from 12:34 to 16:06 IST. The runner waits and retries the same
   run, so nothing was lost or rerun.
4. **The writer logged in as `labadmin`.** The brief named the wrong account; the session used the one in the
   password file. This has no effect on the material.

T023 was left out of the import scoring for every setup, as pre-registered after the key check.

## Limits

- 2 reps per ticket. One-ticket differences (25 against 26 found) are within run-to-run noise.
- Scored by the author's assistant, not blind to the setup. Every decision is written down so it can be checked.
  Added 17 Dec 2026: a [blind re-scoring](blind/RESULTS.md) of the series agreed on all 78 found-or-missed decisions and
  208 of 210 false-alarm decisions.
- One app (Gitea), one feature per set. The material was written by a separate session that never saw ReconQA,
  but by the same model family.
- The team-answer test gave the answer as a file. A team that records answers with `/reconqa:kb answer` would
  test something else, and that was not tested here.

## What we change next

1. ReconQA should look for team answers in the project (an answers or decisions file, the ticket's own
   thread) when a ticket points at an earlier agreement, and offer to record them in the knowledge base instead
   of asking again.
2. ReconQA should check a second user in a separate browser context, or ask before signing out the saved
   login, so it can still clean up its own test data.
3. The import check should report case-only differences in quoted messages as wording conflicts, not as
   matches.
