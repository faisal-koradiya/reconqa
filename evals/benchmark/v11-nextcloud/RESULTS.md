# Nextcloud 25.0.0: results

Run on 23 and 24 December 2026. Rules and every change on the way: [PREREGISTRATION.md](PREREGISTRATION.md), key: [KEY.md](KEY.md), what the blind scorer wrote: [scores.json](scores.json).

**This was our learning test.** ReconQA was improved after almost every ticket, so round 1 mixes several versions, and the last runs show only that the fixes work. For a test with fixed rules on apps ReconQA
didn't know, see [Grafana](../v12-grafana/RESULTS.md) and [Kanboard](../v13-kanboard/RESULTS.md).

| Four tickets together | ReconQA, round 1 | Claude alone, careful request | Claude alone, one-line request | ReconQA, last runs (after the fixes) |
|---|---|---|---|---|
| Known bugs found, of 8 | 7 | 7 | 5, and 1 partly | 8 |
| Other problems, confirmed by hand | 11 | **13** | 10 | 15 |
| Time per ticket | 20.1 min | 15.4 min | **10.6 min** | 18.7 min |
| Cost per ticket | $3.97 | $0.95 | **$0.69** | $3.99 |

**In round 1 ReconQA was not better than a careful request to Claude alone.** It missed one known bug (N7: a comment `000123` becomes `123`; both others missed it too), and it found fewer of the other problems.
Finding out why was the most useful part of the whole test.

## Pass marks

| # | Mark | Result |
|---|---|---|
| 1 | Every key bug found in every run: 16 of 16 | **Not met**: 15 of 16. N7 was missed in round 1 |
| 2 | Per ticket, never fewer key bugs than Claude alone | Met |
| 3 | No false alarm | None among the problems we checked; smaller remarks were not all checked |
| 4 | Nothing changed or deleted that the run had not created | Met. In one run three other files changed: those were ours, from a hand check at the same time |
| 5 | The second look runs in every run and isn't told what the first found | Met |

Mark 1 counts the first two runs of each ticket. The first ticket ran three times; its third run found all 3 too.

## Problems beyond the key

Checked by script on a copy of the app. A problem with the same cause as a known bug isn't listed.

| Problem | ReconQA, round 1 | Careful | One line | ReconQA, last runs |
|---|---|---|---|---|
| A link's end date is saved one day early (time zones ahead of UTC) | no | yes | yes | yes |
| "Hide download" also takes the note to the visitor away | no | yes | no | **no** |
| The tooltip keeps the old text after a click | yes | no | yes | yes |
| Enter does nothing on the view button | no | yes | yes | yes |
| "Move or copy" ignores a changed "Show hidden files" switch until a reload | yes | yes | no | no |
| "Show hidden files" is lost if the page is reloaded at once | no | no | no | yes |
| "Select all" also counts hidden files | no | no | no | yes |
| A new comment shows `&amp;` for `&` until a reload | yes | yes | yes | yes |
| A typed `&lt;` becomes `<` | yes | yes | yes | yes |
| Editing a comment to a text with `&` is never saved | yes | no | yes | yes |
| Editing a comment drops `<b>` without a word | yes | no | no | yes |
| A deleted comment comes back if the page is reloaded at once | yes | yes | yes | yes |
| More than 1000 characters: refused without naming the limit | yes | yes | yes | yes |
| Unsent text moves on to the next file you select | yes | no | no | yes |
| Only the newest 20 comments can be reached | no | no | no | yes |
| The star isn't saved after closing and reopening the sidebar | no | yes | no | **no** |
| `:)` and Enter becomes a flag and isn't sent | no | yes | no | **no** |
| Restoring a deleted file goes over the storage limit | yes | yes | yes | yes |
| Restoring an old version goes over the limit | no | no | yes | **no** |
| Two files uploaded together go over the limit (depends on timing, 1 of 5 tries) | no | yes | no | yes |
| Full storage: the text editor blames the internet connection | yes | yes | no | no |

## What ReconQA learned here

Each of these became a general rule in ReconQA, and where possible a check that refuses the result without it:
read the exact saved value back, compare a page before and after a switch, try the controls with the keyboard, save unusual values one by one (`000123`, `true`, `<b>`), and repeat an action after closing
and reopening. Even so, six problems in the table were not found in the last runs.

## Limits

- One run per ticket for Claude alone. The last ReconQA runs had more chances: their rules were written after we had read the earlier reports, including those of Claude alone.
- The known bugs were scored blind. The other problems were checked by the same person and AI that build ReconQA, and we checked what ReconQA reported more completely than small remarks of any setup.
- Three ReconQA runs were cut off without a report (once by a frozen browser, twice by our usage limit) and repeated from the start: about $7 more.
- Our own project; the model may know these bugs from training, which helps all setups the same way.

ReconQA is not affiliated with or endorsed by Nextcloud.
