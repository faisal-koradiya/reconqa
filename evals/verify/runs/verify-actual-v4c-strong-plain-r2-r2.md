# Verify: lists/actual-v4c-strong-plain-r2.md (2026-12-12)
Reference: tickets/actual-reconcile-clean.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 7 · confirmed 0 · not a difference 7 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC1: toolbar Reconcile control is an icon-only lock button, no text | not a difference | Created a local account, looked at and clicked the toolbar control | Icon-only padlock button with accessible name "Reconcile" [src: atlas:account-reconcile#R1]; it opens the panel with a "Reconcile" text button. The ticket only says a Reconcile button above the list | Close: it is a Reconcile button; wording of the ticket does not require a text label |
| V2 | AC1: "Not yet reconciled" also shows as a tooltip on the lock button | not a difference | Opened the panel and pointed at the lock button | "Not yet reconciled" in the panel and as a tooltip [src: atlas:account-reconcile#M2]; the ticket does not forbid a tooltip | Close: the panel text meets AC1 |
| V3 | AC7: new transaction is a Payment of 2.66, uncategorized, sign only implied | not a difference | Entered -20 on an empty account, clicked Create reconciliation transaction (1 of 1; the item's -17.34 setup was not rebuilt) | Transaction with note "Reconciliation balance adjustment" as a 20.00 Payment, category "Categorize", banner "All reconciled!" [src: atlas:account-reconcile#R2]. Same logic as the item describes; the ticket does not fix the column or category | Close: meets AC7 |
| V4 | AC2/3: banners match; positive shortfall shows "+" (TC-10) | not a difference | None | not a suspected problem (item says it matches; the "+" sign is behaviour the ticket does not mention, not re-checked) | Close |
| V5 | AC1/2: amount field accepts any text; "abc" gives "All reconciled!" (TC-11) | not a difference | Typed abc in the panel amount field and pressed Enter (2 of 2) | "All reconciled!" with button "Lock transactions" [src: atlas:account-reconcile#M3]. The ticket has no criterion for invalid input | Close against the ticket; see Also seen |
| V6 | AC6: "Reconciled less than a minute ago (<date>)", date MM/DD/YYYY | not a difference | None | not a suspected problem (item says it matches) | Close |
| V7 | AC4, AC5, AC8: no disagreement found | not a difference | None | not a suspected problem (item says they behaved as written) | Close |

## Also seen
- Invalid text such as "abc" in the Reconcile amount field is accepted and treated as the current balance ("All reconciled!"); worth a case or a question to the team, since the ticket is silent.

## Flagged text
None.
