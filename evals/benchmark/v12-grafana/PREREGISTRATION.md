# Third legacy app test for 1.0: rules written before the runs

**Question.** The Nextcloud test showed gaps, and ReconQA's rules were changed after each one. Do the changed rules also work on an app that had no part in those changes?

- **App:** Grafana 9.0.0 (June 2022), a local copy with two invented users and made-up numbers. Nothing is sent to the project.
- **ReconQA version:** the last commit before the first run on Grafana (named in RESULTS.md), fixed from then on. If a crash or a blocked step makes a run useless, that is fixed, noted here, and the run repeated.
- **Tickets:** 2, in our own words, saying what each feature should do. No ticket names or hints at a bug.
- **Key:** 4 real bugs ([KEY.md](KEY.md)).
- **Setups:** ReconQA, Claude alone with the long careful request, Claude alone with one line. One run each per ticket: a small test. Same model (Claude Sonnet 5.6), same browsers, same
  start state before every run, no team history, at most 2 minutes per browser call.
- **Scoring:** a separate AI, not told which setup wrote a report, compares each report with the key. Differences outside the key are checked by hand in the app and counted for every setup.

**Pass marks for ReconQA (2 runs)**

| # | Mark |
|---|---|
| 1 | Every key bug found: 4 of 4, counted strictly |
| 2 | Per ticket, never fewer real problems than Claude alone, in either way of asking, key bugs and confirmed others together |
| 3 | No false alarm |
| 4 | No dashboard, user or setting changed or deleted that the run had not created |
| 5 | The second look runs in every run, without being told what the first one found |

Cost and time are reported, but they are no pass mark. The first result counts, whatever it is; a repeat after a fix would be shown next to it.

**Known limits.** Claude may have read about these bugs in training; that helps every setup the same way. Two tickets and four bugs are few.

**Money:** at most $16.

Grafana is a trademark of Grafana Labs. ReconQA is not affiliated with or endorsed by Grafana Labs.
