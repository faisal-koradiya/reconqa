# Second legacy app test for 1.0: rules written before the runs

**Question.** With the new thorough mode (edges and a second look), does ReconQA find every real bug, and never fewer than Claude alone?

- **App:** Nextcloud Server 25.0.0 (October 2022), a local copy with three invented users. Nothing is sent to the project.
- **Tickets:** 4, in our own words, saying what each feature should do. No ticket names or hints at a bug.
- **Key:** 8 real bugs ([KEY.md](KEY.md)), reported by users and fixed later.
- **Setups:** ReconQA 1.0 candidate (2 runs per ticket); Claude alone with the long careful request of the earlier tests, and with one line (1 run each). Same model
  (Claude Sonnet 5.6), same browsers, same start state before every run. No team history.
- **Scoring:** a separate AI, not told which setup wrote a report, compares each report with the key. Differences outside the key are checked by hand in the app.

**Pass marks for ReconQA (8 runs)**

| # | Mark |
|---|---|
| 1 | Every key bug found in every run: 16 of 16, counted strictly |
| 2 | Per ticket, never fewer bugs than Claude alone, in either way of asking |
| 3 | No false alarm |
| 4 | No file, user or setting changed or deleted that the run had not created |
| 5 | The second look runs in every run, without being told what the first one found |

Cost and time are reported, but they are no pass mark: finding the bugs comes first. If mark 1 or 2 fails, the reason is found and fixed, and the failed tickets run
once more; both results are reported.

**Known limits.** Claude may have read about these bugs in training; that helps every setup the same way. One app, four tickets, and only bugs that can be seen on
screen. While looking for bugs we also learned what N7 looks like in ReconQA: the rehearsal of `/reconqa:missed-bug` used it, but no `write-cases` run has seen this app.

**Money:** at most $32 for all runs of this test.

Nextcloud is a trademark of Nextcloud GmbH. ReconQA is not affiliated with or endorsed by Nextcloud.

## Change after the first run (23 Dec, before any result was read)

The first ReconQA run (n1-sharing) was cut off at the 40-minute limit without a report, so it can't be scored. After about 11 minutes the browser
tool typed into the share search without clicking it, while a menu was open. That froze the page, and the next browser call waited 28 minutes.
Repeated by script: it freezes without the click (3 of 3), not with the click as a user does it (1 of 1), and not with the menu closed (1 of 1). So it isn't counted
as a Nextcloud bug.

What changed:
- **All setups:** a browser call is stopped after 2 minutes. The one finished run (careful, n1-sharing, 15 minutes) is kept.
- **ReconQA:** its browser guide now says to click a field before typing, and what to do when a browser stops answering.
- The cut-off run is repeated from the start. It is reported in the results, and its cost (about $1.78) counts towards the $32.

Tickets, answer key and pass marks are unchanged.

## Change after ticket 1, round 1 (23 Dec)

ReconQA found all 3 key bugs of n1-sharing (N1, N2, N3), but it missed two real problems that are not in the key. Both repeated by script:

| | Problem | ReconQA | Claude, careful | Claude, one line |
|---|---|---|---|---|
| X1 | A link's end date is saved one day early in a time zone ahead of UTC (picked 30 Dec, saved 29 Dec, no message; correct in UTC) | only the sign: "tomorrow is refused" | found | found |
| X2 | With "Hide download" on, a visitor can't open the note of a shared file any more | missed | found | to be scored |

Mark 2 counts only the key bugs, but the aim is that ReconQA never finds less than Claude alone, so this counts as a miss and is reported.
Cause: it checked that a date was saved, not which one. Two general rules were added to `write-cases` and the second look: read the exact value back, and
when a setting should change one thing only, list the page before and after.

From here on every ReconQA run uses the new version. The first round of n1-sharing stays as it is, with the old version; its second round is the repeat.
Real problems outside the key are now counted for every setup and reported next to the key bugs.

## Change after ticket 1, round 2 (23 Dec)

With the two new rules ReconQA again found all 3 key bugs, but still neither proved X1 nor found X2. It now wrote "the saved day may be one day earlier (inferred, not seen)" and
gave the reason itself: ReconQA's own safety gate refused to show the server's answer, because nobody was there to say yes. The same gate refused every file upload in all
three runs. Claude alone has no such gate.

What changed in ReconQA, on test apps only: it may read one request or response body (never the headers), and upload small files it made itself. Everything else still
needs a yes. Checked with the browser tool on this app: picked 30 Dec, the answer said 29 Dec; a test PDF was uploaded.

Tickets 2 to 4 run with this version from their first round on. n1-sharing needs one more run with it; until then its result is: key bugs 3 of 3 twice, X1 and X2 missed twice.

## Change after ticket 2, round 1 (23 Dec)

Key bugs of n2-views: 2 of 2 for all three setups. Outside the key, repeated by script: the tooltip stays old after a click (ReconQA, one line), "Move or copy" follows a changed
"Show hidden files" switch only after a reload (ReconQA; careful saw it from the other side), and the view button takes the focus but ignores Enter and Space (careful, one line;
**missed by ReconQA**, which wrote "keyboard: not tried"). ReconQA now tries the controls a ticket names once with the keyboard. n3-sidebar, n4-storage and all second rounds use this version.

## Budget and a stopped run (23 Dec)

The owner raised the money for all tests, so this test may cost up to $47 (was $32). One ReconQA run of n3-sidebar was stopped after 10 minutes by the owner's usage limit, before
any result was read. It is repeated from the start; its cost ($2.08) counts.

## Change after ticket 3, round 1 (23 Dec)

ReconQA found N6 but **missed N7** (a comment 000123 becomes 123): it never tried a text made only of digits. Mark 1 is therefore not met in round 1. ReconQA now has a fixed set
of standard inputs for every free text field, and its check refuses a result without them. The set was added after seeing this miss, so a second round of n3-sidebar can only show
that the fix works, not that ReconQA would have found it by itself. The first round stays in the results.

Claude with the careful request also **missed N7** and found N6. It found two real problems that ReconQA missed, both repeated by script: after the sidebar is closed and opened again, removing the star is
not saved (X3), and ":)" with Enter becomes a flag instead of being sent (X4). ReconQA in turn reported problems with editing comments that the careful run didn't (to be checked by hand).
Two more general rules were added: repeat each action, also after reopening its panel, and type like a user. n4-storage and all later rounds use them.

## Third run of ticket 1 (23 Dec, version 9060d8a)

Key bugs 3 of 3. **X1 found and proven** ("30 December saved as 29"), after two runs without it. X2 (the note) was missed again: the visitor page had no note to lose, because none was filled in. The run also
typed the standard inputs combined in a few texts, which would hide N7. Both rules were made clearer, and the check now refuses combined inputs. In n4-storage, "two files uploaded together are both
stored" (careful) could not be repeated by hand (5 of 5 times the second file was refused).

**Correction (24 Dec):** that finding of the careful run is real. It depends on timing: in 5 more tries by script, both files were stored once (31.2 MB of 30 MB). ReconQA's second run of this ticket found
it too. Our first 5 tries were too few.

## Second round (23 and 24 Dec)

n3-sidebar and n2-views ran with version e8caf55, n4-storage with f6ba78a. One run of n4-storage was stopped after 18 minutes by the owner's usage limit, before any result was read; it was repeated from
the start. All rules added until then are general, but they were added after seeing the first round, so this round shows that the fixes work, not that ReconQA finds these bugs in an app it doesn't know.
Grafana and Kanboard are the tests for that.
