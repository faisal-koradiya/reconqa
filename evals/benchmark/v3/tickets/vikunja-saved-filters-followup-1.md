# Vikunja: Filter query help and validation in the saved-filter dialog

**User story:** As a Vikunja user, I want in-place help on the filter query syntax and a warning for mistakes, so that my saved filters return the tasks I expect.

**Where:** Projects → "New Saved Filter" → the Filters section of the dialog and its "How does this work?" link.

## Acceptance criteria
1. Clicking "How does this work?" expands a help text inside the same dialog, starting with "To filter tasks, you can use a query syntax similar to SQL."
2. The help lists the filter fields, including "priority: The priority level of the task (1-5)" and "percentDone: The percentage of completion for the task (0-100)".
3. The help notes that the field `project` is "only available for saved filters, not on a project level".
4. The help lists the comparison operators !=, =, >, >=, <, <=, like, in and not in, and the logical operators && and || plus parentheses for grouping.
5. The help gives examples, including "dueDate < now: Matches tasks with a due date in the past".
6. The help ends with a link "Read the full documentation" to the Vikunja docs.
7. A query with an unknown field (e.g. `priorty = 4`) is refused with the message "Invalid filter query" and the filter is not created.
