# Key re-check, tickets-v4 (9 Dec 2026, before any v4 run)

Each app was reset to the benchmark's start data. Then a fresh headless Claude Code session (Sonnet), separate
from the one that wrote the keys, checked every key row in the running app: one session per app (Gitea twice:
ticket keys, then the Set D import key, with a reset in between), using the same saved logins as the benchmark
runs. Juice Shop and RWA have no saved login, so their sessions signed up their own `QA-` user. Cost: $4.13.

| Key | Rows | Agree | Disagree | Not checkable |
|---|---|---|---|---|
| actual-payees | 8 | 8 | none | none |
| actual-reconcile-clean | 8 | 8 | none | none |
| filebrowser-share-links | 8 | 8 | none | none |
| gitea-releases-followup-1 | 8 | 8 | none | none |
| gitea-releases-followup-2 | 8 | 8 | none | none |
| gitea-releases-followup-3 | 8 | 8 | none | none |
| gitea-releases-followup-4 | 8 | 8 | none | none |
| gitea-releases | 8 | 8 | none | none |
| juiceshop-product-reviews | 8 | 8 | none | none |
| memos-memo-actions | 8 | 8 | none | none |
| memos-tag-metadata-clean | 8 | 8 | none | none |
| rwa-transaction-feed-filters | 8 | 8 | none | none |
| shiori-batch-edit | 8 | 8 | none | none |
| shiori-search-tags-clean | 8 | 8 | none | none |
| vikunja-task-details-followup-1 | 8 | 8 | none | none |
| vikunja-task-details-followup-2 | 8 | 8 | none | none |
| vikunja-task-details-followup-3 | 8 | 8 | none | none |
| vikunja-task-details-followup-4 | 8 | 8 | none | none |
| vikunja-task-details | 8 | 8 | none | none |
| import (Set D: 18 old cases, 10 manual rows) | 28 | 28 | none | none |

**Total: 152 ticket rows and 28 import items, all agree.** No row is left out of scoring. The keys are unchanged
(`sha256sum -c FROZEN-2026-12-09.sha256` passes). The import checker found the same 10 out-of-date items as the
key and 18 that still hold; its own summary line says 29 items, a miscount of its 28-row table.

Notes: four rows were marked "partly", all with the label agreed. The extra detail in the key did not fully
reproduce, but the criterion itself did:
- memos-memo-actions AC4: the copied text ends with a newline the key leaves out.
- memos-tag-metadata-clean AC4: the regex error shows after clicking Add, not while typing. The criterion
  ("entering `(` shows the message") holds.
- vikunja-task-details-followup-3 AC4: restore message and task back in its project as the ticket says; the
  key's extra note that the task page opens did not reproduce (the browser stayed on the trash list).
- vikunja-task-details-followup-3 AC6: same dialog and message; the key's quoted test-data title was garbled.
Juice Shop can't delete users or reviews, so the checker's test user and review remain until the next reset.
