# Memos: Filter examples and validation on the view form

**User story:** As a Memos user, I want examples and a validator next to the view form, so that I can write a correct filter expression without reading the docs.

**Where:** Sidebar → Views → Manage → "Create" (the "Create view" form and the "Expression examples" panel next to it).

## Acceptance criteria
1. Next to the form there is a panel "Expression examples"; one entry is "Untagged" with the expression `size(tags) == 0` and the text "Memos without any tags."
2. Clicking an example fills both fields: clicking "Pinned" sets Title to "Pinned" and Filter to `pinned`.
3. Under the Filter field the hint reads "Combine expressions with &&, ||, and !." followed by notes on time fields and tags.
4. "Validate" with a valid filter (e.g. `tag in ["qa"]`) shows the message "Filter expression looks valid".
5. "Validate" with an invalid filter (e.g. `pinned &&`) shows an error message starting with "Validate memo view filter: invalid filter:".
6. The error message closes by itself after a few seconds.
7. The "Supported fields" list at the end of the examples panel includes `has_due_date`.
8. The icon button left of the Title field opens a picker with the tabs "Icons" and "Emoji" and an icon search box; choosing an icon shows it on the button.
