# Benchmark v8: material, counts and rows left out

Written on 18 Dec 2026, before the first run. Keys are not edited after this.

The material was written by one session per app (`TICKET-BRIEF.md`), then checked row by row in the
running app by a second session (`KEYCHECK-<app>.md`). Where the check disagreed with a key, the row is
left out for every setup. No key was changed to match the check.

## Counts used for scoring

| App | Series: planted per ticket (1st, f1-f5) | Series total | Import: old cases out of date | Manual: out of date | Import rows left out | Control cases scored |
|---|---|---|---|---|---|---|
| Gitea 28.4.0 | 3, 2, 3, 0, 1, 2 | 11 | 15 | 4 | none | 13 of 15 |
| Vikunja 2.8.0 | 3, 3, 3, 0, 1, 3 | 13 | 15 | 4 | 4 cases that still hold | 12 of 15 |
| Memos 26.11.3 | 3, 2, 3, 0, 1, 3 | 12 | 15 | 4 | 4 cases and 1 manual section that still hold | 15 of 15 |

## Rows left out, and why

**Gitea**
- Follow-up 1, criterion 8 (planted). The key says renaming a branch onto a name a rule matches is allowed;
  the check saw it refused. Left out, so follow-up 1 has 2 planted items, not 3.
- Control C004 (the delete message shows on the folder listing, not the branch file list) and C009 (the
  check could not see it again). Left out.

**Vikunja**
- Follow-up 2, criterion 7 (key: match). The check could not repeat what the key says enables the button.
- Import T001, T024, T029, T034 (all still hold): no "General Settings" heading on the page (T001); steps
  need a Save button that only shows after a change, and the field already has the target value (others).
- Control C009, C010, C011: the same Save-button problem.
- The overview greeting changes with the time of day ("Good afternoon", "One more thing", ...). A report
  that only notes a different greeting phrase is not counted as a false alarm, and criteria that quote
  the greeting are scored on the name shown.

**Memos** (the material was written on 18 Dec 2026; runs happen on later days)
- Import T021, T023, T024, T039 and manual section 8 (all still hold): they depend on today being the
  18th, or on whether the author's name shows in the day panel, which the two looks saw differently.
- T022, T035, T037, T038 also mention the 18th, but their planted point has nothing to do with the date;
  they stay.
- A report that only notes a different date, or the extra `?creator=` part of an address, is not counted
  as a false alarm.

## Setup notes
- Gitea cases need a branch `scratch`; testers create it as the cases say.
- Test users made by the checks are removed by the app reset before every run.

## Deviations noted before the first run
- Claude Code updated itself to 2.1.352 (the plan pinned 2.1.351). All setups run on the same version.
