# A real report, explained

This is what `/reconqa:write-cases` gave back for one ticket in our 0.99 test. The app is Gitea, a public
open-source app. The ticket is about a repository's settings page, and we hid mistakes in it on purpose. The team
history (old cases, bugs, decisions) is invented.

**[Open the full report](../evals/benchmark/v99/results/reports/wb1-repo-settings__reconqa-r1.md)** (167 lines, exactly as written).
The questions for the team are near the end, so here are the parts to look at first.

## 1. Questions for your team

Three places where the ticket and the app disagree. You can send these before running anything:

| Ticket says | App shows | Question |
|---|---|---|
| The dropdown offers every merge style, including «Manually merged» | Five styles; no «Manually merged» | Is it meant to be selectable as default? |
| "Delete branch after merge" is ticked on a new repository | Unticked | Which default is intended? |
| "The repository settings have been saved." | «The repository settings have been updated.» | Which wording is correct? |

## 2. Likely bugs it noticed on the way

- After switching pull requests off and saving, the default merge style changed by itself.
- A settings page opened earlier and saved unchanged turned releases on again, with no warning.
- The default merge style can be unticked and is still shown as the default.

## 3. What it did not write again

- Old case C4009 already checks one requirement: **reuse** it.
- Old case C3191 checks another, but one step is wrong now: **update** it. The report says which step and why.
- One line of the ticket is out of date: the team decided otherwise later (Decision 277), so it isn't reported as a bug.

## 4. The test cases

Ten cases with steps and expected results. Where the ticket and the app disagree, the case expects what the ticket
says and marks it, so nobody confirms a bug as correct:

> It is ticked (per ticket, currently fails: the app shows it unticked, mismatch row 2)

Text inside « » is copied exactly from the app.

## How good is it, really?

One report proves little. [The full results](../evals/benchmark/v99/RESULTS.md) cover 10 tickets, with the misses.
