- **D1 (AC5):** The ticket says clicking a tag puts `tag:<tag name>` into the search field. When the field already holds a search, the app appends instead (`tag:qa-blue tag:qa-red`), so the field is not just `tag:<tag name>`. With an empty field it behaves as written.
- **D2 (AC5):** On a card with only one tag (qa-Beta, tag `qa-red`) clicking the tag does nothing. The ticket says clicking a tag on a card filters by it. Tags on the two-tag card (qa-Alpha) do work. I only saw this on a one-tag card, so I can't say whether the number of tags is the cause.
- **D3 (AC6):** The ticket says a "Show tags" icon opens the dialog. The icon is not in the toolbar when there are no bookmarks, and it stays missing after adding tagged bookmarks until the page is reloaded.
- **D4 (AC6, minor):** Tags show as `#qa-red(2)`, with the count in brackets directly after the name. The ticket only says "followed by the number". The tag text on the cards has no `#`.
- **D5 (AC7, minor, not in ticket):** The dialog stays open after choosing `(all tagged)`, `(all untagged)` or a tag, so the result list sits behind it.
- AC1, AC2, AC3 (apart from the `%2F` encoding of the address bar, which the ticket does not mention), AC4, AC7 (search text and results) and AC8 match the ticket.

