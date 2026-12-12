# Verify: lists/memos-v4c-strong-plain-r1.md (2026-12-12)
Reference: tickets/memos-tag-metadata-clean.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 7 · confirmed 0 · not a difference 7 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC4: invalid-pattern message appears only after clicking Add, not while typing | not a difference | Typed "(" and then "[" in the pattern field, looked, then clicked Add (2 of 2) | No message while typing and Add enabled [src: atlas:tags-settings#A1]; after Add: "Invalid or unsafe regex pattern." [src: atlas:tags-settings#A2]. Same text as the ticket; the ticket doesn't say when it appears | Close: wording is as expected, timing is not fixed by the ticket |
| V2 | AC7: tag background is a translucent tint, not the solid chosen colour | not a difference | Added a rule with #ff0000, saved, created a memo with the tag, took an element screenshot | Tag shows a light red tint with dark text, not solid red [src: atlas:tags-settings#A9] | Close: a tint of the chosen colour is a background in that colour; ask the product owner if solid red was meant |
| V3 | AC5: rule with no colour shows a disabled "Default" button instead of a hex code; add-form colour resets to #ffffff | not a difference | Added a rule with #ff0000 and one with the default colour (2 of 2) | "#ff0000" on the coloured rule, "Default" (disabled) on the other [src: atlas:tags-settings#A6]; colour field back to #ffffff after Add [src: atlas:tags-settings#A5] | Close: ticket gives the hex code as an example and does not cover rules without a colour |
| V4 | AC2: Clear is disabled until a colour is chosen (not in ticket) | not a difference | Looked at the add form before and after setting #ff0000 (2 of 2) | Clear disabled at #ffffff, enabled after colour set [src: atlas:tags-settings#A4] | Close: behaviour the ticket doesn't mention |
| V5 | AC3: matches; Add also disabled for whitespace-only input | not a difference | Typed three spaces in the pattern field | Add stays disabled [src: atlas:tags-settings#A3]. Item is not a suspected problem | Close: not a suspected problem |
| V6 | Not in ticket: "Tag already exists." for duplicates; case-sensitive | not a difference | Added the same pattern again; added the same pattern in upper case | "Tag already exists." for the exact duplicate; the upper-case variant was accepted [src: atlas:tags-settings#A7] | Close: behaviour the ticket doesn't mention; worth a case |
| V7 | Setup notes: used /setting#tags and lowercase `qa-`; AC1, AC6, AC8 match | not a difference | None needed | Not a suspected problem. I used the same URL and test-data names myself | Close: not a suspected problem |

## Also seen
- Duplicate pattern shows "Tag already exists." and patterns differing only in case are both allowed (worth a case).
- Invalid-pattern error shows only after Add, not while typing (worth a case).
- Rule count changed from "0 memos" to "1 memos" after a memo with the tag was created (AC7 count part matches) [src: atlas:tags-settings#A8].

## Flagged text
None.
