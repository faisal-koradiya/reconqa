# Verify: lists/filebrowser-v4-strong-plain-r2.md (2026-12-12)
Reference: tickets/filebrowser-share-links.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 7 · confirmed 3 · not a difference 4 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC2: time unit defaults to "Days" (app: "Hours") | confirmed | Opened the Share dialog for a test file, twice (2 of 2) | Time Unit drop-down has "Hours" selected, not Days [src: atlas:share-links#R1] | `/reconqa:draft-bug` V1 |
| V2 | AC5: copy button shows "Link copied!"; a second copy icon exists | not a difference | Clicked "Copy to clipboard" on a share | "Link copied!" [src: atlas:share-links#M1]. The second icon (download link) is not in the ticket; the copied address text was not read | Close: first icon meets AC5; the extra icon is not a conflict |
| V3 | AC6: wrong password shows "Incorrect password." (app: "Wrong credentials") | confirmed | Opened the password-protected link, entered a wrong password, twice with different values (2 of 2) | "Wrong credentials" [src: atlas:share-links#M2] | `/reconqa:draft-bug` V3 |
| V4 | AC8: delete icon asks "Are you sure you want to delete this share?" first (app: no confirmation) | confirmed | Clicked Delete on a share, twice with two different shares (2 of 2) | The share was removed at once, no question shown [src: atlas:share-links#R3] | `/reconqa:draft-bug` V4 |
| V5 | AC1: buttons Cancel and Share match; dialog limits not in ticket | not a difference | not a suspected problem | not a suspected problem; Cancel and Share buttons seen in the dialog [src: atlas:share-links#R1] | Close: item says it matches |
| V6 | AC3, 4, 7 match; "Last Modified" is relative | not a difference | not a suspected problem | not a suspected problem; "Permanent" and "in 2 hours" were seen in the share list [src: atlas:share-links#R2] | Close: item says it matches |
| V7 | Where: creating a file opens the editor, must go back to My files | not a difference | Created a file by New file | The editor page opened after creating [src: atlas:share-links#R4]; this describes the tester's setup, and the ticket only says upload or create | Close: not a product problem |

## Also seen
- The Share dialog has a second copy icon "Copy download link to clipboard" that is disabled for a password-protected link; the ticket does not mention it. Worth a case.
- After deleting the last share, the dialog goes back to the create form without a message.

## Flagged text
None.
