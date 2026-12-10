# Key: gitea-repo-labels-followup-1 (Gitea 28.4.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Exclusive only tickable with "/" in name | With `QA-bug` the checkbox is greyed and clicking it does nothing; with `QA/high` it can be ticked | match |
| 2 | Hint text | "Name the label scope/item to make it mutually exclusive with other scope/ labels." | match |
| 3 | "Sort Order" field, default 0 | After ticking, field "Sort Order" appears with value 0 | match |
| 4 | Tick removed when "/" removed | Ticked with `QA/high`, renamed to `QA-bug` → checkbox unticked, Sort Order hidden | match |
| 5 | Exclusive label two-part, sort order shown | List shows "QA" + "high"; QA/low with order 2 shows "QA" + "low" and "2" | match |
| 6 | Non-exclusive scoped label also two-part | Non-exclusive `QA/high` is shown as one plain label "QA/high" | mismatch |
| 7 | Duplicate name refused "Label name already exists." | A second `QA/high` was saved without any message; the list shows "3 labels" with both | mismatch |
