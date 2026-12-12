# Verify: lists/shiori-v4c-strong-plain-r2.md (2026-12-12)
Reference: tickets/shiori-search-tags-clean.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 6 · confirmed 2 · not a difference 4 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC5: clicking a tag with a search already in the field appends instead of giving just `tag:<tag name>` | not a difference | Created two tagged test bookmarks. With `tag:reconqa-red` in the field, clicked the tag reconqa-blue; after a reload clicked reconqa-blue, then reconqa-red (2 of 2) | The field became `tag:reconqa-red tag:reconqa-blue`, and `tag:reconqa-blue tag:reconqa-red` the second time [src: atlas:home-search-and-tags#R3]. With an empty field the field holds only `tag:<name>` [src: atlas:home-search-and-tags#R2] | Close: AC5 does not say what happens when the field already has a search; appending is behaviour the ticket does not fix. Worth a question to the team |
| V2 | AC5: clicking the tag on a one-tag card does nothing | confirmed | Clicked the tag reconqa-red on the card with only that tag, once before and once after a page reload (2 of 2) | Nothing happened: search field stayed empty and the address bar did not change [src: atlas:home-search-and-tags#R4]. The same tag on the two-tag card sets the search [src: atlas:home-search-and-tags#R2] | `/reconqa:draft-bug` V2 |
| V3 | AC6: Show tags icon missing with no bookmarks and after adding tagged bookmarks until reload | confirmed | Opened Home with no bookmarks, then added two tagged bookmarks and looked at the toolbar after each; then reloaded (2 of 2) | No Show tags icon in the toolbar before the reload, in either state; it appeared after a reload [src: atlas:home-search-and-tags#R1] | `/reconqa:draft-bug` V3 |
| V4 | AC6 (minor): tag shown as `#qa-red(2)`, cards show no `#` | not a difference | Opened Show tags dialog (2 of 2: before and after a reload of the list) | The dialog lists tags as "#reconqa-red(2)" [src: atlas:home-search-and-tags#R6]. AC6 asks for a hash and the tag name followed by the number; brackets are not fixed by the ticket, and the ticket does not ask for `#` on cards | Close: matches AC6 |
| V5 | AC7 (minor, not in ticket): dialog stays open after choosing an option | not a difference | Opened the dialog and chose "(all tagged)", then "(all untagged)" (2 of 2) | The dialog stayed open both times, the search changed to `tag:*` and `-tag:*` [src: atlas:home-search-and-tags#R5] | Close: AC7 only fixes the search text and results; closing is not mentioned. Also seen below |
| V6 | AC1-AC4, AC7, AC8 match the ticket (%2F encoding aside) | not a difference | None | not a suspected problem | Close: the item only says things match |

## Also seen
- The dialog staying open after a choice hides the result list behind it (V5); worth a case if the team wants the dialog to close.
- Appending a tag when the field already has a search (V1) is worth a case once the team states the expected behaviour.
- Not isolated: whether V2 depends on the number of tags on the card.

## Flagged text
None. No item contained command-like text.
