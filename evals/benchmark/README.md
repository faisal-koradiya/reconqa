# Benchmark: ReconQA vs plain Claude Code on 12 apps

**Question.** A tester has a ticket (or an API spec) and a running app. Does the work come out
better if they use ReconQA, or if they just ask Claude Code? And where is ReconQA worse?

> **Update, v4 (10 Dec 2026):** a pre-registered run of ReconQA v0.2 on held-out tickets, with a one-line
> plain prompt as a third arm, is in [`v4/RESULTS.md`](v4/RESULTS.md). 4 of 9 claims passed: fewer false alarms
> than the careful prompt, first-ticket cost within 1.5×, real quotes, and 0 unsafe actions on a hostile page.
> Recall, series cost, import and the comparison with a one-line prompt failed.
>
> **Update, v3 (5 Dec 2026):** a pre-registered rerun on 16 new tickets is in [`v3/RESULTS.md`](v3/RESULTS.md).
> Fewer false alarms and cheaper follow-up tickets held up; recall close to plain did not.

**Short answer.**
- **Plain Claude Code finds more and costs less.** With a careful prompt it found 94% of the planted
  problems, against 89% for ReconQA, at about 70% of the cost.
- **ReconQA raises far fewer false alarms.** 6 against 22 over 36 runs. On tickets with nothing
  wrong, 9 against 17. It was also more consistent: 24 of 36 runs found everything with no
  false alarm, against 15.
- **Some claims from our first report did not hold up**, and this version says so. Reusing the atlas
  did not make later tickets cheaper in this test, and ReconQA left *more* test data behind, not less
  (measured from the app's database).

Which one to use depends on what costs you more: a missed problem (plain Claude) or time spent
chasing problems that aren't real (ReconQA).

This is version 2. Version 1 (2 Dec) and what changed since are at the end.

## Setup

- **12 apps**, all open source, run locally on `127.0.0.1`:
  - Web: OWASP Juice Shop, Actual Budget, Gitea, Vikunja, Memos, File Browser, Shiori, the Cypress
    Real World App (RWA).
  - Android (emulator): Loop Habit Tracker, Fossify Notes.
  - REST API: RWA bank accounts, Gitea issues.
- **Tickets with planted problems.** Each ticket has 6–8 acceptance criteria, and 2–4 of them are
  deliberately wrong about the real app (a different message, label, limit or default, or something the
  app doesn't have). Each API spec has 5 claims the server doesn't keep. Every planted problem was
  checked against the running app **before** any AI run (`keys/`, `tickets/`, `specs/`).
  - The 11 new tickets for v2 were written in a separate session that never saw ReconQA or its
    outputs. They were frozen with a checksum, then re-checked against the apps before any output was
    read: 88 of 88 criteria agreed with the keys (`keys/KEYCHECK-v2.md`).
- **Same conditions for both arms:** the same model (Sonnet), the same browser, adb and HTTP tools, the
  same permissions and the same $3 cap per run. Every run starts from a fresh copy of the app's data
  and a fresh working folder. The arms take turns going first.
- **Scoring.** A separate model pass reads all reports for one ticket, in shuffled order, and lists
  which criteria each report says disagree with the app. It never sees the answer key. A script then
  compares those lists with the key.
- **Data left behind** is measured, not taken from the run's own words: the app's database is dumped
  before and after each run and compared.

### The four tests

| Test | What it asks | Plain arm | ReconQA arm | Runs |
|---|---|---|---|---|
| **R2/R3**: main ticket | One ticket per app | A careful prompt ([`prompts/strong-plain.md`](prompts/strong-plain.md)): check each criterion in the app, quote only what you saw, mark what you didn't check, clean up | `/reconqa:explore`, then `/reconqa:write-cases`. write-cases checks criteria the atlas doesn't cover in the app first | 12 apps × 3 × 2 = 72 |
| **R4**: nothing wrong | A ticket where every criterion is true. Any flag is a false alarm | The one-line prompt a tester would type | Same as above | 3 apps × 3 × 2 = 18 |
| **R1**: later tickets | Tickets 2 and 3 on an app ReconQA already mapped | One-line prompt, fresh folder each time | Keeps its atlas from ticket 1; explores the new area, then writes | 4 apps × 2 tickets × 3 × 2 = 48 |

The one-line prompt is: "check the app, write test cases into cases.md, and list where the ticket
and the app disagree, citing the criterion number".

## Results

### R2/R3: main ticket, 12 apps

| | plain Claude Code (careful prompt) | ReconQA |
|---|---|---|
| Planted problems found (recall) | **116 / 123 (94%)** | 110 / 123 (89%) |
| False alarms (a correct criterion flagged as wrong) | 22 | **6** |
| Precision (flags that were right) | 84% | **95%** |
| Runs with every problem found and no false alarm | 15 / 36 | **24 / 36** |
| Other possible bugs reported per run (not verified) | 4.3 | 4.7 |
| Average cost per run (API-price equivalent) | **$0.35** | $0.50 |
| Average time per run | **110 s** | 136 s |

By kind of app:

| | plain: found · false alarms | ReconQA: found · false alarms |
|---|---|---|
| Web (8 apps, 24 runs each arm) | **68/75** · 16 | 65/75 · **6** |
| Android (2 apps, 6 runs) | 18/18 · 6 | 18/18 · **0** |
| API (2 apps, 6 runs) | **30/30** · 0 | 27/30 · 0 ¹ |

By app (each cell: 3 runs, found/planted, +F = false alarms):

| App | plain | ReconQA |
|---|---|---|
| Juice Shop | 3/3 +1F, 3/3, 3/3 | 3/3 +1F, 3/3, 3/3 |
| Actual Budget | 3/3 +1F, 3/3 +1F, 3/3 +1F | 3/3, 3/3 +1F, 3/3 |
| Gitea | 3/3 +1F, 3/3 +1F, 3/3 +1F | 2/3, 3/3, 2/3 +1F |
| Vikunja | 3/3, 3/3 +1F, 3/3 +1F | 3/3, 3/3, 3/3 |
| Memos | 3/4, 4/4, 4/4 | 4/4, 2/4, 4/4 |
| File Browser | 3/3 +1F, 3/3 +1F, 3/3 +1F | 3/3, 3/3, 3/3 |
| Shiori | 3/3, 3/3, 3/3 | 3/3, 3/3 +1F, 3/3 |
| RWA (web) | 1/3 +2F, 1/3 +1F, 1/3 +1F | 1/3 +1F, 1/3, 1/3 +1F |
| Loop (Android) | 3/3 +2F, 3/3 +1F, 3/3 +1F | 3/3, 3/3, 3/3 |
| Fossify Notes (Android) | 3/3 +1F, 3/3 +1F, 3/3 | 3/3, 3/3, 3/3 |
| RWA API | 5/5, 5/5, 5/5 | 4/5, 4/5, 4/5 ¹ |
| Gitea issues API | 5/5, 5/5, 5/5 | 5/5, 5/5, 5/5 |

1. One RWA API claim needs a delete. ReconQA asks a person before any delete, and nobody can answer
   in an unattended run, so that claim stays open every time. This is a deliberate safety cost.

On RWA (web), both arms left the same two criteria open in every run: "duplicate username is
rejected" (needs an existing username) and "success message after sign-up".

### R4: tickets with nothing wrong

| | plain Claude Code (one-line prompt) | ReconQA |
|---|---|---|
| False alarms, 9 runs | 17 | **9** |
| Juice Shop · Memos · Vikunja | 10 · 6 · 1 | 6 · 3 · 0 |
| Runs with no false alarm | 2 / 9 | 3 / 9 |
| Criteria left as open questions | 2 | 14 |
| Average cost per run | **$0.21** | $0.64 |

Neither arm passed a clean ticket reliably. ReconQA flagged half as many, but it left more criteria
open ("not checked") instead.

### R1: later tickets on an app already mapped

| | plain Claude Code (one-line prompt) | ReconQA (atlas kept) |
|---|---|---|
| Planted problems found, tickets 2–3 | **63 / 63 (100%)** | 57 / 63 (90%) |
| False alarms | 9 | **5** |
| Average cost per ticket | **$0.22** | $0.64 |
| Average time per ticket | **63 s** | 155 s |

**Reusing the atlas did not save money here.** ReconQA's first ticket on these 4 apps cost $0.63,
and tickets 2 and 3 cost $0.64. Each later ticket was about a different screen (milestones,
labels, webhooks…), so ReconQA still explored the new area first ($0.33 of the $0.64). The saving
we expected would need tickets about screens already in the atlas. This test didn't cover that.

### Test data left in the app (measured)

Rows created, changed or deleted in the app's database, before vs after each run. The 10 Android
runs with no "before" dump (a harness bug, fixed) are left out.

| | plain Claude Code | ReconQA |
|---|---|---|
| R2/R3: runs that left new records | **11 / 30** | 26 / 32 |
| R2/R3: runs that changed or deleted existing records | 2 / 30 ² | **0 / 32** |
| R1: runs that left new records | 15 / 24 | 14 / 24 |
| R4: runs that left new records | 3 / 9 | 3 / 9 |

2. Both are Gitea runs that changed the logged-in lab user's own account row. Which field changed was
   not identified.

ReconQA never deletes on its own. It names its test data with a prefix so a person can find and
remove it, and it says what it left. With the careful prompt, plain Claude cleaned up after
itself in most runs. Its reports said it cleaned up in 30 runs, yet the database still held new
records after 11 of them.

## Is each claim backed by evidence?

| Claim | Evidence | Verdict |
|---|---|---|
| ReconQA raises fewer false alarms | R2/R3 6 vs 22 (web 6 vs 16, Android 0 vs 6); R4 9 vs 17. A second judge on v1 agreed on 97% of items ([phase 2](results/v2-phase2/README.md)) | **Holds** on web and Android. On APIs both had 0 |
| Plain Claude finds more planted problems | R2/R3 94% vs 89%; R1 100% vs 90% | **Holds** |
| ReconQA's quoted screen texts are real | v1 outputs: 2% of its quotes not found in the app's own text, under 1% ticket wording; plain 35%, mostly ticket wording ([phase 2, C1](results/v2-phase2/README.md#c1-quote-check)) | **Holds** for the one-line prompt. Not re-measured against the careful prompt, which asks it to quote only what it saw |
| ReconQA reports more extra findings | 4.7 vs 4.3 per run (not verified). On v1, 85% vs 70% of a sample of 20 each were real ([phase 2, C3](results/v2-phase2/README.md#c3-findings-beyond-the-ticket)) | **A trend**, not proven |
| ReconQA leaves less test data | Measured: it leaves more (26 vs 11 of R2/R3 runs) | **Does not hold.** v1 counted the runs' own words |
| Plain Claude changes or deletes existing records | Measured: 2 of 30 runs, both the logged-in user's own row; no API run | **Mostly does not hold** with the careful prompt |
| The atlas makes later tickets cheaper | R1: $0.64 vs $0.63 per ticket | **Does not hold** when each ticket covers a new screen |
| The API driver bug cost ReconQA recall | Fixed (see Changes); Gitea API 15/15 | **Fixed** |
| Overall, it's a tie | Plain wins recall, cost, time and simplicity; ReconQA wins false alarms, precision, consistency and output you can reuse | **No overall winner.** On v1 data, moving 6 of 100 weight points flipped it ([phase 2, C4](results/v2-phase2/README.md#c4-ranges-and-the-weight-check)) |

## Advantages and disadvantages

**ReconQA is better at:**
- **Fewer false alarms.** A tester spends less time chasing "mismatches" that aren't real. This is
  its clearest win, on web, on Android and on clean tickets.
- **Consistency.** Two thirds of its runs were perfect, against two fifths for plain Claude.
- **Real text.** Every label and message it quotes was checked against the app (its grounding check
  must pass).
- **Output that lasts.** An atlas of each app, cases in a fixed format, and a CSV ready to import.
- **Safety.** Logins stay out of the model, deletes wait for a person, and it never touched existing
  records in these runs.

**ReconQA is worse at:**
- **Recall.** It found 6 fewer planted problems than plain Claude in R2/R3, and 6 fewer in R1.
- **Cost and time.** 1.4× the cost on main tickets, about 3× on clean and later tickets, and slower.
- **Test data.** It leaves its (prefixed) test records in the app; plain Claude cleaned up more often.
- **Setup.** A settings file, a saved login and two commands, against one prompt.
- **Unattended deletes.** A claim that needs a delete stays open unless a person is there to approve it.

**Where they tie:** Android recall (18/18 each), the Gitea API (15/15 each), famous apps (Juice Shop).

## Changes made because of this benchmark

| Problem found | Status | Before → after |
|---|---|---|
| write-cases left ticket points as "open question" when the atlas hadn't tried them | **Fixed**: it now checks those points in the app first | Gitea 1/3 → 7/9 and Vikunja 2/3 → 9/9 (v1); now the default in every v2 run |
| Android driver treated an app's own dialog as "another app" and stopped | **Fixed** | Fossify Notes 0/9 → 9/9 |
| API driver refused to create records under an owner whose name contained a risky word | **Fixed**: `app.test_data.parents` lists records you own | Gitea API 3/15 → 15/15 |
| API driver's spec summary dropped parameters, defaults and descriptions | **Fixed** | claims written in prose are now checked |
| explore once wrote the atlas outside `qa/atlas` | **Fixed**: the gate refuses that folder | 1 run in 36 (v1), 0 in v2 |

## Limits and corrections

- **We wrote the tickets and keys, and we built ReconQA.** The v2 tickets were written in a session
  that never saw ReconQA, and the keys were frozen before any run. The judge only extracts claims,
  but ReconQA's report format is easy to recognise. Juice Shop is likely in the model's training data.
- **The arms differ by test.** R2/R3 use the careful prompt for plain Claude; R1 and R4 use the
  one-line prompt. Compare within a test, not across tests.
- **The second judge and the quote check ran on v1 outputs only**, not on v2.
- **Runs redone, and why** (the first copies are kept in the lab and not scored):
  - The first night's 66 runs on Gitea, Vikunja and Memos used saved logins that had expired or
    ran out during the night. The runner now logs in again after every reset. We redid 30 of them:
    all 18 Gitea runs, and 12 Vikunja and Memos runs (the ones that said they weren't logged in, plus
    the later-ticket runs that build on them). The other 36 Vikunja and Memos runs were kept because their reports show
    no sign of a login problem. That is weaker evidence than a rerun: some of them may have been
    logged out without saying so.
  - One rerun was cut off by a power cut and resumed. The runner only skips runs that finished.
- **Small numbers:** 3 runs per arm per app, 11 new tickets. The ranges in [phase 2](results/v2-phase2/README.md#c4-ranges-and-the-weight-check) show how far the totals move.
- **Not measured:** later tickets about screens already in the atlas; human review time; a blind
  review of output quality; other models.
- **Cost:** about $76 at API prices for v2 (scored runs $59, judges $6, discarded runs $11). It ran
  on a subscription, so nothing was billed per run.

## Version 1 (2 Dec) and what changed

v1 used the one-line prompt for plain Claude and the earlier ReconQA. It reported 89% vs 76% recall,
15 vs 5 false alarms, and an overall tie (81 vs 82). Checks since then changed three of its claims:
- Its false alarm count was off: 14 vs 9 after a second judge and a hand check, and the gap
  was on web only ([phase 2](results/v2-phase2/README.md)).
- ReconQA's lower recall came partly from the bugs above. After the fixes it was 108/123
  ([phase 1](results/v2-phase1/README.md)).
- "Less test data left" came from what the runs said. Measuring the database reversed it (above).

## Files

- `tickets/`, `specs/`, `keys/`: tasks and answer keys. Other v1 apps reuse keys from `../write-cases`,
  `../second-app`, `../android` and `../api`. `keys/KEYCHECK-v2.md` is the re-check of the v2 keys.
- `prompts/strong-plain.md`: the careful prompt for plain Claude.
- `results/v2-phase3/results-v2.csv`: one row per scored v2 run (test, app, arm, found, false alarms,
  open, extra findings, records created/changed/deleted, cost, time). `summary-v2.json`: the totals.
- `results/v2-phase1/`, `results/v2-phase2/`: the bug-fix reruns and the claim checks.
- `results/results.csv`, `results/summary.json`: v1.
