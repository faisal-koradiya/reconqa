# Benchmark v2, phase 2: checking the claims

Phase 2 uses the run outputs we already have (v1 plus the phase 1 reruns). No new task runs. It
checks the claims in `../../README.md` one by one. Cost: about $4 at API prices: $2.6 for the
second judge, $0.9 for the verifiers and a few cents of curl.

## Summary

| Claim in the v1 report | What the check found | Verdict |
|---|---|---|
| ReconQA has fewer false alarms (5 vs 15) | 9 vs 14 after a second judge and a hand check. On web 3 vs 12; on Android 3 vs 2; on APIs 3 vs 0 | **Holds on web only.** Restate it |
| Every quoted screen text is real | 2% of ReconQA's quotes in expected results aren't in the app's text; a hand check shows most of those are on screen too (test data, numbers, the browser's own dialog). At most 3 of 461 are ticket wording, and the run labelled each one | **Holds** |
| Plain writes ticket wording as expected results | 35% of plain's quotes in expected results aren't in the app; 51 of those 54 are the ticket's words (the hand check confirmed 17 of 20). Plain labels the column "Expected (per ticket)" and writes what it saw beside it | **Holds**, with that nuance |
| More findings beyond the ticket (3.8 vs 3.1) | real in 85% of a sample for ReconQA, 70% for plain; about 3.4 vs 2.4 real findings per run. A quarter of plain's sample were notes about the run, not the app | **Holds as a trend**; 20 per arm can't rule out a tie |
| Overall tie (81 vs 82) | the winner depends on the share of real extra findings: ReconQA +5.0 with the sampled rates, plain +3.3 with the least favourable rates in their range | **A tie.** No overall winner holds up |

## C1. Quote check

`scripts/quotes.mjs` takes every quoted text («…», "…", “…”, or backticks with a space) from the
Expected column of tables and from "Expected:" lines, in each run's cases. It looks for each quote
in the app's own text: the JS, HTML and JSON the running app serves (`scripts/crawl.mjs`), the
translation files Gitea has built in, the app sources for Juice Shop, Actual and RWA, the
strings in the binaries, and the string resources in the Android APKs. Matching ignores case. A
quote with numbers or `[n]` fields filled in counts if its word runs are found.

| | Quotes in expected results | Not found in the app | of which the ticket's wording |
|---|---|---|---|
| Plain (30 runs) | 153 | 54 (35%) | 51 (33% of all quotes) |
| ReconQA (30 runs) | 461 | 9 (2%) | 3 (under 1%) |

Hand check (`quotes-sample.json` in the lab, 2 rounds):
- First round: 18 of 20 plain misses were real; 9 of 10 ReconQA misses were script errors (test
  data the run typed, `[3]`-style input fields, broken fragments).
- The script was fixed for both arms: it now skips the test prefix, text the run typed in
  backticks, and fragments that start with punctuation. Then the check was repeated.
- All 9 ReconQA misses that remain were read:
  - 5 are on screen but not in the corpus: page titles with the lab's instance name, the
    browser's "Leave page" dialog, texts with dates or amounts filled in, and one typed value.
  - 3 are ticket text the run marked as from the ticket (one is an open question).
  - 1 is the single word "exactly".

Examples of plain's misses: "Incorrect email or password. Please try again" (the app says
"Invalid email or password."), "Enter a project title" (the app: "The project title cannot be
empty."), "A repository with this name already exists" (the app: "The repository name is already used.").

Per run: `quotes.csv`.

## C2. Second judge

All 12 judge prompts were run again with Opus. We compared the two judges item by item: each
criterion of each web and Android run, and each planted item and false-alarm count of each API
run (`scripts/judges.mjs`).

- 528 items, same verdict on 514 (97.3%).
- Recall is identical under both judges: plain 114/123, ReconQA 108/123.
- The 14 differences (`judge-diffs.json`) were settled by reading the reports:
  - rwa plain r2 AC7: the run says "not a confirmed disagreement", so not flagged (Opus).
  - vikunja ReconQA r2 AC1: the run lists "mismatch (low)" on a criterion that matches, so it is a
    false alarm (Opus).
  - gitea plain r1 AC1, shiori plain r2 AC1/2/5: these are in the run's disagreement list, so
    they are flagged (Sonnet). The Shiori report also calls them matches, two lines later.
  - api plain r1/r3: "GET by id returns an undocumented 401" is true, so not a false alarm.
  - Gitea API ReconQA r1–r3: "POST works without a login (spec says 401)". Each run hedged it as
    unverified, so Opus didn't count it. **We count it as a false alarm** anyway, because we built the
    tool and don't give it the benefit of the doubt. curl confirms the server answers 401.
  - The other 4 are open vs not mentioned, which changes no score.
- Result after the hand check: false alarms plain 14, ReconQA 9 (`results.resolved.csv`).

## C3. Findings beyond the ticket

`scripts/extras.mjs` draws a seeded sample of 20 per arm from the judge's "extra findings":
122 plain and 146 ReconQA in total. Each one was checked in the app:
- **API claims:** curl against the lab servers.
- **UI claims:** one headless Sonnet verifier per app, started on freshly reset app data. It got the
  claims without knowing which arm made them, and had to report what it saw.
- **Claims about what the ticket says:** read by hand.
- **Spot checks:** 3 verifier verdicts against the app's source (the Gitea name `maxlength`, RWA's
  required messages, and Notes' "Please name your note" toast).

| | Real | False | Not a finding (a note about the run) |
|---|---|---|---|
| Plain (20) | 14 (70%) | 1 | 5 |
| ReconQA (20) | 17 (85%) | 2 | 1 |

Real ReconQA findings in the sample include:
- Gitea quietly cuts a 119-character repository name to 100.
- Gitea saves "bad name!" as `bad-name-` with no warning.
- After any error, Shiori closes the form and loses what was typed.
- Shiori answers a malformed URL with "Unknown error occurred".
- The Loop habit row has 5 controls with no text or description.

The false ones:
- Both arms said Vikunja's colour "defaults to #000000". The field is really empty; #000000 is
  only the browser's colour picker fallback.
- ReconQA said Notes rejects an empty title "with no visible feedback". A toast says "Please name
  your note". The Android driver reads the screen through uiautomator, which can't see toasts.

All 40 rows: `extras-checked.csv`.

## C4. Ranges and the weight check

`scripts/ranges.mjs` resamples runs within each app and arm (10,000 times, seeded). It recomputes
the criteria that come from data and keeps the three judgement criteria (usefulness, safety,
setup) at their v1 scores. It reproduces v1's 81 vs 82 from the v1 results.

| | Plain | ReconQA |
|---|---|---|
| Recall | 93% (91–94%) | 88% (86–89%) |
| False alarms | 14 (9–20) | 9 (6–13) |
| Cost per run | $0.18 | $0.47 (2.5×) |
| Weighted total, real-finding rates 70% / 85% | 79.7 (78.2–81.2) | 84.6 (83.4–85.9) |
| Weighted total, least favourable rates (85% / 64%) | 85.9 | 82.6 |

- Moving 6 of the 100 weight points from "findings beyond the ticket" to cost flips the winner.
- With only the criteria that come from data (rescaled to 100), ReconQA leads 86.2 to 83.6 with
  the sampled rates, and plain leads 91.9 to 83.5 with the least favourable ones.
- Full output: `ranges.txt`.

## C6. Grounding

All 30 web and Android ReconQA runs pass `check-grounding`: every marked string is in the atlas.
That run includes the one whose atlas landed in `.reconqa/atlas`.

## What this changes in the report

- "Fewer false alarms" becomes "fewer false alarms on web apps (3 vs 12 over 24 runs)". On Android
  and APIs ReconQA had as many or more, the API ones all being a hedged claim about logins.
- "Real text" stays, now measured: under 1% of ReconQA's quoted expected texts are not app text,
  against about a third for plain.
- "More findings beyond the ticket" stays as a trend, with the real rates and the sample size.
- The overall verdict stays "a tie", now with ranges. Each arm wins different criteria. ReconQA
  wins accuracy and output, plain wins recall, cost and repeatability.

## Not covered yet

- Phase 3 replaces "data left behind / changed", which is still what each run says, with a
  database diff.
- C3's sample is small. Checking all 268 extra findings would settle the overall verdict but costs
  about $6 more.
