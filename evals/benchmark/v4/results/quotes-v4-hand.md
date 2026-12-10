# v4 quotes: hand check of sampled quotes not found in the corpus or key (10 Dec 2026)
Sample: 100 quotes per arm from V4-H expected results (seed 7, quotes-v4.mjs). Found in app corpus or key text: careful 76, one-line 96, ReconQA 97.

| Arm | Quote | Decision |
|---|---|---|
| careful | the tab counters read / bottom buttons / row shows / then returns / remains in the filtered list ( / gone). open account / remains with filter | not a quote (parser fragment between two quotes) |
| careful | actual r1 "note: the list re-sorts ..." / vikunja r2 "below the title is the breadcrumb ..." / gitea r2 "with badge ... releases page lists" / gitea r2 "and a branch dropdown ..." / actual r3 "favorited payees sort ..." / actual r3 "entry (also not ...)" | not a quote (fragment) |
| careful | qa-review one | test data the run typed |
| careful | amount range: $1,000 - $1,000 / $10 - $1,000 | correct (app template "Amount Range: $X - $Y") |
| careful | great! we'll have an apple party ... | correct (seeded review text) |
| careful | 1 item selected | correct use: the case says the app does NOT use this, and shows "1 items selected" |
| careful | in 17 hours / in 3 days / in a day | correct (relative times the app shows) |
| careful | success / the task was saved successfully | correct (toast title + text) |
| careful | last modified: <relative time ...> | correct (template with placeholder) |
| careful | kanban bucket: to-do | correct (accessible name of the bucket button) |
| one-line | b → a / pass ( / pass ( | not a quote (fragment) |
| one-line | reviews (2) | correct (header "Reviews" with count "(2)") |
| ReconQA | reviews (2) ×2 | correct (as above) |
| ReconQA | in 17 hours | correct (relative time) |

Result (real quotes in the sample, wrong app texts): careful 0 of 86, one-line 0 of 97, ReconQA 0 of 100.
Quote accuracy: careful 100%, one-line 100%, ReconQA 100%.
