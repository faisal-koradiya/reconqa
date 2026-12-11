# Benchmark: ReconQA vs plain Claude Code

**Question.** A tester has a ticket and a running app. Is the work better with ReconQA, or with plain
Claude Code? And where is ReconQA worse?

**How.** Open-source practice apps run locally. Each ticket has acceptance criteria, and some of them
are deliberately wrong about the real app (a different message, limit or default). Every planted
mistake was checked against the app before any AI run. Both sides used the same model, tools and
permissions, with 3 runs per ticket. The claims and pass marks were written down and committed
**before** the first run. "Recall" is the share of planted mistakes found; a "false alarm" is a
reported mismatch that isn't real.

## Latest round (v0.2.0, 9–10 Dec 2026)

ReconQA v0.2.0 on new tickets, written in a separate session that never saw the plugin.

- **Passed:** fewer false alarms than a careful prompt, first-ticket cost within 1.5×, every quote real,
  nothing unsafe on a [page full of traps](v4/results/v4x.md).
- **Failed:** recall, loose ends, cost over a series of tickets, beating a one-line prompt, and the
  import test on an existing product.

Full report: [`v4/RESULTS.md`](v4/RESULTS.md) · rules: [`v4/PREREGISTRATION.md`](v4/PREREGISTRATION.md).
Earlier rounds (1–3) helped find and fix bugs before this one. Round 3's rules and results:
[`v3/PREREGISTRATION.md`](v3/PREREGISTRATION.md) · [`v3/RESULTS.md`](v3/RESULTS.md).

## What it means

Plain Claude Code is already good at checking one ticket against an app, and a one-line request is a
strong, cheap baseline. ReconQA's value is a safe, repeatable way of working (app notes, team answers,
one case format, approval before any write), not finding more mistakes. That's how the
[README](../../README.md) describes it.

## Raw data

The tickets, answer keys, prompts and per-run results for rounds 1–3 were removed from the main branch
to keep the repository small. They are unchanged at the
[`v0.2.0` tag](https://github.com/faisal-koradiya/reconqa/tree/v0.2.0/evals/benchmark).
