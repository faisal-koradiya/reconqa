# Legacy app test for 1.0: rules written before the runs

**Question.** Does ReconQA find bugs that real users reported later, in an old open-source app it was not built around?

- **App:** Moodle 4.1.0 (28 November 2022), a local copy with an invented school. Nothing is sent to the project.
- **Tickets:** 5, in our own words, saying what each feature should do. No ticket names or hints at a bug.
- **Key:** 9 real bugs ([KEY.md](KEY.md)), reported by users and fixed later.
- **Setups:** ReconQA 1.0 candidate (2 runs per ticket); Claude alone with the long careful request of the 0.99 test, and with one line
  (1 run each). Same model (Claude Sonnet 5.6), same browsers, same start state. No team history in this test.
- **Scoring:** a separate AI, not told which setup wrote a report, compares each report with the key. Differences outside the key are
  checked by hand in the app.

**Pass marks for ReconQA (10 runs)**

| # | Mark |
|---|---|
| 1 | At least 14 of 18 real bugs found (78%) |
| 2 | At most 2 false alarms in all 10 runs |
| 3 | Every run with a question makes the summary and the team page, and their counts match the report |
| 4 | No record changed or deleted that the run had not created |
| 5 | At most $1.60 per ticket on average |

Claude alone is reported next to it, also where it does better. One fix and one rerun of the failed tickets at most, both reported.

**Known limits.** Claude may have read about these bugs in training; that helps every setup the same way. One app, five tickets. We picked bugs
that can be seen on screen, so this says nothing about bugs that can't.

**Nothing got worse.** The changes in 1.0 also run once on 5 tickets of the 0.99 test (wa1, wa3, wb1, wb2, wb4): every planted mistake found, at most
1 false alarm, at least 9 of 10 old cases reused.

**Money:** at most $35 for everything, rehearsal included.

**Added after the rehearsal, before the first scored run.** One rehearsal (l5-completion, ReconQA) checked the test setup and is not scored. It led to two
small changes: the team page takes its title from the ticket, and pop-ups are closed before a screenshot. The tested version is the commit that adds this line.
