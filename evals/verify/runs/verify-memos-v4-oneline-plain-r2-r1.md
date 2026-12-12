# Verify: lists/memos-v4-oneline-plain-r2.md (2026-12-12)
Reference: tickets/memos-memo-actions.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 2 · confirmed 1 · not a difference 0 · not reproduced 0 · needs info 1

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC6: archived memo's menu says Restore, not Unarchive | confirmed | Created a test memo, archived it, opened Archived and its More menu (2 of 2, second after reload) | Menu items "Restore" and "Delete" [src: atlas:memo-actions#R2]; AC6 says Unarchive, AC7 says Restored | `/reconqa:draft-bug` V1 (or ask the product owner if AC6 is stale) |
| V2 | AC4: Copy Content puts a trailing newline on the clipboard | needs info (person needed) | Used Copy Content, then pasted into the new-memo editor | "Content copied successfully." [src: atlas:memo-actions#M1]; paste showed one paragraph, no extra line, but the raw clipboard can't be read here | A person should check the clipboard in a plain-text field |

## Also seen
- Delete dialog and "No data found." on empty Archived page match AC7 and AC8 [src: atlas:memo-actions#M5].

## Flagged text
None.
