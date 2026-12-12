# Eval harness

How ReconQA is measured, in one command:

```
npm run eval
```

It re-scores every recorded run against its answer key, prints one line per suite, and exits with
an error if a gate fails or a metric got worse than the accepted baseline. It makes no model calls
and costs nothing, so it runs in CI on every push. The latest results: [SCORECARD.md](SCORECARD.md).

```mermaid
flowchart LR
  T[evals/tasks/*.json] -->|live.mjs: claude -p, budget cap, retries| R[recorded runs + meta.json]
  R --> S[scorers: scripts + item scorer]
  K[answer keys, written before the runs] --> S
  J[judge.mjs: LLM-as-judge, cached] -.->|only where a script can't decide| S
  S --> H[run.mjs: summary over runs, pass@k, cost]
  H --> G{gates + baseline}
  G -->|CI| C[exit code + job summary]
  H --> W[SCORECARD.md + results.json]
  P[pre-registered claims] --> H
```

## Pieces

| Piece | File | What it does |
|---|---|---|
| Suites | `evals/suites/*.json` | One file per suite: what it measures, which recorded outputs and key it reads, the scorer, metric directions, gates and claims. Validated on load |
| Scorers | `evals/harness/scorers.mjs` | Adapters over `scripts/score-*.mjs`, all returning per-run metrics in one shape |
| Item scorer | `evals/harness/import-items.mjs` | Scores import reports item by item from their Source cells. It reproduces all 6 hand scores in `benchmark/v4/TUNED-IMPORT.md` exactly (checked by a test), so it replaces hand scoring there |
| Statistics | `evals/harness/stats.mjs` | Mean and spread over repeat runs, pass@k (unbiased estimator) and pass^k per item, Cohen's kappa |
| Runner | `evals/harness/run.mjs` | Scores a suite, checks gates (blocking), claims (reported) and the baseline (regression) |
| Report | `evals/harness/report.mjs` | `SCORECARD.md`, `results.json` and the CI job summary |
| Live runs | `evals/harness/live.mjs` | Makes new recorded runs: fresh copy of a template per run, `claude -p` with the plugin, a budget cap per run, waits and retries on a usage limit, skips finished runs, saves cost and turns |
| Judge | `evals/harness/judge.mjs` | LLM-as-judge for things a script can't decide: fixed rubric, JSON answer with required keys, the input fenced as data, answers cached by hash, agreement between two judges as Cohen's kappa |

## Gates, claims and the baseline

- **Gates** are floors that must hold on every push (for example: import recall at least 80%, no
  conflict reported for an area that wasn't explored, no wrongly confirmed reconcile item). A
  failed gate fails CI.
- **Claims** are the pass marks written down before the runs (the pre-registration files linked
  from each suite). They are reported, pass or fail, and never block CI, so a known fail stays
  visible. Example: the v4 import claim fails in both tuned rounds, and the scorecard says so.
- **Baseline** (`evals/baseline.json`): the accepted mean of every metric. If new recorded runs
  score worse, the suite fails as a regression. Accept new numbers on purpose with
  `npm run eval -- --update-baseline`.

## Statistics used
- Every suite with repeat runs reports the mean, min, max and standard deviation per metric.
- **pass@k** per item: the chance that at least one of k runs gets the item right, from n runs
  with c right: 1 − C(n−c, k) / C(n, k). **pass^k**: the chance that all k do: C(c, k) / C(n, k).
  pass^k is the honest number for a tool a tester runs once.
- **Cohen's kappa** for agreement between two judges, or a judge and a person.

## Add a suite
1. Record the runs (by hand, or `node evals/harness/live.mjs --task evals/tasks/<task>.json --reps 3`)
   and commit the outputs the scorer reads, with the cost file `meta.json`.
2. Write the answer key before looking at the outputs, and the claims in a pre-registration file.
3. Add `evals/suites/<id>.json`; add a scorer to `scorers.mjs` if none fits.
4. `npm run eval -- --suite <id>`, then `npm run eval -- --update-baseline --write`.

## Limits
- Replay only proves the scoring is stable; new numbers need new live runs, which cost money
  (about $0.50–2.30 per run here).
- Most suites have 1–3 runs per item; the spread shown is from those few runs.
- The keys and planted items were written by the same person who built the tool, in a separate
  session. The v4 keys were also re-checked by a second fresh session.
