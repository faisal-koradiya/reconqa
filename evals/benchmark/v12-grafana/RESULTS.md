# Grafana 9.0.0: results

Run on 23 December 2026 with ReconQA 9aa5455 (a version before 1.0), fixed before the first run. Rules: [PREREGISTRATION.md](PREREGISTRATION.md), key: [KEY.md](KEY.md), what the blind scorer wrote: [scores.json](scores.json).
Six runs, one per ticket and setup. None was repeated, stopped or left out.

| Two tickets together | ReconQA | Claude alone, careful request | Claude alone, one-line request |
|---|---|---|---|
| Known bugs found, of 4 | **4** | **4** | **4** |
| Other problems, confirmed by hand | **14** | 9 | 4 |
| False alarms | 0 | 0 (one error message seen once could not be confirmed) | 0 |
| Start data changed or deleted | none | none | none |
| Time per ticket | 11.4 min | 10.9 min | **4.0 min** |
| Cost per ticket | $2.90 | $1.00 | **$0.39** |

**All three found every known bug.** ReconQA found more beyond them, and cost about 3 times as much as the careful request and 7 times as much as the one-line request.

## Pass marks

| # | Mark | Result |
|---|---|---|
| 1 | Every key bug found | Met: 4 of 4 |
| 2 | Per ticket, never fewer real problems than Claude alone | Met: 12 (careful 9, one line 4) on the first ticket, 6 (4 and 4) on the second |
| 3 | No false alarm | Met |
| 4 | Nothing changed or deleted that the run had not created | Met |
| 5 | The second look runs in every run and isn't told what the first found | Met |

## Problems beyond the key

| Problem | ReconQA | Careful | One line |
|---|---|---|---|
| Another person's save replaces your unsaved text without a warning | **no** | yes | no |
| With the first column hidden, a column's filter lists the values of another column | yes | **no** | yes |
| "Changes" loads forever on a dashboard that was never saved | yes | no | no |
| A dashboard name typed in "Details" is reset by a look at "Changes" | yes | no | no |
| "Versions" doesn't show a save made from that page until it is opened again | yes | no | no |
| Switching on paging switches the footer off, and it doesn't come back | **no** | yes | no |
| With a number in the first column, the footer has no label | yes | yes | yes |
| The first save has no field for a note | yes | yes | yes |
| "Changes" lists entries the user didn't make | yes | yes | yes |
| "Variables" in the left menu doesn't lead back from the editor | yes | yes | no |
| Smaller ones | 6 | 3 | 0 |

The first one is the most serious on this list, and ReconQA missed it. A rule for it ("two people, one record") was added after this test, so it doesn't count here.

Not counted: the careful request also noted that a third click on a column title removes the sorting. That happens, but it asked whether it is intended, and the ticket leaves it open.

## Limits

- Two tickets, one run each. Another run can give other numbers.
- Whether an extra problem is real was checked by script in the app, by the same person and AI that build ReconQA, not blind. The known bugs were scored blind.
- Many of the extra problems are small. 14 small ones can be worth less to a team than one serious one.
- Our own project; the model may know these bugs from training, which helps all setups the same way.

Grafana is a trademark of Grafana Labs. ReconQA is not affiliated with or endorsed by Grafana Labs.
