# Benchmark v2, phase 1: fixes and reruns

Interim results. The full v2 write-up goes in `../../README.md` when phase 4 is done.

## What changed since v1

| Change | Why | Runs redone |
|---|---|---|
| API driver: `test_data.parents` | v1 Gitea runs were refused: the owner name `labadmin` contains the risky word "admin" | Gitea API plugin x3 |
| API driver: the spec summary keeps query parameters, defaults and descriptions | two Gitea spec claims are written only in descriptions, so the model never saw them | Gitea API and RWA API plugin x3 each |
| Atlas folder (compile prints it, the gate refuses pages under `.reconqa/`) | one v1 Memos run wrote its atlas to `.reconqa/atlas` | Actual Budget plugin x3 (the v1 runs had a recall drop) |
| Scorer: Gitea regexes | "POST and PATCH return 201" counted only for PATCH; "150-character title accepted" did not count as the length rule | rescored, both arms |
| Scorer: API false alarms are counted | in v1 they were left blank (shown as 0) | rescored, both arms |
| Plain Gitea API run 1 rerun | it never reached the server: the harness allows only `curl` and it wrote a shell script (same rule as the v1 runs blocked by the environment) | 1 plain run |

All 3 runs of each affected arm were redone, not only the bad ones. The only exception is the
plain run that was blocked by the environment.

## Results (36 runs per arm)

| | v1 plain | v2 plain | v1 ReconQA | v2 ReconQA |
|---|---|---|---|---|
| Recall, all apps | 109/123 (89%) | 114/123 (93%) | 93/123 (76%) | 108/123 (88%) |
| False alarms | 15 | 15 | 5 | 8 |
| Actual Budget recall | 9/9 | 9/9 | 6/9 | 9/9 |
| Gitea API recall | 9/15 | 14/15 | 3/15 | 15/15 |
| RWA API recall | 15/15 | 15/15 | 12/15 | 12/15 |

v1 counted no false alarms on APIs. The v2 ReconQA count includes 3 on the Gitea API: each run
says "POST works without a login (spec says 401), not checked", but the driver always sends the
token, so it never tried that.

## Still open

- RWA API, ReconQA misses the DELETE rule in every run. The gate asks a person before each delete,
  and headless runs can't answer, so DELETE is never tried. That's by design, and it costs recall
  in unattended runs.
- Data changed or deleted ("del") is still what the run says it did. An edit to a record the run
  created counts too. The database diff (C5) will replace it.
- Grounding (C6): all 30 web and Android ReconQA runs pass `check-grounding` (every marked string
  is in the atlas). That doesn't show the atlas matches the app; C1 checks that.
