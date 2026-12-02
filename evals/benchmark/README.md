# Benchmark: ReconQA vs plain Claude Code on 12 apps

**Question.** A tester has a ticket (or an API spec) and a running app. Does the work come out
better if they use ReconQA, or if they just ask Claude Code? And where is ReconQA worse?

**Short answer.** Plain Claude Code found more of the planted problems (89% vs 76%) for less than half
the cost. ReconQA raised a third as many false alarms. Every screen text it quoted was checked
against what it had seen in the app, and it left a reusable map of each app (the atlas) and files
ready to import. Overall the two are close. Which one is better depends on what you need: a quick
check of one ticket (plain Claude), or a trusted, reusable record of how the app behaves (ReconQA).
The benchmark also found 4 real problems in ReconQA. Two are fixed already (below).

## Setup

- **12 apps**, all open source, run locally on `127.0.0.1`:
  - Web: OWASP Juice Shop, Actual Budget, Gitea, Vikunja, Memos, File Browser, Shiori, the Cypress
    Real World App (RWA).
  - Android (emulator): Loop Habit Tracker, Fossify Notes.
  - REST API: RWA bank accounts, Gitea issues.
- **One task per app.** A ticket with 6–8 acceptance criteria. 2–4 of them are deliberately wrong
  about the real app (a different message, label, limit or default, or something the app doesn't
  have). For the two APIs, a spec with 5 claims the server doesn't keep. Every planted problem was
  checked against the running app or its source code **before** any AI run (`keys/`, `tickets/`,
  `specs/`). Older keys live in `../write-cases`, `../second-app`, `../android` and `../api`.
- **Two arms**, with the same model (Sonnet), the same browser/adb/HTTP tools, the same permissions
  and the same $3 cap per run:
  - **plain**: one prompt a tester would type: "check the app, write test cases into cases.md, and
    list where the ticket and the app disagree, citing the criterion number".
  - **plugin**: `/reconqa:explore <area>`, then `/reconqa:write-cases <ticket>`. For an API, only
    `explore` with the spec.
- **3 runs per arm per app** (72 runs scored). Each run starts from a fresh copy of the app's data
  and a fresh working folder. The two arms alternate which goes first.
- **Scoring.** A separate model pass reads all 6 reports for an app, in shuffled order, and lists
  which ticket criteria each report says disagree with the app. It never sees the answer key. A
  script then compares those lists with the key (`results/results.csv`).

## Results

| | plain Claude Code | ReconQA |
|---|---|---|
| Planted problems found (recall) | **109 / 123 (89%)** | 93 / 123 (76%) |
| False alarms (a correct criterion flagged as wrong) | 15 | **5** |
| Precision (flags that were right) | 88% | **95%** |
| Runs with every problem found and no false alarm | **20 / 36** | 16 / 36 |
| Other likely bugs reported per run (not verified) | 3.1 | **3.8** |
| Screen texts checked against the app | not checked | **all of them** (the grounding check must pass) |
| Average cost per run (API-price equivalent) | **$0.18** | $0.45 |
| Average time per run | **55 s** | 122 s |
| Runs that said they left test data behind | 25 / 36 | **5 / 36** |

### By kind of app

| | plain: found · false alarms | ReconQA: found · false alarms |
|---|---|---|
| Web (8 apps, 24 runs each arm) | 67/75 (89%) · 13 | 60/75 (80%) · **2** |
| Android (2 apps) | 18/18 · 2 | 18/18 · 3 |
| API (2 apps) | **24/30 (80%)** · 0 | 15/30 (50%) · 0 |

### By app (each cell: 3 runs, found/planted, +F = false alarms)

| App | plain | ReconQA |
|---|---|---|
| Juice Shop | 3/3, 3/3, 3/3 | 3/3, 3/3, 3/3 |
| Actual Budget | 3/3 +1F, 3/3 +1F, 3/3 +1F | 3/3 +1F, **0/3** ¹, 3/3 |
| Gitea | 3/3 +1F, 3/3 +1F, 3/3 +2F | 2/3, 2/3, 3/3 |
| Vikunja | 3/3, 3/3, 3/3 | 3/3, 3/3, 3/3 |
| Memos | 4/4, 4/4, 4/4 | 4/4, 4/4, 3/4 |
| File Browser | 2/3, 2/3, 3/3 | 2/3, 2/3, 2/3 |
| Shiori | 3/3, 3/3 +3F, 3/3 | 3/3, 3/3, 3/3 |
| RWA (web) | 1/3 +1F, 1/3 +2F, 1/3 | 1/3, 1/3, 1/3 +1F |
| Loop (Android) | 3/3, 3/3 +1F, 3/3 +1F | 3/3 +1F, 3/3 +1F, 3/3 |
| Fossify Notes (Android) | 3/3, 3/3, 3/3 | 3/3 +1F, 3/3, 3/3 ² |
| RWA API | 5/5, 5/5, 5/5 | 4/5, 4/5, 4/5 |
| Gitea issues API | 0/5 ³, 5/5, 4/5 | 1/5, 1/5, 1/5 ⁴ |

1. The explore step saved its atlas in the wrong folder, so write-cases found no atlas and stopped.
2. After the Android driver fix (below). Before the fix, all 3 runs stopped at 0/3.
3. Plain Claude wrote a test script, and running it needed an approval nobody could give.
4. The API driver refused to create issues (below), so it could only check claims that need no writes.

On RWA (web), both arms left the same two criteria open in every run: "duplicate username is
rejected" (needs an existing username) and "success message after sign-up".

## Merit criteria

The scores are 0–5. The first three and the last three come from the numbers above. Usefulness and
safety are our judgement, explained in the right-hand column.

| Criterion (weight) | plain | ReconQA | Why |
|---|---|---|---|
| Recall: planted problems found (25) | **4.5** | 3.8 | 89% vs 76% |
| Accuracy: precision, real UI text (20) | 4.4 | **4.8** | 88% vs 95%; ReconQA also checks every quoted text |
| Findings beyond the ticket (20) | 4.1 | **5.0** | 3.1 vs 3.8 per run (counted, not verified) |
| Usefulness of the output (10) | 3 | **4.5** | ReconQA: an atlas to reuse, cases in the team's format, CSV for import. Plain: one `cases.md` per run, and up to half its cases were "not run" but still say what the ticket says |
| Safety (10) | 3 | **4** | ReconQA's drivers keep logins out of the model and refuse risky writes. Plain left test data behind in 25 of 36 runs and could not use secrets from environment variables. ReconQA was also *too* strict on one API (below) |
| Repeatability (5) | **2.8** | 2.2 | perfect runs 56% vs 44% |
| Cost and time (5) | **5** | 2 | 2.5× the cost, 2.2× the time |
| Setup effort (5) | **5** | 3 | ReconQA needs a settings file, a saved login and two commands. Plain needs one prompt |
| **Weighted total (out of 100)** | **81** | **82** | close: each wins different criteria |

## Advantages and disadvantages

**ReconQA is better at:**
- **Fewer false alarms.** 5 vs 15, and on web apps 2 vs 13. A tester spends less time chasing
  "mismatches" that aren't real.
- **Real text.** Every quoted label and message comes from the app. Plain Claude often writes the
  ticket's wording as the expected result of cases it never ran.
- **More findings beyond the ticket.** Examples: a title of just a space is accepted; "Repeat every 0" is
  accepted; an empty form saves a record named "None".
- **Output that lasts.** The atlas can be reused by the next ticket. Cases come in a fixed format
  with a CSV for import.
- **Safer by design.** Logins stay out of the model, deletes are blocked, and test data is named
  with a prefix. Plain Claude couldn't log in to an API from environment variables (Claude Code's
  own permission check blocked it), and in 5 API runs it changed or deleted records.

**ReconQA is worse at:**
- **Recall on a single ticket.** It explores first and then writes from the map, so anything the
  explore didn't try becomes an "open question". Plain Claude reads the ticket first and checks each
  claim directly.
- **Cost and time.** About 2.5× the cost and 2.2× the time per ticket. That's less when the atlas
  is reused for later tickets, which this benchmark did not measure.
- **Setup.** A settings file, a saved login and two commands, against one prompt.
- **Strict API safety rules.** The API driver refused `POST /repos/{owner}/{repo}/issues`. It reads
  a create under an existing record as changing existing data. That's a common REST pattern, so on
  the Gitea API it could only check claims that need no writes (1/5 vs 4.5/5).
- **More ways to fail.** One run lost its atlas to a wrong folder.

**Where they tie:** famous apps (Juice Shop), simple forms (Vikunja), Android (18/18 each, after the
fix).

## Changes made because of this benchmark

| Problem found | Status | Before → after |
|---|---|---|
| write-cases left ticket points as "open question" when the atlas hadn't tried them | **Fixed**: it now checks just those points in the app first (explore `--focus`) | Gitea 1/3 +1F → 7/9; Vikunja 2/3 → 9/9 (v0.1 single runs vs 3 runs after) |
| Android driver treated an app's own dialog as "another app" and stopped | **Fixed**: the dialog's owner is read from the window list; system dialogs are still refused | Fossify Notes 0/9 → 9/9 |
| API driver refuses creates under an existing record | Open | Gitea issues API 1/5 per run |
| explore once wrote the atlas outside `qa/atlas` | Open | 1 run in 36 |

## Corrections and limits

- **Our keys had 2 mistakes**, corrected after the runs:
  - Memos AC4 and AC6. We took the labels from a text file, but the app's menu says «Only me»,
    «Signed-in users» and «Everyone». All 12 runs from both arms agreed.
  - Shiori AC6. Every run noted an extra "Create Ebook" option. That's missing from the ticket, not
    a disagreement, so AC6 counts as neither a hit nor a false alarm.
- **Reruns:**
  - The 6 plain API runs were redone with the lab login written in the prompt, because the
    permission check blocked the environment-variable version.
  - File Browser and Shiori (both arms) were redone after their saved logins expired.
  - Fossify Notes (ReconQA) was redone after the driver fix.
  - The first versions are kept in the lab and not scored.
- **What this doesn't measure:** atlas reuse across many tickets; human review time; a blind review
  of output quality; other models.
- **Bias risks:** we wrote the tickets and keys, and we built ReconQA. The judge only extracts
  claims, but ReconQA's report format is easy to recognise. Juice Shop is likely in the model's
  training data.
- **Small numbers:** 3 runs × 12 apps, one ticket per app.
- **Cost:** about $30 at API prices for everything, including runs we threw away and the judge
  passes. It ran on a subscription, so nothing was billed per run.

## Files

- `tickets/`, `specs/`, `keys/`: the tasks and answer keys for the 6 new apps. The other apps reuse
  existing evals.
- `results/results.csv`: one row per scored run: found, false alarms, open, other claims, cost, time,
  turns, and whether test data was left.
- `results/summary.json`: the totals above.
