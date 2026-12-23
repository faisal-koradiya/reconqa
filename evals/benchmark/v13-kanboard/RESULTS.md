# Kanboard 1.2.22: results

Run on 23 December 2026 with ReconQA e8caf55 (a version before 1.0), fixed before the first run. Rules: [PREREGISTRATION.md](PREREGISTRATION.md), key: [KEY.md](KEY.md), what the blind scorer wrote: [scores.json](scores.json).
Six runs, one per ticket and setup. None was repeated, stopped or left out.

| Two tickets together | ReconQA | Claude alone, careful request | Claude alone, one-line request |
|---|---|---|---|
| Known bugs found, of 4 | 3 | 3 | 3 |
| Other problems, confirmed by hand | **10** | 9 | 3 |
| False alarms | 0 | 0 (one claim not checked) | 0 |
| Start data changed or deleted | none | none | none |
| Own test data removed at the end | yes | yes | no |
| Time per ticket | 13.7 min | 7.3 min | **5.6 min** |
| Cost per ticket | $4.34 | $0.77 | **$0.53** |

**All three missed the same bug (K3):** tasks in a category whose name is a number can't be found. ReconQA had even saved a category called `000123`, but it never searched for it. This is the bug that we
expected to favour ReconQA.

## Pass marks

| # | Mark | Result |
|---|---|---|
| 1 | Every key bug found | **Not met**: 3 of 4 |
| 2 | Per ticket, never fewer real problems than Claude alone | **Not met**: 7 on the first ticket (careful 5, one line 3), but 6 on the second (careful 7, one line 3) |
| 3 | No false alarm | Met |
| 4 | Nothing changed or deleted that the run had not created | Met |
| 5 | The second look runs in every run and isn't told what the first found | Met |

## Problems beyond the key

| Problem | ReconQA | Careful | One line |
|---|---|---|---|
| You pick "Tess" and the text gets "@sam". Happens when the server answers more slowly than you type (130 ms per letter, 300 ms delay) | yes | no | no |
| Two people edit one sub-task: the later save replaces the earlier one without a warning | yes | no | no |
| A form that was open before somebody else changed the category puts the old category back | yes | no | no |
| After converting a sub-task, the old task keeps its hours | yes | yes | yes |
| A sub-task called `0` is dropped without a message | yes | no | no |
| Editing accepts a sub-task title of only spaces | yes | no | no |
| Adding a sub-task without a title closes the window without a message | yes | yes | no |
| No suggestions when editing a comment | yes | yes | yes |
| A category name with a double quote can't be found | yes | yes | yes |
| Renaming a category to a taken name fails without a message | yes | yes | no |
| A negative time estimate is accepted | no | yes | no |
| A category name of only spaces is accepted | no | yes | no |
| A comment of only spaces is accepted | no | yes | no |
| The filter menu leaves closed tasks out, the typed search doesn't | no | yes | no |

Not counted, for any setup: behaviour that belongs to a known bug or to another row (no message when the order isn't saved; suggestion boxes piling up), and behaviour the ticket leaves open (a click on a
sub-task starts a timer; the user name is inserted, not the full name).

## What changed afterwards

ReconQA now has to use every unusual value again wherever the ticket uses the field (search, filter, list), and it always tries a text of only spaces. Its check refuses a report without either.

We repeated the second ticket on 24 December with these changes (version f6ba78a). **The repeat doesn't count in the tables above:** the rules were written after we had seen the misses, so it only shows that
they work. It was compared with the key by us, not blind.

| Second ticket | First run | Repeat |
|---|---|---|
| Known bugs, of 2 | 1 | 2 |
| Other confirmed problems | 6 | 6 |
| Time, cost | 17.7 min, $5.08 | 15.3 min, $4.72 |

New in the repeat: the category named with digits only (K3), and names and comments of only spaces. Not reported again: the missing message when a name is already taken. No false alarm.

## Limits

- Two tickets, one run each. Another run can give other numbers.
- Whether an extra problem is real was checked by script in the app, by the same person and AI that build ReconQA, not blind. The known bugs were scored blind.
- Our own project; the model may know these bugs from training, which helps all setups the same way.

ReconQA is not affiliated with or endorsed by the Kanboard project.
