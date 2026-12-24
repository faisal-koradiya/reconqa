# Break report: New task form (2026-12-24)
App version: not shown on the screens visited · Environment: local · Actions used: 62 of 80 · Monkey seed: none

## Findings
| # | Severity | What I did | What happened | Evidence | Repeated |
|---|---|---|---|---|---|
| 1 | major | 1. Open the Garden Shop board. 2. Click «Add a new task» in Backlog. 3. Title: type 3 spaces. 4. Reference: type a name to find the task again. 5. Click «Save». | «Task created successfully.» A card with no title is added (#6, again #7), although Title is marked required. | qa/atlas/shots/new-task-form/break-spaces-title.png | yes (2 of 2) |
| 2 | major | 1. Click «Add a new task». 2. Title: a test name. 3. Original estimate: `1e309`. 4. Click «Save». 5. Open the task, click the edit icon, click «Save» without changing anything. | The task is saved with estimate «INF»: the card shows «0/INFh» (or «1.0E+20/INFh») and the task view shows «Time estimated: INF hours». In the edit form, Save is then refused with «This value must be numeric» under Original estimate, so the task cannot be edited until that value is changed. | qa/atlas/shots/new-task-form/break-inf-repeat.png, qa/atlas/shots/new-task-form/break-inf-edit.png | yes for saving INF (2 of 2); refused edit seen once |
| 3 | minor | 1. Click «Add a new task». 2. Title: a test name. 3. Time spent: `99999999999999999999`. 4. Click «Save». | Accepted without a message and shown as «1.0E+20». Complexity, by contrast, has a range check («This value must be in the range -2147483647 to 2147483647»). | qa/atlas/shots/new-task-form/break-huge-numbers.png | seen once |
| 4 | minor | 1. Click «Add a new task». 2. Title: a test name. 3. Due Date: `9999-12-31`. 4. Start Date: `1900-01-01`. 5. Click «Save». | Start Date shows only «Invalid date», which does not say what is wrong with a real calendar date. `2026-12-01` in the same field was accepted. | Text under Start Date: «Invalid date» | seen once |
| 5 | minor | 1. Create a task whose title is a test name, a space and the 256-character "x" value. 2. Open the task. | The unbroken title does not wrap in the task view; the page becomes wider than a 1280 px window and the right side (dates) is cut off until you scroll. The board card wraps it correctly. | qa/atlas/shots/new-task-form/break-reload.png | yes (seen twice on the same task) |

## Held up well
- Double-click on «Save» created one task, not two.
- Reloading the board right after «Save», then pressing Back, left one task and did not submit again.
- `<script>alert(1)</script>` in the title and description, `<b>bold</b>` and `' OR '1'='1` were shown as plain text.
- Emoji, accented, right-to-left and Chinese characters were saved and shown correctly in the description.
- A title of 273 characters was saved in full.
- Complexity `99999999999999999999` was rejected with a clear range message.
- Due Date `2026-02-29` and `31/12/2026` were rejected with «Invalid date», and typed values stayed in the form.

## Notes
- The action count is approximate (counted by hand) and includes clean-up.

## Not tried
- A new tag, «Duplicate to multiple projects», «Create another task» with repeated saves, the 5000-character value.

## Test data left behind
- None. Tasks #6 to #12 (prefix reconqa) were removed one at a time; the board shows the original tasks #1 to #5 again.
