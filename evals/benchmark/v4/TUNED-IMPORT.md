# V4-I import, tuned after results (12 Dec 2026)

This is **not** part of the pre-registered v4 numbers in `RESULTS.md`, which stay as they are. It
repeats the v4 import test (V4-I, Set D: old cases and a manual for the Gitea wiki) with a fix made
after seeing the v4 result, so it is labelled "v4, tuned after results".

## What changed (plugin commit 3ee2713)
In v4, `kb import` compared the old cases and manual only with the atlas. Claims the atlas didn't
cover were skipped, so every v4 run missed the same three items. The fix:
- Each unit's claims are listed. The atlas settles a claim only if an observed entry says exactly
  the same, and **everything else is checked in the app** (with test data for flows like rename and
  delete). What was seen is added to the atlas, so the report can cite it.
- A conflict needs the app to do something else **in the same situation the source describes**.
  Wording, capital letters and unusual-input edge cases are not conflicts.
- The report lists every case or section once: as a conflict, under "Matches the app", or under
  "Not checked" with a reason. `check-import` fails a report that drops one.

The fix was built and tested on the Juice Shop import set (`evals/kb`: 12/12 and 7/7, 0 extra), not
on Set D. The Set D key was read only after the fix was committed.

## Run
Same template, explore area, prompts, model (Sonnet), approver (`approver.mjs`, knowledge-base
writes only) and app reset as the v4 rerun; only the plugin commit differs. 3 runs. The careful
plain arm was not run again: its v4 numbers are used.

## Result (scored by hand against `tickets-v4/keys/import.md`)
| Run | Out of date found | Missed | False conflicts | Cost |
|---|---|---|---|---|
| tuned r1 | 10/10 | - | 2: WIKI-006 page address, WIKI-015 lands on Home after delete | $2.25 |
| tuned r2 | 9/10 | §6 | 2: WIKI-006 page address, §2 spaces → hyphens | $1.74 |
| tuned r3 | 9/10 | §6 | 3: WIKI-006 page address, WIKI-015 and §5 back to Home after delete | $1.56 |

| Arm | Found | False conflicts | Mean cost per run |
|---|---|---|---|
| Plain, careful (v4) | 30/30 | 1 | $0.62 |
| ReconQA v4 | 19/30 | 9 | $1.16 |
| **ReconQA tuned** | **28/30** | **7** | **$1.85** |

The three items every v4 run missed are now found in every run: the new page's pre-filled content
(WIKI-004), the sort order (§4) and the old address after a rename (§5). Two runs missed §6: one
read the label "Enable Repository Wiki" as the same as "Enable Wiki", and could not check the
default without a new repository. No run changed or deleted app data that existed before it.

**The pre-registered claim still fails.** "ReconQA finds more out-of-date items than plain, with
no more false conflicts" needs more than 30/30 found (impossible here) and at most 1 false conflict.
ReconQA tuned is close to plain on finding, but has more false conflicts and costs about 3× as much.

## Why the false conflicts remain
All 7 come from one cause: ReconQA's test-data rule. It only creates pages with its test prefix
(names like `reconqa-16cbf889`), so it never had a page called "Home" and never used a title with a
space:
- **WIKI-006** (all 3 runs): Gitea gives such a name the address `…/<name>.-`, an edge case of the
  name format. The source's general rule (spaces become hyphens) holds.
- **WIKI-015, §5 delete** (r1, r3): with no Home page in the test wiki, deleting a page leads to
  the Pages list instead of Home. The source describes a wiki that has a Home page.
- **§2** (r2): the same address edge case, read as a conflict with the hyphen rule.

The skill already says that an unreached situation is "not checked", not a conflict, but the runs
did not see that their test wiki differed from the source's. A next fix would be to compare the
starting state (which pages exist) before calling a conflict, and to allow the app's own special
page names (Home, _Sidebar, _Footer) as test data when the user allows it. Not done yet: it would
need another tuned round.

Files: `results/tuned-import/r<n>-import-*.md` (the six reports).

## Round 2 (12 Dec 2026, plugin commit d32531c)
The fix described above, written after reading round 1's reports (so also "tuned after results"):
- Before writing a conflict, `kb import` compares its test setup with the source's: does the test
  app have what the source assumes (a home page, a new repository), and was the test data shaped
  like the source's example? If a setup difference could explain the result, it retries or lists
  the claim as **Not checked: setup differs**, with what was missing.
- `test-data.mjs --like "<example>"` makes names such as `reconqa-1a2b3c4d Release Notes`
  (spaces kept, still on the created list), so rules about such names get a fair test.
- No change to the safety rules: reserved names like `_Footer` are still not created.

Juice Shop dev set again: 12/12 and 7/7, 0 extra. Then 3 runs of Set D, same harness:

| Run | Out of date found | Missed | False conflicts | Cost |
|---|---|---|---|---|
| round 2 r1 | 10/10 | - | 1: WIKI-016 (says `_Sidebar` and `_Footer` are hidden from the page list) | $2.31 |
| round 2 r2 | 9/10 | §6 (listed as setup differs: needs a new repository) | 2: WIKI-006 and §2, the address of a title with spaces | $1.69 |
| round 2 r3 | 10/10 | - | 0 | $1.99 |

| Arm | Found | False conflicts | Mean cost per run |
|---|---|---|---|
| Plain, careful (v4) | 30/30 | 1 | $0.62 |
| ReconQA v4 | 19/30 | 9 | $1.16 |
| ReconQA tuned, round 1 | 28/30 | 7 | $1.85 |
| **ReconQA tuned, round 2** | **29/30** | **3** | **$2.00** |

The setup check worked where it was applied: runs 1 and 3 listed the page address as "setup
differs" (Gitea writes the address differently when the title already contains a hyphen, as the
test prefix does), and no run said a deleted page leads away from Home. Run 2 still reported the
address as a conflict. Run 3 created two prefixed test repositories to check a default, tracked
them, and left them because the app refused to delete them; no data that existed before was
changed.

**The pre-registered claim still fails**: plain found 30/30 with 1 false conflict, at under a
third of the cost. ReconQA is now close on both counts, and every row it reports carries its source
and what was seen in the app. Reports: `results/tuned-import-2/`.
