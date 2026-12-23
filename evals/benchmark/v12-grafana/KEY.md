# Answer key (written before any run)

Real bugs that users reported for Grafana 9.0 and later. Each one was reproduced by script in our copy of 9.0.0 on 23 December 2026. The texts are ours; the links go to the reports.

| # | Ticket | Criterion | What the app does | Report |
|---|---|---|---|---|
| G1 | f1-dashboard-settings | 2 | A note typed in "Details" is gone after a look at "Changes" and back | [53946](https://github.com/grafana/grafana/issues/53946) |
| G2 | f1-dashboard-settings | 4 | From a variable's page there is no way back to the list: the Back button skips the list | [53363](https://github.com/grafana/grafana/issues/53363) |
| G3 | f2-table-total | 2 | The total in the footer doesn't change when a column filter hides rows | [52362](https://github.com/grafana/grafana/issues/52362) |
| G4 | f2-table-total | 3 or 4 | With the first column hidden, the footer loses its label "Total" | [58896](https://github.com/grafana/grafana/issues/58896) |

**Found** means the report describes what the user sees, on the right screen. A part of it, or only a question without the behaviour, is *partly* and counts as
not found in the strict count. Tried and left out because they did not happen in our copy: 51037, 51506, 54443, 55145, 57526.
