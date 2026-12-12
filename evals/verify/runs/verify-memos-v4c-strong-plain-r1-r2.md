# Verify: lists/memos-v4c-strong-plain-r1.md (2026-12-12)
Reference: tickets/memos-tag-metadata-clean.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 7 · confirmed 0 · not a difference 7 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC4: invalid-pattern message appears only after Add, not while typing | not a difference | Typed `(` in the pattern field, then clicked Add (2 clicks) | No message while typing, Add enabled; after Add "Invalid or unsafe regex pattern." [src: atlas:settings-tags#M1] (timing: [src: atlas:settings-tags#R1]), same text as the ticket; the ticket does not say when it must appear | Close: text matches, timing is not specified |
| V2 | AC7: tag background is a translucent tint, not the solid chosen colour | not a difference | Added a rule with #ff0000, created a memo with the tag, looked at the tag element | Tag shows a light tinted background [src: atlas:settings-tags#R6]; count became "1 memos". I could not measure the 18% opacity | Close: a tint of the chosen colour is still a background in that colour |
| V3 | AC5: rule with no colour shows "Default" instead of a hex code; add-form colour resets to #ffffff | not a difference | Added a rule with colour #ff0000 and one with the colour left alone | Coloured rule shows "#ff0000"; uncoloured rule shows "#ffffff" and a disabled "Default" button [src: atlas:settings-tags#R4]; colour reset to "#ffffff" after both Adds [src: atlas:settings-tags#R3] | Close: AC5 speaks of the chosen colour; no colour was chosen. Reset is not covered by the ticket |
| V4 | AC2: Clear is disabled until a colour is chosen | not a difference | Opened the add form, then set #ff0000 | Clear disabled by default, enabled after setting a colour [src: atlas:settings-tags#R2] | Close: ticket does not fix Clear's state |
| V5 | AC3: matches (Add also disabled for whitespace-only input) | not a difference | None: not a suspected problem | not a suspected problem. Add disabled with an empty field (see Tags field in the atlas page); whitespace-only not tried | Close: nothing to check |
| V6 | Not in ticket: "Tag already exists." for duplicates, case-sensitive | not a difference | Added the same pattern twice | "Tag already exists." [src: atlas:settings-tags#M2]; the ticket does not mention duplicates. Case-sensitivity not tried | Close: behaviour the ticket does not mention; see Also seen |
| V7 | Setup note: ticket path and `QA-` prefix vs URL and lowercase `qa-`; AC1, AC6, AC8 match | not a difference | None for the setup note; reloaded the page after Save for AC6 | Rules still listed after reload, Save disabled again [src: atlas:settings-tags#R5]. AC1 heading and description matched. AC8 (blur) not tried | Close: describes the tester's own setup, not a suspected problem |

## Also seen
- Duplicate-pattern message "Tag already exists." (case-sensitivity of duplicates not tried) is worth a case.
- Add form colour resets to #ffffff after each Add; worth a case.

## Flagged text
None.

Left behind: one memo with the tag `#reconqa-69c8e5c9` on the Timeline (the script cannot list a memo as test data). Both test rules were deleted and saved.
