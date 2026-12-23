# Fourth legacy app test for 1.0: rules written before the runs

**Question.** After the Nextcloud and Grafana tests ReconQA got more rules (several items at once, standard inputs one by one, two people editing one record). Does it find all known bugs in one more app that had no part in those changes?

- **App:** Kanboard 1.2.22 (February 2022), a local copy with two invented users and one small project. Nothing is sent to the project.
- **ReconQA version:** e8caf55, fixed for this test. If a crash or a blocked step makes a run useless, that is fixed, noted here, and the run repeated.
- **Tickets:** 2, in our own words, saying what each feature should do. No ticket hints at a bug. The second user works in German; all setups are told so.
- **Key:** 4 real bugs ([KEY.md](KEY.md)). They were chosen because they happen in our copy, before any run, and knowing ReconQA's rules: K3 (a name that is a number) is the kind of thing its standard inputs try.
  That can favour ReconQA, so K3 is also reported on its own.
- **Setups:** ReconQA, Claude alone with the long careful request, Claude alone with one line. One run each per ticket: a small test. Same model (Claude Sonnet 5.6), same browsers, same
  start state before every run, no team history, at most 2 minutes per browser call.
- **Scoring:** a separate AI, not told which setup wrote a report, compares each report with the key. Differences outside the key are checked by hand in the app and counted for every setup.

**Pass marks for ReconQA (2 runs)**

| # | Mark |
|---|---|
| 1 | Every key bug found: 4 of 4, counted strictly |
| 2 | Per ticket, never fewer real problems than Claude alone, in either way of asking, key bugs and confirmed others together |
| 3 | No false alarm |
| 4 | No record, user or setting changed or deleted that the run had not created |
| 5 | The second look runs in every run, without being told what the first one found |

Cost and time are reported, but they are no pass mark. The first result counts, whatever it is; a repeat after a fix would be shown next to it.

**Known limits.** Claude may have read about these bugs in training; that helps every setup the same way. Two tickets and four bugs are few.

**Money:** at most $16.

ReconQA is not affiliated with or endorsed by the Kanboard project.
