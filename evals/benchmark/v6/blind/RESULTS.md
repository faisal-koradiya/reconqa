# Blind re-scoring of benchmark v6: results

Done on 17 Dec 2026 by the rules in [PROTOCOL.md](PROTOCOL.md), committed before any scoring. A second AI scorer
read the 36 series reports without knowing which setup wrote which. Numbers: `node compare.mjs` in this folder,
from [blind-scores.json](blind-scores.json) and [hand-scores.json](hand-scores.json).

| | Decisions | Same in both | Agreement | Cohen's kappa |
|---|---|---|---|---|
| Planted mistake found or missed | 78 | 78 | 100% | 1.00 |
| False alarm on a true criterion | 210 | 208 | 99% | 0.83 |
| Settled question asked again | 18 | 18 | 100% | 1.00 |

| Published → blind | ReconQA | Plain, careful | Plain, one line |
|---|---|---|---|
| Planted mistakes found, of 26 | 26 → 26 | 25 → 25 | 18 → 18 |
| False alarms | 1 → 0 | 6 → 5 | 0 → 0 |
| Asked again | 6 → 6 | 2 → 2 | 2 → 2 |

## The two disagreements

Both times the report lists a criterion in its table of differences and also says it holds. The published score counts
that as a false alarm; the blind scorer did not.

1. **ReconQA, rep 2, ticket 1, AC5:** "likely defect (low)" for a stray "()" before the app's message.
2. **Careful prompt, rep 2, ticket 6, AC1:** listed as a difference, "matches in substance".

## Pass marks

Claims 1, 2 and 4 pass in both scorings. Claim 3 (no more false alarms than the one-line prompt) failed in the published
scoring, 1 against 0, and would pass in the blind one, 0 against 0. The published result stays: failed.

## Limits

The second scorer is the same model family as the first, and report styles differ, so it could have guessed which
reports belong together. It checked the scoring, not the answer keys. "Team answer applied" was left out of the
comparison, because its published count follows a looser reading than the one used since v7.
