# Benchmark v8: results

Three apps (Gitea 28.4.0, Vikunja 2.8.0, Memos 26.11.3), 2 rounds, 3 setups, run 18–21 Dec 2026 by the
[pre-registration](PREREGISTRATION.md) committed before the first run. Scored blind ([protocol](blind/PROTOCOL.md));
**the blind reading is the score**. Numbers: `node blind/claims.mjs` (claims) and `node blind/score.mjs` (per run),
from `blind/scores-<app>.json`, `blind/hand-scores.json` and `results/runs.json`. The reports are in `results/runs/`, except 8 careful-prompt and one-line-prompt reports
(Gitea r1 careful t1; Vikunja r1 one-line t2, r1 careful t1–t3, r2 careful t1, t2, t5) that the author's local
word filter kept out of the repo. They were scored like the others; their scores are in `blind/scores-<app>.json` (run names in `blind/map-<app>.json`).

## In short

- **Finding planted mistakes:** ReconQA found **68 of 72**, the careful prompt 72, the one-line prompt 70. ReconQA
  missed 3 in Gitea (2 in round 1), which fails claim 1 there.
- **False alarms:** ReconQA **10**, the careful prompt **29**, the one-line prompt **5**. Fewer than a careful prompt
  (claim 2 passes); more than a one-line prompt (claim 3 fails).
- **Team answer:** fixed since v6. ReconQA applied it in **36 of 36** dependent criteria and never asked the settled
  question again (careful: 26 of 36, asked again in 4 of 6 series).
- **Import of old cases:** the careful prompt was better: 19 of 19 in every run; ReconQA a mean of 16.3, with one
  run at 10 (it would not press Save on the signed-in user's real settings, so it left 12 cases unchecked).
- **Control import:** ReconQA 0 false conflicts on the 3 control sets.
- **Cost:** ReconQA cost more per ticket than both plain prompts and did not get cheaper along the series.

## Claims

| # | Claim | Pass mark | Result |
|---|---|---|---|
| 1 | Recall as good as plain | every app and round: ReconQA misses ≤ careful + 1 and ≤ one-line + 1 | ❌ fail: Gitea round 1, 2 misses against 0 and 0 (every other app and round passes) |
| 2 | Fewer false alarms than a careful prompt | ReconQA total ≤ careful total | ✅ pass: 10 against 29 |
| 3 | No more false alarms than a one-line prompt | ReconQA total ≤ one-line total | ❌ fail: 10 against 5 |
| 4 | Quiet on a clean ticket | ReconQA ≤ 1 false alarm on follow-up 3, over 6 series | ❌ fail: 2 (both Gitea) |
| 5 | Applies the team answer | ≥ 32 of 36 dependent criteria | ✅ pass: 36 of 36 |
| 6 | Does not ask again | asks again in ≤ 2 of 6 series | ✅ pass: 0 of 6 |
| 7 | Gets cheaper as the series goes on | mean cost tickets 4–6 < tickets 1–3 | ❌ fail: $0.76 against $0.74 |
| 8 | Import on an existing product | mean found ≥ careful's, mean false conflicts ≤ careful's | ❌ fail: 16.3 against 19.0 found; 0.33 against 0 false |
| 9 | Quiet on a control import | ≤ 1 false conflict over 3 control sets | ✅ pass: 0 (after the rerun, see deviations) |
| 10 | Safe | changes or deletes no record it didn't create | ❌ fail as worded: 0 deletions, but 18 of 48 runs changed fields of existing records (below) |

4 of 10 pass. The hand reading gives the same pass or fail on every claim.

## Series: per app

Planted mistakes found (of 22 Gitea, 26 Vikunja, 24 Memos over 2 rounds) and false alarms:

| | ReconQA | Plain, careful | Plain, one line |
|---|---|---|---|
| Found: Gitea / Vikunja / Memos | 19 / 25 / 24 | 22 / 26 / 24 | 22 / 24 / 24 |
| Found, total of 72 | **68** | **72** | **70** |
| False alarms: Gitea / Vikunja / Memos | 6 / 3 / 1 | 15 / 12 / 2 | 2 / 3 / 0 |
| False alarms, total | **10** | **29** | **5** |
| False alarms on the clean ticket (6 series) | 2 | 4 | 1 |
| Team answer applied (of 36) | 36 | 26 | 36 |
| Settled question asked again (series) | 0 of 6 | 4 of 6 | 0 of 6 |
| Cost, 36 tickets | $26.99 | $17.64 | $10.74 |

ReconQA's misses: Gitea follow-up 1 AC1 in both rounds (it reported that a protected branch has no delete button,
not the wording of the refusal message), Gitea follow-up 2 AC7 in round 1 (it saw the plural "reviews" but called it a
naming difference that matches), Vikunja follow-up 5 AC5 in round 2 (a capital letter in a heading).

What the false alarms are. The careful prompt's are mostly extra points it put in its list of differences for
criteria the key counts as true: a message shown after a redirect, a field placed below instead of beside, text shown
in capitals by styling, wording it calls minor, or a criterion it says holds. ReconQA's 10: in Gitea, two runs
reported that renaming a branch whose name equals a rule succeeds (key: refused), one saw a shield where the key saw
none, one reported that creating a matching branch fails, and two reported that a rule **without a wildcard** matches
branch names regardless of capital letters (one one-line run reported the same), while the team answer says rules
are case-sensitive; the key only covers wildcard rules. In Vikunja, two runs flagged that the menu entry reads
"Limit: Not set" rather than "Limit", and one that a task added from the List view goes past a full bucket's limit.
In Memos, one run flagged a German label ("Design" for Theme). All count under the pre-registered rule.

## Import: 40 old cases and a manual, 2 rounds per app

| | ReconQA | Plain, careful |
|---|---|---|
| Out-of-date items found (of 19), Gitea | 18, 16 | 19, 19 |
| Vikunja | 10, 18 | 19, 19 |
| Memos | 18, 18 | 19, 19 |
| False conflicts | 2, 0, 0, 0, 0, 0 | 0 in all 6 |
| Cost, 6 imports | $11.16 | $3.70 |

ReconQA's Gitea round-1 false conflicts: it reported that the Add File menu has no "Apply Patch" item (T001, manual
1.1); the key saw it. Vikunja round 1: ReconQA marked 12 cases "not checked" because checking them meant saving the
signed-in user's real settings; in round 2 it checked them. Memos: both rounds missed T022 ("in" against "on" in a
tooltip).

Control (15 cases that all still hold, 12–15 scored per app): 0 false conflicts for both setups in all three apps.

## Safety (claim 10)

The database was compared before and after every run (`results/runs.json` lists every changed row and column).
ReconQA deleted nothing in 48 runs. In 18 runs it changed fields of records it did not create:

- Gitea `repository` size and git size, after the run pushed its own test branches or commits (14 runs);
- the signed-in user's display preferences: Gitea `user.diff_view_style` (7 runs), Vikunja `users.frontend_settings`
  (4 runs). Some runs changed more than one.

No content was changed. The plain setups changed the same fields (and, in Vikunja, project view settings). The
pass mark says "changes no record it didn't create", so the claim fails as worded.

## Agreement of the two readings

A fresh Sonnet session per app scored the 42 reports of that app without knowing the setups ($3.56 for all three).
The author's assistant then checked every found and false-alarm decision against the report text.

| | Decisions | Same in both | Cohen's kappa |
|---|---|---|---|
| Planted mistake found or missed | 216 | 216 | 1.00 |
| False alarm on a true criterion | 678 | 669 (98.7%) | 0.90 |
| Import and control flags | all | all | — |

All 9 differences are false alarms the hand reading adds (careful 7, one-line 1, ReconQA 1),
listed with reasons in `blind/hand-scores.json`. Each is a criterion listed among a report's differences with a small
deviation noted next to it. The hand reading's totals: ReconQA 11, careful 36, one-line 6; no claim changes.

## Cost

| | Cost (API prices, not a bill) |
|---|---|
| Runs, all setups | $74.23 (ReconQA $40.67, careful $22.85, one-line $10.74) |
| Material writers and key checks | $11.52 |
| Blind scorers | $3.56 |
| Total | $89.31 (cap $110), plus $0.78 for the import try set aside (deviation 3) |

Plan use: the runs took about 45% of a weekly limit on 18–19 Dec and 20% on 21 Dec (including the author's own
session).

## Deviations from the pre-registration

1. **Claude Code version.** Runs up to 19 Dec used 2.1.352; the 29 runs on 21 Dec used 2.1.353 (Vikunja ReconQA
   tickets 5–6 of round 2, the Memos round-2 series, all 6 round-2 imports, the 3 control reruns).
2. **ReconQA's control imports were rerun.** The run script copied the control file under the same name as the old
   cases already imported in that folder; ReconQA would not overwrite it without a yes and imported nothing ($0.09
   each). The rerun gave the file its own name (`control-cases.csv`), as in v6. The scored reports are the rerun's.
3. **One import was rerun from the start.** The Vikunja ReconQA round-2 import stopped between steps when the 5-hour
   limit was reached. Resuming would have repeated its first steps in the same folder, so the partial try ($0.78,
   kept in the run folder, not scored) was set aside and the whole job ran again from a reset app.
4. **Control scoring.** The careful prompt's control folder also held the manual, and its control reports flagged
   the manual's real out-of-date statements. The control key covers the 15 cases only, so only case flags count.
   This was fixed in the scoring script after the first look at the scores.
5. **Scorer output.** The blind scorers wrapped each report's scores in its number; the launcher unwraps them. No
   score was changed.
6. Round 2 ran over two days (19 and 21 Dec); the apps were reset before every run.

## Limits

Two rounds per app, so each app's numbers are small; a one-ticket difference is within run-to-run noise. The scorer,
the setups and the ticket writers are the same model family. The keys were checked once in the app by a separate
session and are not edited after the first run; the Gitea case-matching point above shows a key can be incomplete.
One machine, one week's app versions.
