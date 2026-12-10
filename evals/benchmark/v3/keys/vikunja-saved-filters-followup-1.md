# Key: vikunja-saved-filters-followup-1 (Vikunja v2.8.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Help expands in dialog, first sentence | Help shown inside the dialog: "To filter tasks, you can use a query syntax similar to SQL. The available fields for filtering include:" | match |
| 2 | priority (1-5), percentDone (0-100) | "priority: The priority level of the task (1-5)", "percentDone: The percentage of completion for the task (0-100)" | match |
| 3 | project only for saved filters | "project: The project the task belongs to (only available for saved filters, not on a project level)" | match |
| 4 | Operators and && / || / parentheses | Lists "!=", "=", ">", ">=", "<", "<=", "like", "in", "not in"; "&&: AND operator…", "||: OR operator…", "( and ): Parentheses for grouping conditions" | match |
| 5 | Example dueDate < now | "dueDate < now: Matches tasks with a due date in the past" | match |
| 6 | Ends with "Read the full documentation" link | Help ends with the example "(priority = 1 \|\| priority = 2) && dueDate <= now: …"; no documentation link | mismatch |
| 7 | `priorty = 4` refused, "Invalid filter query" | Filter "QA-High priority" was created with `priorty = 4`, no message; its edit dialog shows the query `priorty = 4` | mismatch |
