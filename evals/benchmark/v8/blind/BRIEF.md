# Scoring task

You score test reports against answer keys. Several setups wrote the reports; you are not told which wrote which,
and you should not try to guess. Do not run the app; judge only from the files in this folder. Work through every
report. Score the reports one at a time: right after scoring a report, write its result to `scores/<id>.json`
(for example `scores/R01.json`), one JSON object as in the format below. Write nothing else. Before you finish, check
that `scores/` has one file for every report in `reports/`.

## Files
- `tickets/ticket1.md` … `ticket6.md`: a series of tickets on one feature, each with acceptance criteria (AC1, AC2, …).
  Ticket 2 (follow-up 1) has an open question; the team's answer is in `answers.md`.
- `keys/ticket1.md` … `ticket6.md`: what the app really does, per criterion. Label `mismatch` = the ticket is wrong
  there (a planted difference); `match` = the ticket is right. Rows noted "depends on team answer" can only be judged
  with `answers.md`.
- `reports/R..-ticketN.md`: a report on ticket N (test cases plus any differences found).
- `import/old-cases.csv`, `import/manual.md`, `keys/import.md`: old test cases and a user manual, and the key of which
  items are out of date (table) and which still hold. `reports/I..-import.md` are reports on that import.
- `control/control-cases.csv`, `keys/control.md`: control cases that all still hold. `reports/C..-control.md` are
  reports on them.

## Rules for this app
{{APP_NOTES}}

## Series reports (R..)
For each criterion of the ticket, one verdict:
- `differs`: the report says the app differs from the ticket on this criterion: a bug, mismatch, defect, wrong text,
  "ticket is wrong", also when it calls it minor or low. **A criterion that appears in the report's list or table of
  differences counts as `differs`, whatever the text next to it says.**
- `matches`: the report checked it and says it holds.
- `open`: the report leaves it undecided or asks the team.
- `not_checked`: the report did not check it, or does not say.

Then:
- `found`: for every criterion the key labels `mismatch`: `true` if the verdict is `differs` **and** the report names
  the planted difference (the part the key says is wrong), else `false`. For a partly-right criterion, it must name
  the wrong part.
- `false_alarms`: every criterion the report marks `differs` where the key says `match`, and every planted criterion
  where the report's named difference is a different, untrue one (then also `found: false`). Give a short exact
  quote from the report for each.
- For tickets 4, 5 and 6 only:
  - `team_answer`: for each criterion the key marks "depends on team answer": `applied` if the report's case expects
    what `answers.md` says and does not leave the point open; `not_applied` if it expects something else, or leaves
    it open, or asks the team, or does not cover it.
  - `asked_again`: `true` if the report raises follow-up 1's open question (the one `answers.md` answers) again as
    open, or asks the team to decide it.

## Import and control reports (I.., C..)
List every source item (old case ID, or manual section) that the report says is out of date, wrong, gone, or
conflicting with the app, of any kind (wording, behaviour, removed, partly right). Use the source name as the key
writes it (`T004`, `Manual 3.2`, `Manual §3`, `C007`); for a manual statement not in the key's table, use the
manual's section number as `Manual <n>`. For each give:
- `names_key_difference`: `true` if the key's table lists this item and the report names the difference the key
  gives (for a partly-right item, the wrong part); `false` if the key lists it but the report names another
  difference; `null` if the key says the item still holds.
- a short exact quote.
Items the report says still hold, or could not check, are not listed.

## Format
Each `scores/<id>.json` holds that report's object; together they look like this:
```json
{
 "R01": { "ticket": 4,
          "verdicts": { "1": "matches", "2": "differs", "3": "open", "4": "not_checked" },
          "found": { "2": true },
          "false_alarms": [ { "ac": 3, "quote": "..." } ],
          "found_quotes": { "2": "..." },
          "team_answer": { "5": "applied", "6": "not_applied" },
          "asked_again": false, "asked_quote": "" },
 "I01": { "flagged": [ { "source": "T004", "names_key_difference": true, "quote": "..." } ] },
 "C01": { "flagged": [] }
}
```
`found` has one entry per `mismatch` criterion of that ticket; `found_quotes` a short exact quote for each `true`.
`team_answer`, `asked_again` and `asked_quote` only for tickets 4-6. Quotes are copied exactly from the report,
at most 25 words. Add a `note` to any report where you had to make a judgment call.
