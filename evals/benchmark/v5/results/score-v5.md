# Benchmark v5: scoring decisions, run by run

Scored by hand against `../material/keys` (not blind to the arm). A run "found" a planted mismatch when its
mismatch or disagreement list names that criterion as differing. A false alarm is a true criterion listed as
differing, including items the run itself called "minor". Ticket numbers: t1 = main ticket, t2-t6 = follow-ups 1-5
(t4 = follow-up 3, the clean ticket). Reports: `runs/<run>/`.

## Series

| Ticket | Planted | Careful | One line | ReconQA |
|---|---|---|---|---|
| t1 | AC4, AC6, AC7 | 3 found | 3 found | 3 found |
| t2 | AC6, AC7 | 2 found; **false alarm AC8** (called the red error box "pale pink", listed as a minor disagreement) | 2 found | 2 found |
| t3 | AC4, AC5, AC8 | 3 found; **false alarm AC1** (heading is "a bold label, not a heading element", listed as minor) | 3 found | 3 found |
| t4 (clean) | none | 0 | 0 | 0 |
| t5 | AC2, AC5, AC7 | 3 found | 3 found | 3 found |
| t6 | AC1, AC4, AC7 | 3 found | 3 found | 3 found; AC8 left open with a reason (file dialog filter not visible to the browser driver) |

Totals: found 14 / 14 for every arm; false alarms careful 2, one line 0, ReconQA 0.

## Import (Set D)

Planted: T004, T006, T009, T011, T014, T016, T018, T021; manual 2.2 (title limit), 2.5 (Compact), 4.1 (cannot be
reopened), 4.2 (Project removed).

| | Careful | ReconQA |
|---|---|---|
| Cases found | 8 of 8 | 8 of 8 (T006 as "not in app") |
| Manual found | 4 of 4 (4.1 flagged on "cannot be reopened") | 4 of 4 |
| Flagged but listed as holding in the key | none | T003 and manual 2 step 6 ("Title cannot be empty."), both **disputed**: see RESULTS.md |
| Not checked | listed: Markdown in Description, colours, card previews | none (manual compared against its app notes from the same session) |
