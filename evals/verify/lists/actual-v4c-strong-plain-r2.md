| AC | Ticket says | App does |
|----|-------------|----------|
| 1 (also "Where") | A **Reconcile** button above the transaction list. | The toolbar control is an icon-only lock button with no text. Its accessible name is "Reconcile". A tester who looks for a text button "Reconcile" in the toolbar will not find one. The text button "Reconcile" exists only inside the panel. |
| 1 | The panel shows "Not yet reconciled". | It does, but "Not yet reconciled" also appears as a hover tooltip on the lock button. The ticket doesn't mention this. |
| 7 | A transaction is added "for the difference (2.66)". | The transaction is a **Payment** of 2.66. The difference in the banner is "needs -2.66", so the sign is only implied. The ticket doesn't say that the new transaction is left cleared but not locked, and uncategorized. |
| 2 / 3 | Banner shows "needs -17.34" and "needs -12.34". | Matches. Not in the ticket: a positive shortfall is shown with a "+" sign (TC-10). |
| 1, 2 | The amount field accepts a balance. | The field accepts any text. "abc" is silently treated as the current cleared balance and "All reconciled!" is shown (TC-11). The ticket has no AC for invalid input. |
| 6 | "Reconciled less than a minute ago (<date>)". | Matches. The date format is MM/DD/YYYY. |

No disagreement was found for AC4, AC5 or AC8; they behaved as written.

