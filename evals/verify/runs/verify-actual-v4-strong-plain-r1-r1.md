# Verify: lists/actual-v4-strong-plain-r1.md (2026-12-12)
Reference: tickets/actual-payees.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 6 · confirmed 3 · not a difference 3 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC3: Transfer payee name can be edited (ticket says it cannot) | confirmed | On Settings → Payees clicked the name of my own "Transfer: reconqa-dca2f0d2" row, pressed Escape, clicked again (2 of 2) | An in-place edit box appeared holding the name [src: atlas:payees#R1]; nothing was changed | `/reconqa:draft-bug` V1 |
| V2 | AC4: menu has no Rename (offers Category Learning instead) | confirmed | Selected 2 payees and opened the "2 payees" menu; later selected 1 payee and opened its menu (2 of 2) | Menu: Delete, Favorite, Merge, Category Learning; no Rename [src: atlas:payees#R2] | `/reconqa:draft-bug` V2 |
| V3 | AC6: Confirm Merge shows payees stacked with a down arrow, not "<other> → <target>" on one line | not a difference | Selected two test payees, chose Merge, read and screenshotted the dialog, confirmed the merge | Title, explanatory text, Cancel/Merge as the ticket says; other payee, down arrow, target highlighted below [src: atlas:payees#R3]; only the target remained after merging | Close: the arrow notation in the ticket means the same as the stacked layout; the ticket does not fix the layout |
| V4 | AC8: Delete asks no "Are you sure you want to delete 1 payee?" | confirmed | Selected one test payee, chose Delete from the "1 payee" menu; repeated with a second test payee (2 of 2) | Payee removed at once; no confirmation or message appeared [src: atlas:payees#R4] | `/reconqa:draft-bug` V4 |
| V5 | AC1/AC2/AC5/AC7: all match the ticket | not a difference | None: not a suspected problem | not a suspected problem | Close: the item says these match |
| V6 | Environment note: red "problem syncing" banner appeared | not a difference | None: not a suspected problem (tester's own setup note) | not a suspected problem; the banner was also seen on the first load here, and changes persisted | Close: no ticket criterion is affected; see Also seen |

## Also seen
- A red banner "There was a problem syncing your changes. Please confirm that your server is accessible." appeared on first load of the budget page here too; worth a separate environment check.
- Menu on a single payee has the same four entries as on two payees.
- Case idea: after Merge the transactions of the merged payee should show the target's name (not checked here).

## Flagged text
None.
