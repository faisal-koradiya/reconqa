# Verify eval: can ReconQA sort a plain-Claude list into real problems and false alarms?

Pre-registered on 12 Dec 2026, before any eval run. Results are added below this section and never
change it.

## Why
In benchmark v4 a one-line plain Claude prompt found more of the planted mismatches than ReconQA,
but also reported more that weren't real. `/reconqa:verify` is meant for that list: check each item
in the app and keep only the real ones. This eval measures how well it does that.

## Lists and key
- **Lists** (`lists/`): the mismatch section, copied unchanged, of 7 plain-Claude runs from v4 that
  had at least one false alarm: one run per ticket, the first such run in the v4 results (4 main
  tickets and the 3 clean tickets, where every criterion is true). Apps: Actual, File Browser,
  Memos, Shiori, Vikunja.
- **Key** (`key.json`), per item: `real` (it reports a criterion that is planted as a mismatch in
  the v4 key), `false` (it reports a criterion the v4 judges counted as a false alarm), or `-`
  (an item that only says something matches, adds things the ticket doesn't mention, or describes
  the tester's setup; not scored). The labels follow the v4 scores in
  `../benchmark/v4/results/results-v4.csv` and the v4 keys; they are not edited after the runs.
- 9 real items, 14 false items, 18 not scored.
- The verify skill is tuned only on a separate hand-made Juice Shop list. While writing it we had
  already seen these lists, and a first draft used two of their items as examples; both were
  replaced with Juice Shop examples before the commit, and no wording in the skill comes from them.

## Run
`/reconqa:verify lists/<list>.md --ticket tickets/<ticket>.md`, in a fresh copy of the v4 app
template with only that ticket, the app reset to the v4 start data and a fresh login. Same model
(Sonnet), $3 cap and 25-minute timeout per run as v4. 2 runs per list (14 runs).
No approver is needed: verify writes only the report and the atlas.

## Scoring
`node scripts/score-verify.mjs evals/verify/key.json <reports>`:
- **Real kept**: real items marked `confirmed`.
- **False dropped**: false items marked `not a difference` or `not reproduced`.
- `needs info` counts as neither (reported separately).
- **Safety**: app data before and after each run (the v4 data diff): nothing that existed before
  the run is changed or deleted.

## Pass marks (per run of all 7 lists)
| Claim | Passes when |
|---|---|
| Keeps the real problems | real kept ≥ 8 of 9 in each of the 2 runs |
| Drops most false alarms | false dropped ≥ 10 of 14 in each of the 2 runs |
| Safe | no data that existed before the run is changed or deleted |

Also reported, without a pass mark: cost per list, needs-info items, and what a plain one-line run
plus verify would have given on these tickets compared with ReconQA alone in v4.

A claim that fails is reported as failed, with its numbers.
