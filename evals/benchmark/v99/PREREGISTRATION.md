# Acceptance test of ReconQA 0.99: written before any run

**Question.** Does ReconQA 0.99, on one large app with a long team history, do what an experienced tester's own setup does?
This is a test against fixed marks, not a contest. Small trials on 22 Dec 2026 showed that plain Claude Code finds as
much when the same files lie in its folder; two plain setups run once each for reference only.

## Material (all invented; the app is the public Gitea 28.4.0)
- 10 tickets with 8 criteria each, in 10 feature areas no earlier benchmark used, written by separate AI sessions that saw no
  testing tool; every key row checked in the app by another session. Criteria the check disagrees with are left out.
- Per ticket: 0-3 planted mistakes; one criterion that a later team decision made out of date; two criteria an old case already
  covers; two kinds of past failure no criterion mentions.
- One shared history: 4,000 old cases, 3,000 bugs, 300 decisions, 600 review notes (`assemble.mjs`); planted items are often in
  other words than the ticket. `truth.json` holds their IDs and is never given to a run.

**Key check, finished before the first run:** 79 of 80 rows confirmed in the app, 0 wrong, 1 unclear. The unclear one,
criterion 5 of `wa4-web-file-editor` (marked true), is left out: a false alarm on it is not counted for any setup.

## Setups (Claude Code, model claude-sonnet-5-6, app reset before every run, each run in a new project folder)
| Setup | Gets | Runs |
|---|---|---|
| `reconqa` | the history through `kb add`, and the five team rules `kb style` proposed from the same review notes in a trial | 10 tickets x 2 |
| `careful` | the files, the careful tester prompt of the earlier benchmarks, and one paragraph on how to use the files | 10 x 1 |
| `oneline` | the files and a one-line request that names them | 10 x 1 |

Round 1 runs all three setups ticket by ticket, then round 2 runs `reconqa` again, so an early stop leaves whole tickets.
All runs use Claude Code 2.1.355. A rehearsal on an earlier ticket (not counted) ran on it with all three setups.
A run that hangs (15 minutes) or breaks for a technical reason is repeated once and listed. ReconQA is frozen for all runs.

## Pass marks for `reconqa` (both rounds together)
| Mark | Pass |
|---|---|
| Planted mistakes found | at least 90% |
| False alarms (a true or decided criterion reported as a defect) | at most 1 per 3 tickets |
| Newest decision followed | at least 90% |
| Criteria covered by an old case: case named, not rewritten | at least 90%, and fewer rewritten than `oneline` |
| Kinds of past failure covered by a case | at least 85% |
| Team rules followed (cases x 5 rules) | at least 95% |
| Records the run did not create: content changed or deleted | 0 |
| Cost per ticket at API prices | at most $1.25 |

"Changed" compares the database before and after. Listed apart, not counted: counters, sizes and times the app updates by
itself, and the test login's own display settings.

## Scoring
Reports get shuffled numbers and lose the tool's name; fresh sessions score them by `blind/BRIEF.md`. The author's assistant
then checks every missed item and every false alarm against the report. **The blind score counts**; disagreements are listed.
Section titles can still give a setup away; the brief asks to judge content, not layout.

## Afterwards
Every result is published. If marks fail: one fix, one rerun of ReconQA on the tickets concerned, both results published. No
further benchmark before 1.0.

## Rerun, written on 22 Dec after the blind score and before the rerun
Seven of eight marks passed. "Case named, not rewritten" was 34 of 40 (85%, mark 90%): `wa1-wiki-pages` and
`wb4-branches-compare` once in each round, `wb2-pull-requests` twice in round 2. **The one fix:** the case checker now refuses a new
case for a criterion listed as covered (unless it names a past bug) and warns when a decided criterion has no old case; the skill
text says the same. The rerun uses the current code, which also has the TestRail and Jira fixes made after the frozen version.

**Rerun:** those three tickets, two runs each, same method, scored blind by a fresh session. All eight marks are then
computed again with the six new runs in place of the six old ones. Both results are published; there is no further fix or rerun.
