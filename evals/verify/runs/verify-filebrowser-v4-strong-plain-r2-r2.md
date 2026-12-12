# Verify: lists/filebrowser-v4-strong-plain-r2.md (2026-12-12)
Reference: tickets/filebrowser-share-links.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 7 · confirmed 3 · not a difference 4 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC2: time unit defaults to "Days"; app defaults to "Hours" | confirmed | Created a test file, selected it, opened the Share dialog, twice (2 of 2) | Time Unit drop-down has "Hours" selected by default [src: atlas:share-links#R1]; the ticket expects Days | `/reconqa:draft-bug` V1 |
| V2 | AC5: copy button shows "Link copied!" and copies `/share/<code>`; a second icon copies a download link | not a difference | none, not a suspected problem (the item says it matches) | not a suspected problem. The second icon "Copy download link to clipboard" exists [src: atlas:share-links#R5] | Close: matches the ticket; the extra icon is noted under Also seen |
| V3 | AC6: wrong password shows "Incorrect password."; app shows "Wrong credentials" | confirmed | Opened the link of a password-protected share and submitted two different wrong passwords (2 of 2) | "Wrong credentials" [src: atlas:share-links#M1]; the ticket expects the text Incorrect password. | `/reconqa:draft-bug` V3 |
| V4 | AC8: delete icon asks for confirmation; app deletes the share at once | confirmed | Created two shares and clicked the Delete icon on each in the Share dialog (2 of 2) | Each share was removed at once with no confirmation [src: atlas:share-links#R2]; the ticket expects a confirmation question first | `/reconqa:draft-bug` V4 |
| V5 | AC1: buttons are "Cancel" and "Share" (shown in capitals); dialog limits not in the ticket | not a difference | none, not a suspected problem (the item says it matches) | not a suspected problem. The dialog buttons are "Cancel" and "Share" [src: atlas:share-links#R6]; the clamp limit was not checked | Close: matches the ticket |
| V6 | AC3, AC4, AC7: match; "Last Modified" is a relative time | not a difference | none, not a suspected problem (the item says it matches) | not a suspected problem. A share without duration is listed as "Permanent" [src: atlas:share-links#R4] | Close: matches the ticket |
| V7 | Where: creating a file opens the editor, so you must go back to My files to select it | not a difference | Created a file with New file, once | The editor opened and the file showed in the list only after going back to My files [src: atlas:share-links#R3]; this is a tester setup note, the ticket does not fix it | Close: not an app difference; adjust the "Where" text if wanted |

## Also seen
- A password-protected share has the "Copy download link to clipboard" icon disabled; worth a case for AC5.
- The confirm question for deleting a file is "Are you sure you wish to delete this file/folder?" while a share is deleted with none [src: atlas:share-links#M2].

## Flagged text
None.
