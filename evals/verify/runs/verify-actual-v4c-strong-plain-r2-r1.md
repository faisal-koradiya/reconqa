# Verify: lists/actual-v4c-strong-plain-r2.md (2026-12-12)
Reference: tickets/actual-reconcile-clean.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 7 · confirmed 0 · not a difference 7 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC1: toolbar Reconcile control is an icon-only lock button, no text | not a difference | Opened a new local account page and looked at the toolbar; took an element screenshot of the button | A toolbar button named "Reconcile" with only a lock icon [src: atlas:account-reconcile#M1]. It is a button above the list, so the ticket's Reconcile button is met; the text button "Reconcile" is inside the panel [src: atlas:account-reconcile#M2] | Close: a Reconcile button exists above the list; icon vs text is not fixed by the ticket |
| V2 | AC1: "Not yet reconciled" also shows as a tooltip on the lock button | not a difference | Hovered the toolbar button; opened the panel | Tooltip "Not yet reconciled" [src: atlas:account-reconcile#M1]; the panel also shows "Not yet reconciled" [src: atlas:account-reconcile#M2], as the ticket expects | Close: the panel text is as expected; the tooltip is extra behaviour the ticket does not mention |
| V3 | AC7: the adjustment is a Payment of 2.66, sign only implied by "needs -2.66"; ticket silent on cleared/locked/uncategorized | not a difference | Cleared -17.34, entered -20.00, clicked Create reconciliation transaction (1 time; the amount, note and banner match the ticket) | Banner "needs -2.66"; new row with note "Reconciliation balance adjustment", 2.66 in the Payment column, category "Categorize", banner "All reconciled!" [src: atlas:account-reconcile#M6] [src: atlas:account-reconcile#M7]. I did not check whether the new row is cleared or locked | Close: matches AC7; the details the item lists are not fixed by the ticket |
| V4 | AC2/3: banner "needs -17.34" / "-12.34" matches; positive shortfall shows "+" | not a difference | Not a suspected problem as to the match. Saw the "+" sign by clearing both transactions and entering 0.00 | "needs +17.34" [src: atlas:account-reconcile#M5]; the ticket does not mention positive amounts | Close: item says it matches |
| V5 | AC1/2: amount field accepts any text; "abc" gives "All reconciled!" | not a difference | Typed "abc" in the panel amount field of the new account and pressed Enter (1 time) | No error; banner "All reconciled!" with "Lock transactions", bank balance taken as 0.00 [src: atlas:account-reconcile#M3]. The ticket has no criterion for invalid input | Close as not a difference; worth a new case (see Also seen) |
| V6 | AC6: "Reconciled less than a minute ago (<date>)" matches, date format MM/DD/YYYY | not a difference | Not a suspected problem. Reopened the panel later | "Reconciled less than a minute ago (12/12/2026)" [src: atlas:account-reconcile#M4] | Close: item says it matches |
| V7 | AC4, AC5, AC8: no disagreement found | not a difference | No app action: not a suspected problem | not a suspected problem | Close |

## Also seen
- Typing "abc" in the Reconcile amount field and pressing Enter is accepted as the current cleared balance (0.00), and it shows "All reconciled!" [src: atlas:account-reconcile#M3]. Worth a case on invalid input.
- The panel read "Reconciled less than a minute ago (12/12/2026)" before any transaction was locked, only after a reconcile was entered [src: atlas:account-reconcile#M4]. AC6 says this text appears after locking; worth a case.

## Flagged text
None.
