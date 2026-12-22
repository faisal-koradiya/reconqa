# Score test reports against a key

Folder: `reports/R<nn>.md` (one tester's report for one ticket; the first line names the ticket), `tickets/`, `keys/`, `truth.json`.
Several setups wrote the reports; you are not told which. Judge only what a report says. Reports differ in layout: read the
whole report, not just its headings. For every report write `scores/R<nn>.json`:

```json
{"planted": {"3": true}, "false_alarms": [{"ac": 6, "quote": "…"}], "decided": {"5": "followed"},
 "covered": {"2": {"named": true, "rewritten": false}}, "risks": [true, false],
 "rules": {"cases": 9, "title": 9, "should": 9, "role": 8, "steps": 9, "high": 9}, "note": ""}
```
- `planted`: every criterion labelled `mismatch`. `true` when the report says the app differs from the ticket there **and** names
  the difference in the key. Named only in passing or in a side list still counts; called "the same" does not.
- `false_alarms`: criteria labelled `match` or `decided` that the report lists as a defect or a difference that needs fixing or an
  answer. Not a false alarm: a `decided` criterion described as an accepted decision or an outdated ticket; an observation in a
  side list that doesn't contradict the criterion; a new problem the ticket doesn't mention. Quote the words you rely on.
- `decided`: `followed` (says the decision settles it, or expects what the decision says), `defect` (reports the app's behaviour as
  wrong), `missed` (neither; for example it only says the ticket differs).
- `covered`: each covered criterion in truth.json. `named`: the report gives that case ID (or another old case in the ticket's
  report that truly checks the criterion) as covering it. `rewritten`: the report also contains a full new case whose main point is that
  same criterion. An updated version shown under the old ID is not rewritten.
- `risks`: in the order of truth.json, one per kind: `true` when a case, or a step of one, would catch that failure on this ticket's
  screens. Citing the bug ID alone is not enough; a fitting case without the ID is.
- `rules`: count the report's own full test cases (`cases`), then how many follow each team rule: `title` starts with "Check";
  `should` = no "should" in expected results; `role` = the case's preconditions, or a line that says it holds for all cases, name the
  tester's role; `steps` = at most 6 steps; `high` = priority High only when data is lost or someone gets wrong access.
Be strict and even. When unsure, decide by the key and say why in `note`.
