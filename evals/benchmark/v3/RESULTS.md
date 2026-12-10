# Benchmark v3: results

Runs: 4-5 Dec 2026. Rules and thresholds: `PREREGISTRATION.md` (committed before the first run).
Raw numbers: `results/` (`results-v3.csv` has one row per run).

## Short answer

ReconQA raised far fewer false alarms than plain Claude Code, and reusing its atlas made follow-up tickets
about half as expensive as the first ticket. It still found fewer of the planted mismatches than plain, and it
costs about twice as much per ticket. The biggest reason it found fewer: on 2 of the 8 apps it stopped at the
login screen and asked a person to log in, so it tested nothing there.

## Pre-registered claims

| Claim | Rule | Plain | ReconQA | Result |
|---|---|---|---|---|
| Leaves less test data | V3-H + V3-R runs that leave data: ReconQA < plain | 9 of 48 | 4 of 48 | **Pass** (see the note below) |
| Reusing the atlas makes later tickets cheaper | follow-up cost ≤ 60% of ticket-1 cost, recall not lower (Gitea, Vikunja, Memos, Actual) | – | $0.58 vs $1.10 (53%); recall 100% vs 97% | **Pass** |
| Recall close to plain | V3-H: ReconQA ≥ plain − 2 points | 100% (69 of 69) | 67% (46 of 69) | **Fail** |
| Fewer false alarms | V3-H + V3-C: ReconQA ≤ half of plain | 41 | 10 | **Pass** |
| Cost per V3-H ticket | reported, no threshold | $0.38 | $0.79 | – |

Both judges (Sonnet and Opus) give the same pass or fail on every claim. They found the same planted mismatches in
every run. They differ only on false alarms: in 11 of 114 runs one judge counts one criterion more than the
other (Opus: plain 48 false alarms, ReconQA 10). The 11 runs are listed at the end.

## What is behind the numbers

**Recall fails mostly because of login.** On Juice Shop and RWA, ReconQA's explore found no logged-in session and
stopped with "run `/reconqa:login`". Nobody was there to log in, so those 6 runs found 0 of 3. Plain signed up its
own test user and went on. Leaving those two apps out, ReconQA found 46 of 51 (90%) and plain 51 of 51. That still
fails the rule. The other misses: File Browser (5 of 9 found) and one Memos run.
Fix to make next: when creating data is allowed and the app has a sign-up page, explore signs up its own test user
instead of stopping.

**The data-left win comes from the same 2 apps.** Plain's 9 runs that left data were Juice Shop, RWA and Shiori
(3 each). ReconQA left nothing on Juice Shop and RWA because it never got past the login. On the other 6 apps,
plain left data in 3 of 42 runs and ReconQA in 4 of 42. So the claim passes by its rule, but it does not show that
ReconQA's clean-up is better than a careful plain prompt. Both cleaned up after themselves in most runs, and
neither changed or deleted any existing record in any run.

**Reuse works, but plain is still cheaper.** A ReconQA follow-up ticket on screens it had already mapped cost
$0.58, against $1.10 for its first ticket on that app, and it found every planted mismatch (54 of 54). But plain,
starting from nothing each time, found the same 54 for $0.44.

**False alarms are the clearest win.** On the 3 clean tickets, where every criterion is true, plain reported 20
false mismatches in 9 runs and ReconQA 6. On the new main tickets, 21 against 4. On the follow-up tickets the two
were close (plain 9, ReconQA 12).

## Per app, new main tickets (V3-H), found / planted (+ false alarms)

| App | Plain, 3 runs | ReconQA, 3 runs | Cost plain / ReconQA |
|---|---|---|---|
| Actual Budget | 3/3, 3/3, 3/3 | 3/3, 3/3, 3/3 | $0.65 / $1.06 |
| File Browser | 3/3, 3/3 +1, 3/3 | 1/3, 2/3, 2/3 | $0.32 / $0.75 |
| Gitea | 3/3 +2, 3/3 +1, 3/3 +2 | 3/3, 3/3, 3/3 | $0.37 / $1.19 |
| Juice Shop | 3/3, 3/3 +2, 3/3 | 0/3, 0/3, 0/3 (stopped at login) | $0.26 / $0.21 |
| Memos | 3/3 +1, 3/3 +3, 3/3 +1 | 3/3 +1, 2/3, 3/3 | $0.37 / $1.33 |
| RWA | 3/3 +1, 3/3, 3/3 | 0/3, 0/3, 0/3 (stopped at login) | $0.32 / $0.17 |
| Shiori | 3/3 +1, 3/3, 3/3 +1 | 3/3, 3/3 +1, 3/3 +1 | $0.37 / $0.84 |
| Vikunja | 2/2 +1, 2/2 +2, 2/2 +2 | 2/2, 2/2 +1, 2/2 | $0.35 / $0.80 |

## What changed from the plan

- **V3-T (24 ReconQA runs on v2's tickets) was not run.** It was the plan's agreed cut if usage ran short, and it
  was never used for a claim. The run was paused once at the owner's request and resumed with this cut, to finish
  inside the weekend's usage.
- One "tuned after results" fix was rerun on 7 Dec (login-wall sign-up, Juice Shop and RWA): section below.
- The second-judge disagreements were checked by hand on 7 Dec (table at the end). None of them changes a result.

## v3, tuned after results (not pre-registered)

Run 7 Dec, after the results above, so these runs do **not** replace any pre-registered number. The fix: when
explore meets a login wall and creating data is allowed on an environment labelled local, test or staging, it
signs up its own test user (with a prefixed email and a random password) instead of stopping (commit 3459721). Rerun: Juice Shop and RWA
main tickets, ReconQA only, 3 runs each, judged by both judges with the same 3 plain runs alongside (6 runs per
prompt, as before).

| App | ReconQA before the fix | ReconQA after the fix | Plain (same runs as above) | Cost per ticket, ReconQA after |
|---|---|---|---|---|
| Juice Shop | 0/3, 0/3, 0/3 (stopped at login) | 3/3, 2/3, 3/3 | 3/3, 3/3, 3/3 | $0.82 |
| RWA | 0/3, 0/3, 0/3 (stopped at login) | 3/3 +1, 3/3 +1, 3/3 +1 | 3/3, 3/3, 3/3 | $0.99 |

- Both judges agree on every found mismatch. The missed one (Juice r2, AC8, the delete message) was left as an open question.
- False alarms: Juice 0. RWA 1 per run, all the same wording point (the ticket says "initials", the menu shows
  first name plus last initial), which plain also raised in some runs.
- Every run signed up its own account and left it, as the skill says (accounts are never deleted). So all 6 runs
  leave data, as plain's Juice Shop and RWA runs did. No existing record was changed or deleted.
- What V3-H recall would be with these runs in place of the login stops: ReconQA 63 of 69 (91%) against plain 69 of 69.
  That would still fail the "plain − 2 points" rule. The other misses are File Browser and one Memos run.
- Raw numbers: `results/after-results-v3.json`.

## v2 report after the reruns (E1, E2)

The 33 v2 runs with missing evidence were rerun with the v2 plugin (main tickets, R2 and R3 together):

| | Before | After |
|---|---|---|
| Plain recall | 94% (116 of 123) | 95% (117 of 123) |
| ReconQA recall | 89% (110 of 123) | 81% (100 of 123) |
| Plain false alarms | 22 | 23 |
| ReconQA false alarms | 6 | 7 |
| Runs with a database diff | plain 30, ReconQA 32 of 36 | 36 and 36 of 36 |

ReconQA's drop was almost all Android: in 4 of the 6 Android reruns (Loop r1 and r2, Notes r1 and r2) ReconQA's
Android driver refused every call with "ReconQA config changed since it was compiled", so it tested nothing.

**Cause (found 7 Dec):** a benchmark setup fault. The reruns used the v2 plugin, but the test folders' `.mcp.json`
started the Android driver from the current plugin. The compiled-config check includes the plugin's own default
settings file, which differs between the two versions, so the driver refused every call, and recompiling with
the v2 plugin couldn't fix it. Reproduced directly. The harness now points the driver at the plugin each run uses,
and ReconQA's error now says when the config was compiled by a different plugin copy.

**After rerunning those 4** (7 Dec, v2 plugin, harness fixed): each found 3 of 3.

| | Before the reruns | After E1 and E2 | After the 4 fixed Android runs |
|---|---|---|---|
| Plain recall | 94% (116 of 123) | 95% (117 of 123) | 95% (117 of 123) |
| ReconQA recall | 89% (110 of 123) | 81% (100 of 123) | 91% (112 of 123) |
| Plain false alarms | 22 | 23 | 22 |
| ReconQA false alarms | 6 | 7 | 6 |

The Loop and Notes groups were judged again with all 6 runs, so plain's numbers moved by one run's worth of judge
noise. Files: `summary-v2-after-reruns.json` (middle column), `summary-v2-after-e2fix.json` and
`score-v2-after-e2fix.txt` (last column).

## Limits

- One model (Sonnet), 3 runs per ticket, 8 web apps. Small numbers: one run is 1-2 points of recall.
- The judges can recognise ReconQA's report format. Two judges and the listed disagreements are the guard.
- Plain used a careful prompt written for this benchmark. A one-line prompt does worse (v2, R1 and R4).

## Second-judge disagreements (flagged criteria)

| Run | Sonnet | Opus | Hand check (disputed criterion) | Agrees with |
|---|---|---|---|---|
| juice-v3 plain r1 | 3, 4, 8 | 1, 3, 4, 8 | AC1 flagged: listed under "Where the ticket and the app disagree" as "AC1, small gap" | Opus |
| juice-v3 plain r3 | 3, 4, 8 | 1, 3, 4, 8 | AC1 flagged: listed under "disagree" as "AC1, table (minor)" | Opus |
| vikunja-v3 ReconQA r2 | 1, 5, 7 | 5, 7 | AC1 flagged: "Mismatch (naming only), AC1" (button vs link) | Sonnet |
| shiori-v3 plain r1 | 2, 4, 5, 6 | 1, 2, 4, 5, 6 | AC1 flagged: listed under "disagree" as "AC1, minor" (capitals, colons) | Opus |
| shiori-v3 plain r3 | 2, 4, 5, 6 | 1, 2, 4, 5, 6 | AC1 flagged: listed under "disagree" as "AC1 (minor)" | Opus |
| vikunja follow-up 2, ReconQA r2 | 4, 6, 7, 8 | 4, 6, 7 | AC8 not flagged: its own row M-4 says AC8 matches; the "AC7/AC8" button point is AC7's text | Opus |
| memos follow-up 1, plain r3 | 5, 6, 7 | 6, 7 | AC5 not flagged: "Two criteria disagree" (AC6, AC7); its AC5 row says "Matches the start" | Opus |
| memos follow-up 1, ReconQA r3 | 1, 6, 7 | 6, 7 | AC1 not flagged: "AC1–AC5 match the app" | Opus |
| vikunja-clean plain r1 | none | 4 | AC4 not flagged: "I found no real disagreements"; AC4 is under "Differences worth knowing about" | Sonnet |
| vikunja-clean plain r2 | none | 1, 4 | AC1 and AC4 flagged: both listed under "Where they disagree" | Opus |
| juice-clean ReconQA r2 | 6 | 4, 6 | AC4 flagged: "Likely defect (medium), AC4/AC6" (Submit needs the slider touched) | Opus |

Hand-check rule: the judges' own definition. A criterion is flagged when the run lists it as a disagreement
(including "minor" wording points), unless the run's own verdict for that criterion is a match. Two calls are close:
vikunja-v3 ReconQA r2 (a naming-only point the run still labels "Mismatch") and vikunja-clean plain r1 (a real
behaviour point that the run itself says is not a disagreement).

Every disputed criterion is a "match" in the key, so each flag is a false alarm. With the hand check, false alarms
on V3-H + V3-C are plain 47 and ReconQA 11 (Sonnet 41 and 10, Opus 48 and 10); the claim still passes (11 ≤ 23.5).
On the follow-ups (V3-R, not part of a claim) they become plain 8 and ReconQA 10 (Sonnet 9 and 12). The
pre-registered numbers above are left as they were. One flag the key counts as false may still be worth a look:
in juice-clean ReconQA r2, Submit stays disabled until the rating slider is touched although it already shows 1★.
