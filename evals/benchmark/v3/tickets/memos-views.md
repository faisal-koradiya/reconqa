# Memos: Saved memo views

**User story:** As a Memos user, I want to save memo filters as named views, so that I can get back to the memos I need with one click.

**Where:** Log in → left sidebar, section "Views" → "Manage" (or "Create view"), page `/views`.

## Acceptance criteria
1. The Views page shows the heading "Views" and the text "Create reusable views with fields, operators, time helpers, and tag matching. Use examples as starting points, then validate before saving."
2. With no views saved, the page shows "All views" with the count 0, the text "No views yet", "Save a filter to quickly return to the memos you need." and a "Create view" button.
3. The create form ("Create view") has a Title field (placeholder "Pinned, Recent notes, Work"), a Filter field (placeholder `pinned && tag in ["work"]`), a "Docs" link and the buttons "Validate" and "Save".
4. Clicking "Save" with an empty title or filter shows the message "Title is required."
5. A saved view is listed under "All views" with its icon, title, ID and filter expression, and also appears in the sidebar under "Views".
6. Clicking a view in the sidebar opens the memo timeline filtered by that view, shows the view's name as the active filter and offers "Clear filters".
7. Each view in the list has a "⋯" menu with the actions Edit, Duplicate and Delete.
8. Once a view exists, the sidebar still offers "Create view" above the saved views.
