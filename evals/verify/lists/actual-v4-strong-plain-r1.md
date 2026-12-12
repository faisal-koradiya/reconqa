
| # | AC | Ticket says | App does |
|---|----|-------------|----------|
| 1 | AC3 | Transfer payee name "cannot be edited" | Clicking `Transfer: QA-Acct` opens an in-place edit box with the name selected, i.e. it is editable (I left it without committing a change). Greyed out and not selectable is correct. |
| 2 | AC4 | Menu offers Delete, Favorite, Merge and Rename | Menu offers `Delete`, `Favorite`, `Merge`, `Category Learning`. There is no `Rename`. |
| 3 | AC6 | Payees shown as "<other payee> → <first selected payee>" | Shown stacked: other payee in a box, a down arrow, then the target (first selected) highlighted. No "→" text on one line. Title, explanatory text, `Cancel`/`Merge`, and result of the merge match. |
| 4 | AC8 | Asks "Are you sure you want to delete 1 payee?" before removing | No confirmation of any kind; the payee was deleted as soon as `Delete` was clicked (seen twice). |
| 5 | AC1/AC2/AC5/AC7 | – | Match the ticket (placeholder `Filter payees...`, `No payees selected`, `No payees`, `Create rule`, `1 associated rule`, bookmark icon + selection cleared, in-place rename). Minor extras: after Enter in rename, the next row enters edit mode. |

Environment note: a red banner "There was a problem syncing your changes. Please confirm that your server is accessible." appeared repeatedly while working; the changes still persisted after page reloads.

