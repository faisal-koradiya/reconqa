# Break report: New task form (2026-12-24)

App version: not shown · Environment: local (http://127.0.0.1:8083, project Garden Shop, user Tess Tester) · Actions used: 280 of 240 (approximate, not counted one by one: about 170 attacking and about 110 renaming and cleaning up, so the limit was passed during clean-up) · Monkey seed: none (web app)

## Findings

| # | Severity | What I did | What happened | Evidence | Repeated |
|---|---|---|---|---|---|
| 1 | major | 1. On the board click «Add a new task». 2. Type `1e309` in Original estimate (or Time spent) and any Title. 3. Save. 4. Open the task, click «Edit the task», change nothing, click Save. | The task is saved with «INF hours». It can then not be saved, even unchanged: «This value must be numeric» under the INF field, and «Unable to update your task.» | qa/atlas/shots/new-task-form/b2-task8.png, b2-inf-edit.png, b2-board.png | yes (Original estimate and Time spent) |
| 2 | major | 1. Click «Add a new task». 2. Type three spaces in Title (or one zero-width space, U+200B). 3. Save. | A task with no visible name is created, although Title is required. Its edit form also saves unchanged. | qa/atlas/shots/new-task-form/b2-spaces-title.png, b2-board.png | yes (spaces twice; U+200B once) |
| 3 | major | 1. Click «Add a new task», type a Title. 2. Put `-1` in Original estimate, Time spent or Complexity. 3. Save. | Negative values are saved. The card shows «-1» and the Backlog header shows a total score of «-1». | qa/atlas/shots/new-task-form/b2-task9.png, b2-board.png | yes |
| 4 | minor | 1. Click «Add a new task», type a Title. 2. Put `99999999999999999999` in Time spent (or Original estimate; see note below). 3. Save. 4. Open the task. | Accepted without a limit or warning, and shown as «1.0E+20 hours», so the typed number is not kept. | qa/atlas/shots/new-task-form/b2-task8.png | seen once |
| 5 | minor | 1. Create a task whose Title is a long word without spaces (256 characters or more). 2. Open the List view. | The page stretches far sideways (about 14,000 px wide in the screenshot). Title has no length limit. | qa/atlas/shots/new-task-form/b2-list.png | seen once |
| 6 | minor | 1. Click «Add a new task». 2. Type a Title with two spaces before and after it. 3. Save. 4. Open the task's edit form. | The spaces are kept in Title (and in Reference). | qa/atlas/shots/new-task-form/b2-padded.png | yes (also seen while exploring) |

## Held up well

- Script, HTML and SQL-like text in Title and Description was shown as plain text on the task page and board; no script ran and no server error appeared.
- Empty Title is refused with «The title is required».
- Reference: 190 and 191 characters pass, 192, 256 and longer are refused with «The maximum length is 191 characters».
- Complexity: `99999999999999999999`, `2147483648` and `-2147483648` are refused with the range message; decimals and `1e3` with «This value must be an integer».
- Non-numeric text in the estimate fields (`NaN`, `Infinity`, `1,000`, Arabic digit) is refused.
- Invalid dates (29 Feb 2026, month 13, 31/12/2026) show «Invalid date».
- Double-click on Save created one task.
- The same Title saved three times made three tasks (no uniqueness rule is known).
- Back or reload right after Save: the task was created once.
- After an error, correcting the field and saving worked.
- Escape, then reopening the form: the dropped title created no task.

## Seen while exploring

- Negative estimate, time spent and complexity are saved: tried again → finding #3.
- Spaces around Title are kept: tried again → finding #6.
- A Title of only spaces raised no required message: tried saving → finding #2.
- Title and Description maximum length unknown: none hit; long Title → finding #5.
- Start date after due date: with Title empty the «start date is greater» message again did not appear (same as rule R3); not counted as a finding.

## Notes on how values were sent

- `99999999999999999999` was saved through Time spent; Original estimate accepted it in a save that was refused for other fields.
- Values in Title were mostly typed after a `reconqa-<id>` prefix so the tasks could be cleaned up. `null` and `undefined` in Title were sent together after the prefix.
- The long Title and Description values were built by typing or pasting, so their exact lengths are approximate.
- Dates `1900-01-01` are refused with «Invalid date» while `9999-12-31` is accepted; worth a question to the team.

## Coverage

| Field | Type | Tried | Not tried, and why |
|---|---|---|---|
| Title | text | empty, spaces, padded, long-256, long-5000, apostrophe, quotes, html, script-tag, sql-like, percent, backslash, path, null-word, undefined-word, emoji, accents, right-to-left, chinese, zero-width, invisible-only, newline | limits: no length limit known |
| Description | text | empty, spaces, padded, long-256, long-5000, apostrophe, quotes, html, script-tag, sql-like, percent, backslash, path, null-word, undefined-word, emoji, accents, right-to-left, chinese, zero-width, invisible-only, newline | limits: no length limit known |
| Tags | choice | existing list seen | new tag text: each one adds a project record that clean-up might not be able to remove |
| Color | choice | default | other colours: fixed list, no free input |
| Assignee | choice | default | other users: fixed list, no free input |
| Category | choice | default | other categories: fixed list, no free input |
| Column | choice | preselected from each of the four columns | changing it in the list: fixed list, no free input |
| Priority | choice | default | other priorities: fixed list, no free input |
| Due Date | date | not-a-leap-day, leap-day, year-1900, year-9999, month-13, other-order, empty | |
| Start Date | date | not-a-leap-day, leap-day, year-1900, year-9999, month-13, other-order, empty | |
| Original estimate | number | zero, negative, minus-zero, decimal, three-decimals, exponent, infinite, huge, nan, infinity-word, comma, spaced, arabic-digit | limits: no limit known |
| Time spent | number | zero, negative, minus-zero, decimal, three-decimals, exponent, infinite, huge, nan, infinity-word, comma, spaced, arabic-digit | limits: no limit known |
| Complexity | number | zero, negative, minus-zero, decimal, three-decimals, exponent, infinite, huge, nan, infinity-word, comma, spaced, arabic-digit, limits | |
| Reference | text | empty, spaces, padded, long-256, apostrophe, quotes, html, script-tag, sql-like, percent, backslash, path, null-word, undefined-word, emoji, accents, right-to-left, chinese, zero-width, invisible-only, newline, limits | long-5000: not sent; 192 and 256 characters were already refused by the limit |
| Create another task | choice | checked and unchecked | |
| Duplicate to multiple projects | choice | unchecked | checked: the test user has no other project (seen while exploring) |
| Save | actions | submit-twice, create-3-times, back-during-save, reload-during-save, change-after-error, leave-and-return | |

## Test data left behind

- None. 30 tasks were created (#6 to #35, all with `reconqa-` names after renaming the blank and very long ones) and all were deleted through each task's «Remove» action. The List view then showed only the 5 original tasks.
- #6, #7 and #35 were saved with blank titles, and #23 and #26 with very long ones; they were renamed before deletion.
