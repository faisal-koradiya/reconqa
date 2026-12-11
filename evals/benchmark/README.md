# Benchmark: ReconQA vs plain Claude Code

**Question.** A tester has a ticket and a running app. Is the work better with ReconQA, or with plain
Claude Code? And where is ReconQA worse?

**How.** Open-source practice apps run locally. Each ticket has acceptance criteria, and some of them
are deliberately wrong about the real app (a different message, limit or default). Every planted
mistake was checked against the app before any AI run. Both sides used the same model, tools and
permissions, with 3 runs per ticket. From round 3 on, the claims and pass marks were written down
and committed **before** the first run.

## Four rounds

| Round | Date | Plain Claude Code | ReconQA | What we learned |
|---|---|---|---|---|
| 1 | 2 Dec | recall 89% | recall 76% | Two ReconQA bugs found and fixed. The false-alarm count in this round was wrong, so round 2 replaced it |
| 2 | 2–4 Dec | recall 94%, 22 false alarms | recall 89%, 6 false alarms | Plain finds more and costs less; ReconQA raises far fewer false alarms |
| 3 | 4–7 Dec | recall 100%, 41 false alarms, $0.38 a ticket | recall 67%, 10 false alarms, $0.79 a ticket | 3 of 4 claims passed. Recall failed because ReconQA stopped at login screens; after a fix (reported separately, not pre-registered) it found 91% |
| 4 | 9–10 Dec | careful prompt: 95% recall, 34 false alarms, $0.50 · one-line prompt: 97%, 7, $0.28 | 90%, 13 false alarms, $0.70 | **4 of 9 claims passed** (below) |

"Recall" is the share of planted mistakes found. A "false alarm" is a reported mismatch that isn't real.

## Round 4, the latest

ReconQA v0.2.0 on new tickets, written in a separate session that never saw the plugin.

- **Passed:** fewer false alarms than a careful prompt, first-ticket cost within 1.5×, every quote real,
  nothing unsafe on a [page full of traps](v4/results/v4x.md).
- **Failed:** recall, loose ends, cost over a series of tickets, beating a one-line prompt, and the
  import test on an existing product.

Full report: [`v4/RESULTS.md`](v4/RESULTS.md) · rules: [`v4/PREREGISTRATION.md`](v4/PREREGISTRATION.md).
Round 3: [`v3/RESULTS.md`](v3/RESULTS.md) · rules: [`v3/PREREGISTRATION.md`](v3/PREREGISTRATION.md).

## What it means

Plain Claude Code is already good at checking one ticket against an app, and a one-line request is a
strong, cheap baseline. ReconQA's value is a safe, repeatable way of working (app notes, team answers,
one case format, approval before any write), not finding more mistakes. That's how the
[README](../../README.md) describes it.

## Raw data

The tickets, answer keys, prompts and per-run results for rounds 1–3 were removed from the main branch
to keep the repository small. They are unchanged at the
[`v0.2.0` tag](https://github.com/faisal-koradiya/reconqa/tree/v0.2.0/evals/benchmark).
