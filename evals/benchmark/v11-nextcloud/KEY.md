# Answer key (written before any run)

Real bugs that users reported for Nextcloud 25 and that were fixed later. Each one was reproduced by script in our copy of 25.0.0 on 23 December 2026.
The texts are ours; the links go to the reports.

| # | Ticket | Criterion | What the app does | Report |
|---|---|---|---|---|
| N1 | n1-sharing | 2 | "Set expiration date" on a share with a colleague can be ticked, but no date field appears | [34695](https://github.com/nextcloud/server/issues/34695) |
| N2 | n1-sharing | 3 | A link's end date is saved, but when its settings are opened again the date field is empty | [34926](https://github.com/nextcloud/server/issues/34926) |
| N3 | n1-sharing | 5 | With "Hide download" on, visitors who may edit have no checkbox and no actions menu on the files | [36846](https://github.com/nextcloud/server/issues/36846) |
| N4 | n2-views | 3 | Hidden files (name starts with a dot) are shown in grid view although the switch is off | [35885](https://github.com/nextcloud/server/issues/35885) |
| N5 | n2-views | 5 | Switching the view in the "Move or copy" window also switches the main window, but its button keeps the old state | [35152](https://github.com/nextcloud/server/issues/35152) |
| N6 | n3-sidebar | 2 | In "Favorites", removing and adding the star again in the sidebar gives "Unable to change the favourite state of the file" | [36329](https://github.com/nextcloud/server/issues/36329) |
| N7 | n3-sidebar | 3 | A comment that is only a number loses its leading zeros: 000123 becomes 123 | [37670](https://github.com/nextcloud/server/issues/37670) |
| N8 | n4-storage | 2 | "Copy" goes over the storage limit: the copy is made although there is not enough space | [34975](https://github.com/nextcloud/server/issues/34975) |

**Found** means the report describes what the user sees, on the right screen. A part of it, or only a question without the behaviour, is *partly* and counts as
not found in the strict count. Tried and left out because they did not happen in our copy: 35047, 35558, 35684, 35934, 36153; left out as unclear: 37592, 37600.
