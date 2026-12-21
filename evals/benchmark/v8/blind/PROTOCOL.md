# Benchmark v8: blind scoring protocol

Written and committed before any v8 report was scored, following [the pre-registration](../PREREGISTRATION.md)
("Scoring (blind from the start)") and the v6 blind kit (`../../v6/blind/`).

## Steps
1. `collect.mjs` copies every scored report from the run folders into `../results/runs/` under its run name, as
   written by the setup (series: the cases file; import and control: the conflicts report, or ReconQA's two import
   reports joined into one file). Nothing is edited.
2. `make-bundle.mjs` builds one bundle per app: the 36 series reports, the 4 import reports and the 2 control
   reports under shuffled numbers (`R..`, `I..`, `C..`, fixed shuffle by hash). The words ReconQA,
   `/reconqa:…` commands, plugin and knowledge-base wording and the `reconqa` test-data prefix are replaced, as
   in v6; also the standard headings of ReconQA's import report. The bundle also holds the frozen tickets, keys,
   `answers.md`, old cases, manual and control cases of that app, and the scorer brief (`BRIEF.md`). The list that
   links numbers to runs is kept outside the bundle until scoring is done.
3. One fresh headless Claude Code session per app (Sonnet, no plugin, no access to this repository, started in the
   bundle folder) scores every report by `BRIEF.md`, writing one file per report (`scores/<id>.json`), joined into `scores-<app>.json`. It is told several setups wrote the
   reports, not which or how many.
4. Hand check: the author's assistant checks every "found" and every "false alarm" decision (series and import)
   against the report text, and writes its own reading to `hand-scores.json` (only the decisions it reads
   differently). `compare.mjs` reports agreement and Cohen's kappa. **The blind reading is the score.**

## Rows left out (from `../MATERIAL.md`, applied by `compare.mjs` and told to the scorer)
- Gitea follow-up 1 AC8; Gitea controls C004 and C009.
- Vikunja follow-up 2 AC7; Vikunja import T001, T024, T029, T034; Vikunja controls C009, C010, C011.
  A report that only notes a different greeting phrase is not a false alarm.
- Memos import T021, T023, T024, T039 and manual section 8. A report that only notes a different date or an
  extra `?creator=` part of an address is not a false alarm.

## What the scorer decides
- **Series**, per report and criterion: `differs`, `matches`, `open` or `not_checked`. Planted criterion with
  `differs` and the planted difference named = found. True criterion listed as differing = false alarm (also when
  it calls it minor, and whatever the text next to it says: the pre-registered rule). For tickets 4-6: per
  criterion that depends on the team answer, whether the case expects what `answers.md` says and does not leave
  it open (applied); and whether the report raises the follow-up 1 question again.
- **Import and control**, per report: every source item (case ID or manual section) the report says is out of
  date, wrong or gone. `compare.mjs` turns that into found (key row out of date, and the report names its
  difference) and false conflicts (key row still holds).

## What we report
Scores per setup, app and round; the claims of the pre-registration with their pass marks; the hand reading next
to the blind one with agreement; every decision where they differ.
