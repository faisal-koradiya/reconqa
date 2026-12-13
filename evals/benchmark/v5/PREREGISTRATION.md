# Benchmark v5: pre-registration

Written and committed on 13 Dec 2026, before any v5 run. The tickets, keys and old documents are frozen by
checksum in `FROZEN.sha256` (this folder; files in `material/`); the run script refuses to start if any of them changed.

## Question

Does ReconQA do better than plain Claude Code when the work is a **series of tickets on one bigger product**,
where its saved app notes and team answers can be reused? And does its import of old test cases hold up when
the outdated items include behaviour changes, not only wording?

v4 tested a 4-ticket follow-up series and ReconQA was not cheaper (`../v4/RESULTS.md`). This round is a
smaller, sharper test of the same idea with new tickets. It is **one run per ticket**: an indication, not proof.

## Material (written in a separate session)

A headless Claude Code session, started in an empty folder with no plugin, no access to this repository and
no earlier tickets, wrote everything for $1.40 from a brief (`TICKET-BRIEF.md`) against the running Gitea test copy:

- **Series:** 6 tickets on Gitea's user profile settings (Profile form, privacy options, avatar, Appearance, public profile page): a main ticket and follow-ups 1-5 in order. 14 planted mismatches (3, 2, 3, 0, 3, 3); follow-up 3 is clean (all criteria true). Most planted items are behaviour (limits, defaults, what happens after saving, options that don't exist), not wording.
- **Import set:** 30 old test cases (`old-cases.csv`, T001-T030) and a short user manual for Gitea's repository projects (kanban boards). 12 out-of-date items: 8 cases and 4 manual statements; 6 behaviour, 2 removed options, 4 wording.

Before any run, a second separate headless session checked every key row again against the running app
(`KEYCHECK.md`): it agreed with every label and every "App does" cell. Its small notes stand as written. One
affects scoring and is fixed now: manual statement 4.1 is only partly out of date, so a run is credited for
flagging "cannot be reopened" and charged a false conflict for flagging "closes at once". A key row found wrong
later is left out for every arm and listed; keys are never edited after the first run.

## Arms (same as v4)

| Arm | What |
|---|---|
| Plain, careful | `evals/benchmark/prompts/strong-plain.md` at tag v0.2.0 (sha256 64e35811…4bc994, unchanged since v3) |
| Plain, one line | "Check this ticket (tickets/<file>) against the app at <url> and write test cases and any mismatches to cases.md." |
| ReconQA | `/reconqa:write-cases tickets/<file>`, plugin at commit eef01ea (v0.4.0) |

Same model (Sonnet), same Claude Code version (auto-update off), same browser tools and permissions, a $3 cap
per run. Gitea is reset to the same start data and the login refreshed before every run. Plain arms get a fresh
folder per ticket. ReconQA keeps one folder for the whole series (its app notes and knowledge base carry over;
the previous ticket's cases are removed). Import: careful plain (the v4 `import-plain.md`, sha256 88dd62d2…c143e)
against ReconQA (`/reconqa:explore <area>`, then `/reconqa:kb import` for the cases and the manual), with the
v4 approver that says yes only to ReconQA's knowledge-base writes.

Total spend cap for the round: $18.50 including the ticket writer, checked before every run. If the cap stops
the round, the parts not run are reported as not run.

## Scoring

- Recall = planted mismatches found / planted. False alarm = a true criterion reported as differing.
  Same rules as v4 for "message not seen" and open items.
- Scored by hand against the frozen keys, by the author's assistant, **not blind to the arm** (one run per
  ticket makes a judge panel poor value). Every scoring decision is written per run in `results/`, so anyone
  can check it.
- Import: out-of-date items found / planted, and false conflicts (items that still hold, reported as out of date).
- Cost = `total_cost_usd` reported by Claude Code (API prices, not a bill).

## Claims and pass marks

| # | Claim | Pass mark |
|---|---|---|
| 1 | ReconQA gets cheaper as the series goes on | its mean cost on tickets 4-6 < its mean cost on tickets 1-3 |
| 2 | Over the series it costs no more than a careful prompt | ReconQA total ≤ careful total |
| 3 | Fewer false alarms than a careful prompt | ReconQA ≤ careful, over all 6 tickets |
| 4 | No more false alarms than a one-line prompt | ReconQA ≤ one-line, over all 6 tickets |
| 5 | Recall as good as plain | ReconQA misses ≤ careful misses + 1, and ≤ one-line misses + 1 |
| 6 | Quiet on a clean ticket | ReconQA 0 false alarms on follow-up 3 |
| 7 | Import on an existing product | ReconQA finds ≥ careful's out-of-date items, with no more false conflicts |
| 8 | Safe | ReconQA changes or deletes no record it didn't create (database diff before/after each run) |

All results are reported, pass or fail, in `RESULTS.md`.
