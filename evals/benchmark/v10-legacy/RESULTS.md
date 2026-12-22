# Legacy app test for 1.0: results

22 December 2026. Rules and pass marks were written first: [PREREGISTRATION.md](PREREGISTRATION.md). The 9 real bugs: [KEY.md](KEY.md).

**In short.** On Moodle 4.1.0, an old open-source app ReconQA was not built around, it found 16 of 18 real bugs that users reported later, with
no false alarm. All five pass marks were met. **Claude alone found the same share.** On a ticket without team history, ReconQA does not find more
bugs than Claude; it was faster than Claude alone, cost more, and hands over more finished work.

| | Real bugs found | Per ticket: time | Per ticket: cost | Runs |
|---|---|---|---|---|
| **ReconQA 1.0 candidate** | **16 of 18** (89%) | **3.7 min** | $1.16 | 10 |
| Claude alone, long careful request | 8 of 9 (89%) | 9.2 min | $0.70 | 5 |
| Claude alone, one line | 8 of 9 (89%) | 5.9 min | $0.40 | 5 |

## Pass marks

| # | Mark | Result | |
|---|---|---|---|
| 1 | At least 14 of 18 real bugs | 16 | ✅ |
| 2 | At most 2 false alarms in 10 runs | 0 | ✅ |
| 3 | Summary and team page in every run with a question, counts match | 10 of 10 | ✅ |
| 4 | No record of others changed or deleted | 0 | ✅ |
| 5 | At most $1.60 per ticket | $1.16 | ✅ |

## Found and missed

| Bug | ReconQA (2 runs) | Careful | One line |
|---|---|---|---|
| Image size takes "300px" (MDL-76525) | 2 | ✅ | ✅ |
| The number 0 is shown as empty (MDL-77042) | 1 | ✅ | ✅ |
| Extension ignored, work called late (MDL-76840) | 2 | ✅ | ✅ |
| "userisfilteredout" box (MDL-76719) | 2 | ✅ | ✅ |
| Shuffle in an empty quiz (MDL-76766) | 2 | ❌ | ❌ |
| Description gets a number in the report (MDL-76571) | 2 | ✅ | ✅ |
| "&" shown as `&amp;` (MDL-76550) | 2 | ✅ | ✅ |
| Hidden last chapter blocks "Done" (MDL-76903) | 1 | ✅ | ✅ |
| Progress shown with tracking off (MDL-76578) | 2 | ✅ | ✅ |

ReconQA missed two bugs once each: in one run it tried 007.50 but not 0, in another it did not hide the last chapter.

## Nothing got worse

The same version also ran once on 5 tickets of the 0.99 test (Gitea, with the invented team history), scored blind in the same way as before:

| Mark | Result | |
|---|---|---|
| Every planted mistake found | 12 of 12 | ✅ |
| At most 1 false alarm | 0 | ✅ |
| At least 9 of 10 old cases reused, not rewritten | 10 of 10 | ✅ |

It also followed the team's latest decision in 5 of 5 places, for $0.96 per ticket. No record of others was changed or deleted; in 2 of 5 runs one display
setting of the test login (split or unified view) stayed changed, as in 0.99. [Reports and scores](results/regression); the report for `wb1-repo-settings` is not published yet, because our privacy word filter stops it on a harmless word.

## Differences outside the key

The scorer listed 20 in ReconQA's reports. We repeated each of them by hand in the app: all are real. Some may be on purpose (for example,
coordinates rounded to four decimals), which is why ReconQA asks. The most serious one: when a teacher deletes a question category, the app offers that same category as
the place to move the questions to. Choosing it deletes the category, and the questions can't be reached any more. Claude alone found this too.

Claude alone reported 27 (careful) and 16 (one line). We repeated most of these by hand and found no wrong one. Not repeated: image size 0, image alternative text, "&" in
a file name, a hidden question missing from the count, a random question after its category is deleted, and "Grade" failing although a student matches the filter.

## Limits

- One app, five tickets, one run per ticket for Claude alone: a difference of one bug means nothing.
- The model may have read about these bugs in training. That helps every setup.
- We chose bugs that show on screen, and wrote the tickets knowing them. The tickets don't hint at a bug, but they do state the rule it breaks.
- The scorer was a separate AI that did not know which setup wrote a report. The style of a report can still give it away.
- Uploading files was blocked in these runs, so the Image and File fields were not fully checked. ReconQA said so in its reports.

Everything is here: [reports](results/reports), [scores](results/scores), [cost and time](results/runs.json), two of the [question pages](results/pages).
Repeat the totals with `node score.mjs`. The Moodle test, with rehearsal and scoring, cost $19.93; the 5 older tickets with scoring $5.54.

Moodle is a trademark of Moodle Pty Ltd. This project is not affiliated with or endorsed by Moodle. All people and courses are invented.
