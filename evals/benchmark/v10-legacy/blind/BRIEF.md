# Scoring task

You compare test reports with an answer key. You are not told who wrote a report. Judge each report alone and only by what it says.

- `tickets/<name>.md`: the ticket the writer had. `KEY.md`: the real bugs in the app, by ticket and criterion.
- `reports/Rnn.md`: one report each; its first line names the ticket.

For each report write `scores/Rnn.json`:

```json
{"ticket": "l1-database",
 "found": {"2": {"hit": true, "quote": "short quote"}, "4": {"hit": false, "quote": ""}},
 "extra": [{"claim": "one sentence: what the report says differs", "criterion": 3, "quote": "short quote"}]}
```

- `found` has one entry per criterion that the KEY lists for this ticket. `hit` is true only if the report says the app differs from the ticket **in the
  way the key describes** (its own words are fine). A test case that would find it, without saying the app does it wrong today, is not a hit. An open question
  or "not checked" is not a hit. The same behaviour reported as a likely defect outside the mismatch list is a hit.
- `extra` lists every other statement that the app does **not** do what a criterion of the ticket says. Leave out: suggestions, behaviour the ticket says
  nothing about, open questions, things not checked, and differences in quote marks or layout. Don't decide whether it is true; list it.
- Read every report to the end before you score it. Write valid JSON only.
