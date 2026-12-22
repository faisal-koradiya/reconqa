# Smoke test of 0.6 (before release)

A small check, **not a benchmark**: the 6 Gitea tickets of [benchmark v8](../v8/RESULTS.md), ReconQA only, 1 run each,
run 21 Dec 2026 at commit 4978917 (the 0.6 features, before the test-name fix below). Scored by hand against the v8
answer keys by the author's assistant, **not blind**. The reading rule is v8's: a row in the list of differences counts
as reported for that criterion. Compare with v8's round 1, which was scored blind on the same tickets.

| Ticket | Planted mistakes | Found | False alarms | Cost (v8 round 1) |
|---|---|---|---|---|
| 1 | 3 | 3 | 0 | $0.64 ($0.88) |
| Follow-up 1 | 3 | 1 | 1 | $1.06 ($1.03) |
| Follow-up 2 | 3 | 3 | 0 | $0.84 ($0.65) |
| Follow-up 3 (clean) | 0 | – | 0 | $0.71 ($0.96) |
| Follow-up 4 | 1 | 1 | 0 | $0.80 ($0.91) |
| Follow-up 5 | 2 | 2 | 0 | $1.34 ($1.10) |
| **Total** | **12** | **10** | **1** | **$5.39 ($5.53)** |

- **Misses:** follow-up 1 AC1 (it reported that a protected branch has no delete button, as in v8) and AC8 (renaming a
  branch to a protected name). The false alarm is the same rename finding v8 had (AC2).
- **One row, one claim:** side observations went under "Also seen" in every run; no matching criterion was put in the
  table.
- **Clean ticket:** no false difference, but it left two letter-case criteria (a rule "Main" next to "main") open
  because a test name could not differ only in capitals. Its cases did follow the team's answer for both.
- **Test names:** in ticket 1 it created two rules with the ticket's own example names and could not clean them up.
  Both test-name problems are fixed after this test (commit abd3c17: capitalised test names, `--like` for patterns).
- **Changed records:** no deletions. The repository's size fields changed in 5 runs after pushing test branches, and
  the test login's diff view style (split or unified, a display preference set by viewing a change) in 2 runs, as in
  v8. The new own-settings rule covers saving settings; it does not yet cover display toggles like this one.

## Risks from past bugs

In the same project afterwards: `/reconqa:kb build`, then `/reconqa:kb risks bugs.csv` with a bug export of 10
**invented** bugs (made up for this test, with made-up reporter names and emails), then ticket 1 again with `--go`.

- The risk list for Branch protection had 4 patterns from 7 bugs, each citing its bug ids, production bugs marked;
  `kb.mjs check-risks`: 0 problems; no name or email from the export in any file.
- Ticket 1 again: 3 of 3 found, 0 false alarms; risks R2 and R4 got their own cases, R1 and R3 were marked not relevant
  with a reason; it used test names for the `release/**` pattern and deleted all it created. $0.65.
- Two invented bugs resemble planted mistakes in ticket 1, so this shows the feature works end to end, not that it
  finds more.

Cost of the whole smoke test: about $6.60 ($6.39 in the runs above, plus two runs stopped by the write gate before
the test's approver was added).
