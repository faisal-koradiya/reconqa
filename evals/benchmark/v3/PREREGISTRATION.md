# Benchmark v3: pre-registration

Written and committed before the first v3 run. The thresholds below decide pass or fail, and every
result is published, pass or fail.

## Why v3
v2 (see `../README.md`) found three things to fix in ReconQA: it left criteria open that it never tried,
it left more test data behind than plain Claude Code, and reusing the atlas saved nothing. The fixes
are in the commits from 81413d6 to 2e7113f. They were built by studying v2's misses, so they are
measured on **new tickets that nobody looked at while fixing**.

## Tickets (held out)
- 16 new tickets with answer keys, in `tickets-v3.tar.gz` (29 of the 32 files are also in `tickets/` and `keys/` as plain text; 3 have a line the repo's
  commit filter blocks, so they are only in the archive). Check them with
  `tar -xzf tickets-v3.tar.gz && sha256sum -c FROZEN-2026-12-04.sha256`.
- Written on 4 Dec 2026 in a separate Claude Code session in a lab folder that never saw ReconQA, its
  outputs, or the v2 tickets. Every key row was checked in the running app. The ticket brief is
  `TICKET-BRIEF.md`.
- 8 main tickets, one per web app, on features not used before. 8 follow-up tickets (2 each for Gitea,
  Vikunja, Memos and Actual Budget) about the **same screens** as that app's main ticket.
  Every ticket has 7-8 criteria; 2-4 of them deliberately differ from the app. See `SUMMARY.md`.
- **Key re-check:** before the runs, a separate session (not the one that wrote the keys) re-checks every
  key row in the apps, reset to the benchmark's start data (`KEYCHECK-v3.md`, committed before the runs).
  A row it disputes is checked by hand. If the key is wrong, that criterion is left out of scoring for
  **both** tools and listed. Keys are never edited.

## Tests

| Test | What | Tools | Runs |
|---|---|---|---|
| V3-H, held-out recall | the 8 new main tickets | plain (careful prompt) vs ReconQA (explore + write-cases), ×3 | 48 |
| V3-R, reuse | the 8 follow-ups. Plain starts fresh. ReconQA keeps the folder (atlas) of its own V3-H run of the same app and rep, and runs **write-cases only**. Follow-up 2 runs after follow-up 1, in the same folder | both ×3 | 48 |
| V3-C, clean tickets | v2's 3 tickets where every criterion is true (pure false-alarm test), now with the careful plain prompt | both ×3 | 18 |
| V3-T, tuned tickets | v2's 8 web main tickets, ReconQA only. Labelled **"tickets we tuned on"**, never used for a claim | ReconQA ×3 | 24 |
| E1, E2 | v2 completeness: 23 Vikunja/Memos runs with no proof of a logged-in session, and 10 Android runs with no database diff. Rerun with the **v2** plugin (e26d84b) and v2 prompts. They replace the old runs in the v2 report, and the change is shown | as in v2 | 33 |

Why V3-R runs write-cases only: that is ReconQA's documented use for a ticket about screens already
in the atlas (since d44f2b4, write-cases reuses mapped screens and checks only what's missing in the
app). Running explore again would measure a use nobody is told to follow.

## Same conditions for both tools
- Same batch on the same night, the arm order alternating per rep. Claude Code 2.1.336, model `sonnet`,
  $3 cap per call, 25-minute timeout, the same browser tool and allowed origins. Each app is reset to the
  same starting data before every run, with a fresh login.
- Plain uses the careful prompt `prompts/strong-plain.md` (sha256 `64e35811…c994`) in every test. That
  prompt also asks plain to delete the test data it created.
- ReconQA is this commit's `plugins/reconqa`, exported once and not changed during the runs.
- One setup change from v2, for **both** tools: the RWA browser may also reach the app's own API port
  (`localhost:3101`). In v2 it was blocked for both, so sign-up failed. ReconQA now names this setup
  problem, and a user adds the origin (`app.extra_origins`). The plain arm gets the same browser setting.
- New for v3: the list of records ReconQA created (`.reconqa/created.json`) starts empty in every run.

## Scoring (same as v2)
- Recall: planted mismatches found / planted mismatches. A finding must name the criterion and say how the app
  differs. Judged by Sonnet as in v2. Opus judges the same outputs as a second judge; every disagreement
  is checked by hand.
- False alarms: true criteria reported as differing.
- Test data left: the database diff of each app before and after a run (records created, changed,
  deleted). A run "leaves data" when it ends with at least one new or changed record.
- Cost: `total_cost_usd` from each call (API price).
- Per-criterion results. No weighted total (v2 phase 2 showed that a few weight points flip the winner).

## Pass/fail thresholds

| Claim | Passes when |
|---|---|
| ReconQA leaves less test data | V3-H + V3-R: number of runs that leave data, ReconQA < plain |
| Reusing the atlas makes later tickets cheaper | V3-R: ReconQA's mean cost per follow-up ≤ 60% of its mean V3-H cost (explore + write-cases) on the same 4 apps, **and** its follow-up recall is not lower than its V3-H recall on those apps |
| ReconQA's recall is close to plain's | V3-H: ReconQA recall ≥ plain recall − 2 points |
| ReconQA raises fewer false alarms | V3-H + V3-C: ReconQA false alarms ≤ half of plain's |
| Cost | reported as is; no threshold |

A failed claim is reported as failed, with its numbers.

## After the results
If the results show something to fix, the fix may be made and run again, but only under a separate
label ("v3, tuned after results"). It never replaces the numbers above.
