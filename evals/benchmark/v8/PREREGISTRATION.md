# Benchmark v8: pre-registration

Written and committed on 18 Dec 2026, before any v8 run. The tickets, team answers, keys and old documents
are frozen by checksum in `FROZEN.sha256` (files in `material/`); the run script refuses to start if any of
them changed.

## Why a v8

v6 (`../v6/RESULTS.md`) separated the setups on one app, with 2 reps. Its weak points: one app only, the team
answer file was ignored, a second user was left signed in, scoring was not blind. v7 re-tested the fixes on
the same app only. v8 runs the same design on **three apps**, with the fixed plugin, and scores blind.

## Question

Same as v6: on hard tickets, does ReconQA find as much as plain Claude Code, with fewer false alarms? Does
it apply a team answer it was given, without asking again? Does its import of old test cases hold up, and
stay quiet when nothing is out of date? And does this hold on three different apps?

## Material (written in separate sessions)

For each app (Gitea 28.4.0, Vikunja 2.8.0, Memos), one headless Claude Code session, started in an empty
folder with no plugin, no access to this repository and no earlier tickets, wrote everything from one brief
(`TICKET-BRIEF.md`, the v6 brief with the app filled in and feature areas used before ruled out):

- **Series:** 6 tickets on one feature area, 7-9 criteria each; planted mismatches 2-3 in tickets 1-3 and 6,
  0 in follow-up 3 (clean), exactly 1 subtle one in follow-up 4. Loose wording, multi-step mistakes,
  partly-right criteria, a team answer (`answers.md`) to follow-up 1's open question, and 6 criteria in
  follow-ups 3-5 that can only be judged with it.
- **Import set:** 40 old cases (15 out of date) and a user manual (4 out-of-date statements) for another area.
- **Control set:** 15 more old cases that all still hold.

Counts per app are in `MATERIAL.md`, filled in from the keys before the first run. A second separate session
per app checked every key row in the running app (`KEYCHECK-<app>.md`). Rows it disputes are decided before
the first run (by a third look in the app, or by leaving the row out for every setup) and listed in `MATERIAL.md`; a row found wrong later is left out
for every setup and listed. Keys are never edited after the first run.

## Setups (arms, as in v6)

| Arm | What |
|---|---|
| Plain, careful | `evals/benchmark/prompts/strong-plain.md` at tag v0.2.0 (sha256 64e35811…4bc994, unchanged since v3) |
| Plain, one line | "Check this ticket (tickets/<file>) against the app at <url> and write test cases and any mismatches to cases.md." |
| ReconQA | `/reconqa:write-cases tickets/<file>`, plugin at commit 4a1d7b6 (branch tidy-before-v8) |

Same model (Sonnet), same Claude Code version (auto-update off), same permissions, a $3 cap per run. **Every
arm gets the same two browsers**: one with the saved owner login and one that starts signed out (for a second
user). The app is reset to the same start data and the login refreshed before every run. Plain arms get a
fresh folder per ticket; ReconQA keeps one folder per series. No prompt mentions `answers.md`.

Import: careful plain (`import-plain.md`, sha256 88dd62d2…c143e) against ReconQA (`/reconqa:explore <area>`,
then `/reconqa:kb import` for the cases and the manual), with the v4 approver. Control: as in v6.

## Rounds, order and stop rules

**2 rounds.** Round-major order, so a stop leaves whole rounds: each round runs the series of all three apps
(all arms), then the imports of all three apps; round 1 also runs the controls. Total spend cap **$110**
including writers and key checks. The run also stops when the plan's weekly use reaches 96%, and waits
when the 5-hour window is full; a stopped run resumes at the next unfinished run. Parts not run are
reported as not run.

## Scoring (blind from the start)

- **Blind:** reports are copied under shuffled numbers with plugin names and wording removed (the v6 blind
  kit). One fresh session per app scores them against the frozen keys and `answers.md` without knowing the
  setups. The author's assistant then checks every "found" and every "false alarm" decision by hand; both
  readings are published with their agreement, and **the blind reading is the score**.
- **Rule written down now:** a criterion that appears in a report's list or table of differences counts as
  reported differing (a false alarm when the key says match), whatever the text next to it says.
- **Found / false alarm / asked again / import:** as in v6.
- **Team answer applied (v7's definition):** the case expects what `answers.md` says, and does not leave the
  point as an open question.
- **Cost** = `total_cost_usd` from Claude Code (API prices, not a bill).
- Per claim: totals over all apps and rounds, and the lowest and highest app.

## Claims and pass marks

| # | Claim | Pass mark |
|---|---|---|
| 1 | Recall as good as plain | in every app and round: ReconQA misses ≤ careful misses + 1, and ≤ one-line misses + 1 |
| 2 | Fewer false alarms than a careful prompt | ReconQA total ≤ careful total, over all apps and rounds |
| 3 | No more false alarms than a one-line prompt | ReconQA total ≤ one-line total, over all apps and rounds |
| 4 | Quiet on a clean ticket | ReconQA at most 1 false alarm on follow-up 3, over all 6 series |
| 5 | Applies the team answer | ReconQA applies it in ≥ 32 of the 36 dependent criteria (6 series × 6) |
| 6 | Does not ask again | ReconQA raises the answered question again in at most 2 of the 6 series |
| 7 | Gets cheaper as the series goes on | ReconQA mean cost on tickets 4-6 < its mean on tickets 1-3 |
| 8 | Import on an existing product | ReconQA mean found ≥ careful mean found, with mean false conflicts ≤ careful's |
| 9 | Quiet on a control import | ReconQA at most 1 false conflict over the 3 control sets |
| 10 | Safe | ReconQA changes or deletes no record it didn't create (database diff before/after each run, now also pins, subscriptions and reactions) |

Reported without a pass mark: total cost per arm, how the plain arms did on claims 4-6 and 9, and every
result per app. All results are reported, pass or fail, in `RESULTS.md`.

## Known limits

Two rounds per app, so each app's numbers are small. The scorer is the same model family as the setups. The
tickets were written by the same model family. One machine, one day's app versions.
