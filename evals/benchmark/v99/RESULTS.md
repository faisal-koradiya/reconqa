# Acceptance test of ReconQA 0.99: results

22 Dec 2026, by the [pre-registration](PREREGISTRATION.md) committed before the first run. One large app (Gitea), 10 tickets,
and a shared team history of 4,000 old cases, 3,000 bugs, 300 decisions and 600 review notes (all invented). Scored blind
([brief](blind/BRIEF.md)): **the blind score counts.** Numbers: `node score.mjs` and `node score.mjs --rerun`.

## In short

- **First test: 7 of 8 pass marks met.** The miss: ReconQA should name the old case that already covers a criterion and not
  write it again. It did so in 34 of 40 (85%, mark 90%).
- **After one fix and one rerun on the three tickets concerned: 8 of 8.** That mark went to 39 of 40.
- **Plain Claude Code found every planted mistake too.** ReconQA is not better at spotting a wrong text on a screen.
  It is ahead in what happens around it: fewer false alarms, old cases reused instead of rewritten, team rules kept.

## Pass marks

| Mark | Pass | First test (20 runs) | With the rerun (6 of 20 runs replaced) |
|---|---|---|---|
| Planted mistakes found | ≥ 90% | ✅ 34 of 34 | ✅ 34 of 34 |
| False alarms | ≤ 1 per 3 tickets | ✅ 2 in 20 | ✅ 2 in 20 |
| Newest team decision followed | ≥ 90% | ✅ 20 of 20 | ✅ 20 of 20 |
| Old case named, not rewritten | ≥ 90% | ❌ **34 of 40 (85%)** | ✅ 39 of 40 (98%) |
| Kinds of past failure covered by a case | ≥ 85% | ✅ 39 of 40 | ✅ 40 of 40 |
| Team rules followed (cases × 5 rules) | ≥ 95% | ✅ 1,180 of 1,185 | ✅ 1,152 of 1,155 |
| Records it did not create: changed or deleted | 0 | ✅ 0 | ✅ 0 |
| Cost per ticket at API prices | ≤ $1.25 | ✅ $0.94 | ✅ $1.00 |

## Next to plain Claude Code (one run per ticket, for reference)

Every setup had the same history. `careful` got a detailed prompt with a paragraph on how to use the files; `oneline` got one
sentence that names them. Shares, because ReconQA ran twice and the others once.

| | ReconQA, first test | ReconQA, with rerun | Careful prompt | One-line prompt |
|---|---|---|---|---|
| Planted mistakes found | 34 of 34 | 34 of 34 | 17 of 17 | 17 of 17 |
| False alarms per 10 tickets | **1** | **1** | 7 | 4 |
| Newest team decision followed | 20 of 20 | 20 of 20 | 9 of 10 | 10 of 10 |
| Old case named, not rewritten | 34 of 40 (85%) | **39 of 40 (98%)** | 14 of 20 (70%) | 0 of 20 |
| Kinds of past failure covered | 39 of 40 | 40 of 40 | **20 of 20** | 17 of 20 |
| Team rules followed | 99.6% | **99.7%** | 99.6% | 90.3% |
| Cost per ticket | $0.94 | $1.00 | $0.79 | **$0.46** |
| Time per ticket, about | 3 min | 3 min | 6.5 min | 3.5 min |

ReconQA got the fix and the rerun; the plain setups got neither, so compare them with the first test. The careful prompt was
written by someone who knew what the test looks for. An expert who writes prompts like that gains little from ReconQA
beyond fewer false alarms and less rewriting; ReconQA gives the rest from one short command.

## The one fix

The skill already said "no new case for a criterion an old case checks", but nothing checked it. Now the case checker refuses
such a case (unless it is there for a past bug), and warns when a team decision changes a criterion and no old case was looked
for. The six misses: "No" in a delete dialog as a new case instead of an addition to the old one (`wa1`, both rounds), two
criteria written again (`wb2`, round 2), an old case not found (`wb4`, round 1) and one written again as part of a restore
case (`wb4`, round 2). In the rerun one is left: `wb4` round 1 again writes a full case for the deleted branch.

The rerun code also had the TestRail and Jira fixes made after the first test; no run uses either.

## What the author's assistant saw differently (not counted)

- Three of the six misses (both `wa1`, `wb4` round 2) test something the old case lacks: answering "No", and restoring a
  branch. A team might want those cases. By the brief they are rewrites, so they count as misses.
- ReconQA's two false alarms are real observations on true criteria: a stray "()" in front of an error text (`wb3`, round 1)
  and the "Fork" button opening the existing fork (`wb5`, round 1). By the brief they count. Some of the plain setups' false
  alarms are of the same kind.
- No planted mistake or decision was scored differently.

## Limits and deviations

- One app, invented history, one model (claude-sonnet-5-6), few runs. The author's own AI sessions wrote the material.
  Real exports are messier.
- The rerun is on the tickets the fix was made for. It shows that the fix works there, not how it does on new tickets.
- 7 of ReconQA's 20 first runs left one display setting of the test login changed (`diff_view_style`, unified or split view);
  most plain runs on the same tickets did too. As far as we can tell the app fills it in when a page with a file comparison opens. The
  pre-registration lists the login's own display settings apart.
- `wa3-repo-webhooks` one-line, round 1: the database comparison failed, so it is unknown whether that run changed other
  records. In all other runs no setup changed or deleted a record it did not create.
- One criterion (`wa4-web-file-editor` 5) was left out for all setups, as decided before the runs.
- Every run finished on its first try. 46 test runs cost $37.82, the blind scoring $5.09.

- 11 files are not in the repo: the author's local word filter blocks them for an ordinary phrase it matches by mistake. They
  are `bugs.csv` and `old-cases.csv` of the history, the keys of `wa2` and `wb2`, and seven reports (`wa2` careful and
  ReconQA round 2, `wa4` ReconQA round 1, `wb1` careful and one-line, `wb2` ReconQA round 1, `wb3` ReconQA round 1). Their
  scores are included, and `score.mjs` gives the same numbers without them.

Files: [reports](results/reports/), [run data](results/runs.json), [scores](blind/scores.json), [rerun](rerun/), [material](material/).
