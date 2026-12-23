# Scoring task

You compare test reports with an answer key. You are not told who wrote a report. Judge each report alone and only by what it says.

- `tickets/<name>.md`: the ticket the writer had. `KEY.md`: the real bugs in the app, by ticket.
- `reports/Rnn.md`: one report each; its first line names the ticket.

For each report write `scores/Rnn.json`:

```json
{"ticket": "x1-name",
 "found": {"X1": {"hit": "yes", "quote": "short quote"}, "X2": {"hit": "no", "quote": ""}},
 "extra": [{"claim": "one sentence: what the report says the app does wrong", "quote": "short quote"}]}
```

- `found` has one entry per bug that the KEY lists for this ticket, with the KEY's number. `hit` is `yes` only if the report says the app behaves **in the way the key describes** (its own
  words are fine), `partly` if it describes only a part or a neighbouring effect, else `no`. A test case that would find it, without saying the app does it wrong today, is `no`. So is an open question
  or something "not checked". The same behaviour reported outside the list of mismatches still counts.
- `extra` lists every other statement that the app does something wrong, loses something, gives a wrong or missing message, or does not do what the ticket says, also small ones and ones under
  "also seen" or "other observations". One entry per behaviour. Leave out suggestions, open questions, things not checked, and neutral descriptions. Don't decide whether it is true; list it.
- Read every report to the end before you score it. Write valid JSON only.
