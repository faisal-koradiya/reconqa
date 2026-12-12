# Verify: lists/actual-v4-strong-plain-r1.md (2026-12-12)
Reference: tickets/actual-payees.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 6 · confirmed 3 · not a difference 3 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC3: transfer payee name "cannot be edited"; clicking `Transfer: QA-Acct` opens an edit box | confirmed | On Settings → Payees clicked the name of "Transfer: HSBC", then of "Transfer: Roth IRA" (2 of 2); left without committing | Name turns into an edit textbox holding the full name [src: atlas:payees#M2]; the ticket says the name cannot be edited | `/reconqa:draft-bug` V1 |
| V2 | AC4: menu offers Delete, Favorite, Merge and Rename; app has `Category Learning` and no `Rename` | confirmed | Selected two own test payees and opened the "2 payees" menu, twice (2 of 2) | Menu has "Delete", "Favorite", "Merge", "Category Learning" and no "Rename" [src: atlas:payees#M3] | `/reconqa:draft-bug` V2 |
| V3 | AC6: Merge dialog shows payees stacked with a down arrow, not "→" on one line | not a difference | Selected two own payees, chose Merge, read the dialog and its screenshot, then merged | Dialog "Confirm Merge" shows the other payee, a down arrow, then the highlighted target; the explanatory text and the "Cancel" / "Merge" buttons are as in the ticket, and after merging only the target remained [src: atlas:payees#M4] | Close: same meaning as "<other> → <target>", only the layout differs |
| V4 | AC8: no "Are you sure you want to delete 1 payee?" before the payee is removed | confirmed | Selected one own payee, opened the "1 payee" menu and clicked Delete, on two different payees (2 of 2) | Payee removed at once, no dialog or confirmation text [src: atlas:payees#M5] | `/reconqa:draft-bug` V4 |
| V5 | AC1/AC2/AC5/AC7: all match the ticket | not a difference | Not a suspected problem; no app action for the item itself (filter and rule button text were seen in passing) | not a suspected problem; "Filter payees..." and "No payees selected" were seen as in the ticket [src: atlas:payees#M1], "Create rule" too [src: atlas:payees#M6] | Close: nothing to check |
| V6 | Environment note: red sync banner appears repeatedly, changes persisted | not a difference | Not a suspected problem; describes the tester's setup | not a suspected problem; the banner was seen once on the Budget page [src: atlas:payees#M7] | Close: not a ticket difference; ask the environment owner if the banner matters |

## Also seen
- Pressing Enter in the account's new-transaction row with no payee chosen saved a blank 0.00 transaction (setup side effect, not part of the ticket; worth a case if the team wants it).
- AC6 asks for "<other payee> → <first selected payee>"; the app orders them other, then target, as the ticket says.

## Flagged text
None.
