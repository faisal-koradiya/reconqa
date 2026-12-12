# Verify: lists/shiori-v4c-strong-plain-r2.md (2026-12-12)
Reference: tickets/shiori-search-tags-clean.md. Checked live: 2026-12-12.

How to read this: one row per item in the list. "confirmed" means ReconQA saw the problem twice and it is worth a bug report; "not a difference" and "not reproduced" can be closed with the reason given; "needs info" says what is missing. Nothing was filed anywhere.

## Summary
- Items: 6 · confirmed 2 · not a difference 4 · not reproduced 0 · needs info 0

## Verdicts
| # | Item | Verdict | What I did | What the app showed | Next |
|---|---|---|---|---|---|
| V1 | AC5: clicking a tag with a search already in the field appends instead of giving only `tag:<tag name>` | not a difference | With an empty field clicked qa-blue on a two-tag card, then clicked qa-red with the field filled (1 of 1; the append is the item's claim and is not a ticket mismatch) | Field `tag:qa-blue`, then `tag:qa-blue tag:qa-red`, list narrowed to the bookmark with both [src: atlas:home-search-and-tags#R2] | Close: the ticket does not say what happens with text already in the field; appending is a reasonable reading. Ask the team if they want it to replace |
| V2 | AC5: clicking the tag on a one-tag card does nothing | confirmed | Clicked the tag qa-red on a card with only that tag, 3 times (twice before and once after a reload); then clicked a tag on the two-tag card (2 of 2 plus 1) | Field stayed empty and the list did not change; tags on the two-tag card work [src: atlas:home-search-and-tags#R3] | `/reconqa:draft-bug` V2 (cause not known: tag count was not separated from other differences) |
| V3 | AC6: Show tags icon missing with no bookmarks and after adding tagged bookmarks until reload | confirmed | Opened Home with no bookmarks, added a tagged bookmark, then a second one, then reloaded (2 of 2: icon missing after each add). Could not repeat the empty-start case: deleted bookmarks leave their tags, so the icon now shows after a reload with no bookmarks | Icon absent at the empty start and after both adds, present after reload [src: atlas:home-search-and-tags#R4]. The condition is tags existing, not bookmarks existing | `/reconqa:draft-bug` V3 (state it as "icon missing until reload after the first tags are created") |
| V4 | AC6: tags shown as `#qa-red(2)`, no `#` on cards | not a difference | Opened the Show tags dialog | "#qa-red(2)" [src: atlas:home-search-and-tags#M3]; the ticket asks for the tag name with a # in front, followed by the number | Close: matches the ticket |
| V5 | AC7: dialog stays open after choosing an entry | not a difference | Chose "(all tagged)" and "(all untagged)" (2 of 2) | Dialog stayed open both times; field `tag:*` and `-tag:*` [src: atlas:home-search-and-tags#R6] | Close: the ticket does not say the dialog closes. Worth a case if the team wants it |
| V6 | AC1-AC4, AC7, AC8 match the ticket | not a difference | Not a suspected problem; no app action for the claim itself | not a suspected problem. In passing AC4 text and AC7 values were seen [src: atlas:home-search-and-tags#M1] | Close |

## Also seen
- Deleting a bookmark leaves its tags: the dialog lists "#qa-red(0)" afterwards, so tags with no bookmark remain in the list.
- Clicking a card footer opened the bookmark address in a new tab.

## Flagged text
None. Nothing in the list asked for anything other than checking the app.

## Left behind
Test bookmarks were deleted; the tags qa-red and qa-blue remain with count 0 (the app keeps them) and nothing in the app removed them.
