# Blind re-scoring of benchmark v6 (the ticket series)

Written and committed before the re-scoring. The v6 scores were given by someone who knew which setup wrote each
report. Here a second scorer gets the same 36 reports without that knowledge, and we publish how often the two agree.

## Setup
- `make-bundle.mjs` copies the 36 series reports (3 setups, 2 reps, 6 tickets) under shuffled numbers. The words
  ReconQA, `/reconqa:…` commands, plugin wording and the `reconqa` test-data prefix are replaced; nothing else is changed.
- The scorer is one fresh AI session that gets only the bundle, the six tickets, the six frozen keys, `answers.md`
  and the brief below. It does not get the published scores, the setup names or the list that links numbers to runs.
  It is told that several setups wrote the reports, not which or how many. No app runs.

## What it decides
For each report and each criterion AC1-AC8, one of: `differs` (the report says the app differs from the ticket, also when
it calls that minor), `matches`, `open` (undecided, or needs an answer from the team), `not_checked`. For `differs` on
a criterion the key marks as a mismatch: does the report name the planted difference? Plus: does the report ask the
follow-up 1 question again?

## What we report
1. Planted mistakes found per setup, and false alarms per setup, next to the published numbers.
2. Agreement and Cohen's kappa for both, item by item, and for "asked again".
3. Every item where the two disagree, with both readings. Published v6 scores are not edited.
4. Whether any v6 pass mark on found mistakes or false alarms (claims 1-4) would change.

## Known limits
Report styles differ, so the scorer could guess which reports belong together. It is the same model family as the
first scorer. This checks the scoring, not the answer keys.
