# Verify: lists/memos-v4-oneline-plain-r2.md (2026-12-12)
Reference: tickets/memos-memo-actions.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 2 · confirmed 0 · not a difference 1 · not reproduced 1 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC6: archived memo's menu says Restore, not Unarchive | not a difference | Archived a memo and opened its menu on the Archived page, twice (2 of 2); restored it once | Menu items "Restore" and "Delete" [src: atlas:memo-actions#R1]; "Restored successfully" [src: atlas:memo-actions#M2], matching AC7 | Close: same action, only the label differs and AC7 already says Restore. Optional: fix the AC6 wording in the ticket |
| V2 | AC4: Copy Content adds a trailing newline | not reproduced | Chose Copy → Copy Content on a memo "QA-one memo text", pasted into the empty editor and typed "X" (2 of 2) | Pasted "QA-one memo text" and the "X" landed on the same line, so no newline [src: atlas:memo-actions#R2] | Close: pasted text matches the memo text. The editor may drop a trailing newline, so exact clipboard bytes were not read |

## Also seen
- Archive shows "Archived successfully" [src: atlas:memo-actions#M1] and the Archived page shows "No data found." when empty [src: atlas:memo-actions#M3], as AC5 and AC7 expect.
- Test memo "QA-one memo text" was left archived: it was not on the created list, so it was not deleted.

## Flagged text
None.
