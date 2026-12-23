# Answer key: real bugs in Moodle 4.1.0

Written on 22 December 2026, before any run. Each bug was reported by users after 4.1.0 came out (28 November 2022) and fixed in a
later version. We reproduced every one on screen in our own copy of 4.1.0 first. The words are ours; the links go to the public reports.

| Ticket | Criterion | What the app really does | Report |
|---|---|---|---|
| l1-database | 2 | "300px" is accepted as an image width or height without any message | [MDL-76525](https://moodle.atlassian.net/browse/MDL-76525) |
| l1-database | 4 | The number 0 is saved but shown as empty | [MDL-77042](https://moodle.atlassian.net/browse/MDL-77042) |
| l2-assignment | 2 | Work handed in before the extension date is called late, counted from the old due date | [MDL-76840](https://moodle.atlassian.net/browse/MDL-76840) |
| l2-assignment | 5 | With a filter that leaves nobody, a box titled "userisfilteredout" appears | [MDL-76719](https://moodle.atlassian.net/browse/MDL-76719) |
| l3-quiz | 2 | In a quiz without questions, Shuffle gives a "Coding error detected" message | [MDL-76766](https://moodle.atlassian.net/browse/MDL-76766) |
| l3-quiz | 4 | A Description item gets a column and a number, so later questions have the wrong number | [MDL-76571](https://moodle.atlassian.net/browse/MDL-76571) |
| l4-question-bank | 2 | "&" in a category name is shown as "&amp;" on the Categories page | [MDL-76550](https://moodle.atlassian.net/browse/MDL-76550) |
| l5-completion | 2 | With a hidden last chapter the Book never becomes done | [MDL-76903](https://moodle.atlassian.net/browse/MDL-76903) |
| l5-completion | 4 | With one section per page, "Progress: 0 / 0" is still shown | [MDL-76578](https://moodle.atlassian.net/browse/MDL-76578) |

Nothing else in the tickets is wrong as far as we know. A report that names another difference is checked by hand in the app: real
ones are listed as "extra", wrong ones count as false alarms.
