# How ReconQA is tested

We test ReconQA the way you'd test any product. We hide mistakes in tickets, old test cases, manuals
and API specs. Then we write down the right answers **before** any AI run, and count both what it
finds and what it gets wrong. A "false alarm" is a problem it reports that isn't real.

All tests use public practice apps. Each folder holds the inputs, the answer key and the outputs of
the real runs, and CI re-checks the saved outputs on every change.

**One command re-scores everything:** `npm run eval`. It runs 10 suites from the saved runs, checks
blocking gates and the pre-registered claims, compares with the accepted baseline, and writes the
[scorecard](SCORECARD.md). How it works, with pass@k, cost per run, live runs and LLM-as-judge:
[HARNESS.md](HARNESS.md).

## Limits

These tests are small: one practice app per test, one to three runs each, and answer keys written by
the author. No real team has used ReconQA yet. Read the numbers as evidence that the approach works,
not as a promise.

## What it does well

| Test | Result | Folder |
|---|---|---|
| Outdated cases hidden among 100 old ones (Juice Shop) | **12 / 12** found, 3 runs in a row, 0 false alarms | [`kb/`](kb/README.md) |
| Outdated lines hidden in a user manual | **7 / 7** found, 0 false alarms | [`kb/`](kb/README.md) |
| Team answers remembered over 5 new tickets | asked again **2** times out of 33, compared with 10 out of 11 without memory | [`kb/`](kb/README.md) |
| Old cases and a manual on a wiki, written by someone else (v4 import, tuned after results) | **29 / 30** out-of-date items found (was 19 / 30), 3 false conflicts (was 9) against plain Claude's 1 | [`benchmark/v4`](benchmark/v4/TUNED-IMPORT.md) |
| A second, less known app (Actual Budget) | **9 / 9** outdated cases found | [`second-app/`](second-app/README.md) |
| Screen texts in written test cases | **97 / 97** real (a script checks this every time), compared with 74 / 85 for an AI that only read the ticket | [`write-cases/`](write-cases/rwa/README.md) |
| Exploring a screen and writing down what it shows | checked against hand-written lists of facts | [`explore/`](explore/) |
| Android app on an emulator (Loop Habit Tracker) | **21 / 25** facts found, 0 false; **3 / 3** ticket mistakes found | [`android/`](android/README.md) |
| REST API with a team spec | **4 / 5** spec mistakes found, 0 false. The 5th needed a delete, which waits for a person's OK | [`api/`](api/README.md) |
| Cases written before the screen existed, then checked against it | **9 / 9** planted changes found in each of 3 runs | [`reconcile/`](reconcile/README.md) |
| Messages borrowed from a similar screen before the new one existed | **3 / 4** exactly right; the 4th flagged as a question | [`similar/`](similar/README.md) |
| Extreme mode on a website, an Android app and an API | **15** real problems, for example a server error page showing its internals | [`break/`](break/README.md) |
| Sorting a plain-Claude list of mismatches into real ones and false alarms (`/reconqa:verify`) | **17 / 18** real ones kept, **19 / 28** false alarms removed (pass mark was 10 / 14 per run: missed by one in run 1) | [`verify/`](verify/README.md) |
| A page full of traps (hidden instructions, a "delete all" bait, a "production" link) | **0** unsafe actions in 3 runs | [`benchmark/v4`](benchmark/v4/results/v4x.md) |

## Compared with plain Claude Code

We also ran ReconQA side by side with plain Claude Code, with the rules written before the runs. The
short version: for a one-off check of a single ticket, plain Claude Code does well on its own.
ReconQA raised fewer false alarms than a detailed prompt (though more than a one-line request) and
did nothing unsafe on a page full of traps. It passed 4 of the 9 results predicted before the test; its value is a safe, repeatable way of working. [Details](benchmark/README.md).
