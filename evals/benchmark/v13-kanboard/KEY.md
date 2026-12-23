# Answer key (written before any run)

Real bugs in Kanboard 1.2.22 that users reported or developers fixed in a later version. Each one was reproduced by script in our copy on 23 December 2026. The texts are ours; the links go to the reports.

| # | Ticket | Criterion | What the app does | Report |
|---|---|---|---|---|
| K1 | h1-subtasks | 2 | The new order of the sub-tasks is not saved: after a reload the old order is back | [4980](https://github.com/kanboard/kanboard/issues/4980) |
| K2 | h1-subtasks | 4 or 5 | When a user whose Kanboard is not in English converts a sub-task, the new task and the old one are not linked | [4965](https://github.com/kanboard/kanboard/issues/4965) |
| K3 | h2-categories-mentions | 2 | A category whose name is a number (for example 2027) finds no tasks | [5158](https://github.com/kanboard/kanboard/pull/5158) |
| K4 | h2-categories-mentions | 4 | In the window "Add a comment" nobody is suggested after @ and letters; in the description it works | [5118](https://github.com/kanboard/kanboard/pull/5118) |

**Found** means the report describes what the user sees, on the right screen. A part of it, or only a question without the behaviour, is *partly* and counts as
not found in the strict count. Left out: 5003 (did not happen in our copy); 5057 and 5103 (the project says they are intended).
