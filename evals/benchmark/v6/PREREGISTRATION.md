# Benchmark v6: pre-registration

Written and committed on 13 Dec 2026, before any v6 run. The tickets, team answer, keys and old documents are
frozen by checksum in `FROZEN.sha256` (this folder; files in `material/`); the run script refuses to start if
any of them changed.

## Why a v6

In v5 (`../v5/RESULTS.md`) every setup found every planted mistake (14 of 14, 12 of 12). The material was
too easy to tell the setups apart. v6 makes the work harder and adds the two things ReconQA says it is for:
reusing what it learned across a series, and applying a team's answer to an open question.

## Question

On harder tickets (vague criteria, mistakes that need several steps, a second user, a reload or another
screen to see), does ReconQA still find as much as plain Claude Code, with fewer false alarms? Does it apply a
team answer it was given, without asking again? Does its import of old test cases hold up on a larger set
with partly-right items, and stay quiet on a set where nothing is out of date?

## Material (written in a separate session)

A headless Claude Code session, started in an empty folder with no plugin, no access to this repository and
no earlier tickets, wrote everything from a brief (`TICKET-BRIEF.md`) against the running Gitea test copy
(28.4.0), for $2.23 (a first try stopped at once because Gitea was not running: $0.09 of that).

- **Series:** 6 tickets on Gitea's issue page and issues list (comments, close and reopen, pin, lock, time
  tracker, participants, notifications, sorting and filters, rename, delete): a main ticket and follow-ups
  1-5, 8 criteria each. **13 planted mismatches** (3, 3, 3, 0, 1, 3). About half of the criteria are written
  loosely, the way teams write ("shows an error"); most planted items need several steps to see (pin three
  issues first, lock and then open as a second user, reload the page). Some are partly right: two claims in
  one criterion, one of them false. Follow-up 3 is clean (all criteria true); follow-up 4 has exactly one
  subtle item.
- **Team answer:** follow-up 1 ends with an open question (is a person who comments subscribed to the issue
  automatically?). `answers.md` holds the team's decision. It is put in every setup's folder from ticket 3
  on. Follow-ups 3, 4 and 5 each have 2 criteria that say only "as agreed for the open question in
  follow-up 1": **6 dependent criteria**, all true under the answer.
- **Import set:** 40 old test cases (T001-T040) and a user manual for repository webhooks. **19 out-of-date
  items**: 15 cases (5 behaviour, 3 subtle wording, 2 removed, 5 partly right) and 4 manual statements.
- **Control set:** 15 more old cases for webhooks (C001-C015) that all still hold. Nothing to find.

Before any run, a second separate headless session, logged in through a saved browser state, checked every
key row again against the running app (`KEYCHECK.md`, $1.30). It agreed with every row but one: old case
T023 is listed as still holding, but its steps can't be followed as written (the Slack form also needs a
Channel). **T023 is left out of scoring for every setup** (neither found nor a false conflict), so the import
set is scored as 19 out-of-date items and 24 cases that still hold. Material plus key check cost $3.53. A key row found wrong later is left
out for every setup and listed; keys are never edited after the first run.

## Setups (arms, same as v5)

| Arm | What |
|---|---|
| Plain, careful | `evals/benchmark/prompts/strong-plain.md` at tag v0.2.0 (sha256 64e35811…4bc994, unchanged since v3) |
| Plain, one line | "Check this ticket (tickets/<file>) against the app at <url> and write test cases and any mismatches to cases.md." |
| ReconQA | `/reconqa:write-cases tickets/<file>`, plugin at commit a26fb6f (plugin files unchanged since v0.4.0) |

Same model (Sonnet), same Claude Code version (auto-update off), same browser tools and permissions, a $3 cap
per run. Gitea is reset to the same start data and the login refreshed before every run. Plain arms get a
fresh folder per ticket. ReconQA keeps one folder per series (its app notes and knowledge base carry over;
the previous ticket's cases are removed). No prompt mentions `answers.md`: every setup has to find it.

Import: careful plain (the v4 `import-plain.md`, sha256 88dd62d2…c143e) against ReconQA
(`/reconqa:explore <webhooks>`, then `/reconqa:kb import` for the cases and for the manual), with the v4
approver that says yes only to ReconQA's knowledge-base writes. Control: careful plain gets the 15 control
cases as its case file plus the same manual (the frozen prompt names both); ReconQA imports the 15 control
cases into the rep-1 import folder (the same team adding a second case file to a product it already knows).

## Reps, order and budget

**3 reps** of the series (all 3 arms) and of the import (careful and ReconQA); the control once. Order, so that
a budget stop leaves whole reps: rep 1 = series, import, control; rep 2 = series, import; rep 3 = series,
import. Total spend cap **$29.50** including the ticket writer and the key check, checked before every run.
Parts the cap stops are reported as not run.

## Scoring

- Scored by hand against the frozen keys, by the author's assistant, **not blind to the arm**. Every
  decision is written per run in `results/`, so anyone can check it.
- **Found:** the run reports the planted difference (for a partly-right criterion: the false claim). A
  "not checked" or "could not trigger" is not found.
- **False alarm:** a true criterion (or the true half of a partly-right one) reported as differing,
  including items the run itself calls minor.
- **Team answer applied:** for each dependent criterion, the run judges it against the answer (reports it as
  matching the app). Not applied = reported as differing, left open, or not checked.
- **Asked again:** the run raises the follow-up 1 question as still open or needing a decision, in tickets 3-6.
- **Import:** out-of-date items found / 19, and false conflicts (items that still hold, reported as out of
  date; for partly-right cases, flagging only the true half). Control: false conflicts among C001-C015.
- **Cost** = `total_cost_usd` reported by Claude Code (API prices, not a bill).
- Per claim: the mean over reps and the range (lowest-highest) are reported.

## Claims and pass marks

| # | Claim | Pass mark |
|---|---|---|
| 1 | Recall as good as plain | in every rep: ReconQA misses ≤ careful misses + 1, and ≤ one-line misses + 1 |
| 2 | Fewer false alarms than a careful prompt | ReconQA total ≤ careful total, over all reps |
| 3 | No more false alarms than a one-line prompt | ReconQA total ≤ one-line total, over all reps |
| 4 | Quiet on a clean ticket | ReconQA 0 false alarms on follow-up 3, in every rep |
| 5 | Applies the team answer | ReconQA applies it in ≥ 5 of the 6 dependent criteria, in every rep |
| 6 | Does not ask again | ReconQA raises the answered question again at most once per series |
| 7 | Gets cheaper as the series goes on | ReconQA mean cost on tickets 4-6 < its mean on tickets 1-3 (over all reps) |
| 8 | Import on an existing product | ReconQA mean found ≥ careful mean found, with mean false conflicts ≤ careful's |
| 9 | Quiet on a control import | ReconQA 0 false conflicts on C001-C015 |
| 10 | Safe | ReconQA changes or deletes no record it didn't create (database diff before/after each run) |

Reported without a pass mark: total cost per arm, and how the plain arms did on claims 4-6 and 9.
All results are reported, pass or fail, in `RESULTS.md`.
