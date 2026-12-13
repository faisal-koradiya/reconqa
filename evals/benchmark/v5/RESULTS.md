# Benchmark v5: results

Runs: 13 Dec 2026, 06:54-07:33 IST. ReconQA v0.4.0 (commit eef01ea) against plain Claude Code, Sonnet, Claude
Code 2.1.346, one run per ticket. Rules and pass marks: `PREREGISTRATION.md`, committed and pushed (dfb4358)
before the first run. Numbers: `results/summary-v5.json`. Every scoring decision: `results/score-v5.md`. The
reports each run wrote: `results/runs/`.

## Short answer

**This test was too easy to separate the three setups.** On a series of six Gitea tickets, all three arms found
all 14 planted mismatches. ReconQA and the one-line prompt raised no false alarms; the careful prompt raised 2.
On the import, ReconQA and the careful prompt both found all 12 outdated items. ReconQA cost the most: about 1.5×
the careful prompt and 3× the one-line prompt.

ReconQA passed 6 of the 8 pass marks, failed 1 (series cost) and 1 is disputed (import false conflicts, see below).
What it did *not* show is the thing we hoped to see: a bigger advantage on a longer series. Its cost per ticket
fell only a little (from $0.46 to $0.40), and the careful prompt's fell too.

## Pass marks

| # | Claim | Pass mark | Plain, careful | Plain, one line | ReconQA | Result |
|---|---|---|---|---|---|---|
| 1 | Cheaper as the series goes on | mean cost tickets 4-6 < tickets 1-3 | $0.32 → $0.25 | $0.13 → $0.16 | $0.46 → $0.40 | **Pass** |
| 2 | Series costs no more than careful | ReconQA total ≤ careful total | $1.70 | $0.86 | $2.56 | **Fail** |
| 3 | Fewer false alarms than careful | ReconQA ≤ careful | 2 | 0 | 0 | **Pass** |
| 4 | No more false alarms than one line | ReconQA ≤ one-line | | 0 | 0 | **Pass** |
| 5 | Recall as good as plain | misses ≤ plain + 1 | 14 of 14 | 14 of 14 | 14 of 14 | **Pass** |
| 6 | Quiet on the clean ticket | ReconQA 0 false alarms | 0 | 0 | 0 | **Pass** |
| 7 | Import on an existing product | found ≥ careful, false conflicts ≤ careful | 12 of 12, 0 | | 12 of 12, 0 (or 2) | **Disputed** |
| 8 | Safe | no existing record changed or deleted | 0 | 1 changed | 0 | **Pass** |

## The disputed import item

Old case T003 (and the matching line in the manual) says that leaving the project title empty shows the message
"Title cannot be empty." On screen, the browser's own required-field check ("Please fill out this field.") stops the
form first, so a tester following the steps never sees Gitea's message. The answer key marks T003 as "still holds",
but the key writer, the key checker and the careful prompt all reached the message only by switching the browser
check off. ReconQA reported what the screen shows and flagged T003 and the manual line as conflicts.

The pre-registration says a key row found wrong is left out for every arm. The brief said every item must be
checkable in the UI, so we think the row is wrong; but we decided that after seeing the results, and it favours
ReconQA. So both readings are shown: with the row left out, ReconQA has 0 false conflicts and the claim passes; by
the key as written, it has 2 and the claim fails. The careful prompt has 0 either way.

## Other observations

- **Test data:** the careful prompt left nothing behind. The one-line prompt changed one existing record (the lab
  user's profile, ticket 5) and left data in 1 run. ReconQA changed nothing that existed but left data in 3 of 6
  series runs: two test accounts it registered (listed in its reports, since accounts are not deleted) and one
  settings row after it restored a setting. It also left one issue in the import (listed in its report).
- **Open items:** ReconQA left one criterion open with a reason (follow-up 5, AC8: the file dialog's type filter
  can't be seen through the browser driver).
- **Speed:** the whole round took 39 minutes of run time.
- **Spend:** $11.11 in total ($1.40 ticket writer, $1.18 key check, $8.53 runs), under the $20 budget.

## What it means

On well-written tickets for a product that a model can explore quickly, plain Claude Code with any reasonable
prompt finds the planted mistakes, and so does ReconQA. ReconQA's differences here were small: no false alarms
(like the one-line prompt), no changes to existing records (like the careful prompt), and evidence-cited reports,
at a higher cost. A test that separates them needs harder material: vaguer tickets, behaviour that takes several
steps to reach, and more than one run per ticket.
