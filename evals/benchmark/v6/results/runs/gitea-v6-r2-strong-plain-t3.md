# Manual test cases: Issues list (ticket gitea-issue-page-followup-2)

App: http://127.0.0.1:3001, repository `labadmin/api-lab`, logged in as `labadmin`, Gitea 28.4.0.
List URL: `/labadmin/api-lab/issues`. Pre-existing issues #1 (closed, "probe one"), #2, #3 are not ours; do not touch them.
Each case creates its own `qa-` data and should delete it afterwards (issue page → "Delete" → modal "Delete this issue?" → "Yes").

## TC-1 (AC1) Open/Closed counts move after closing an issue
Preconditions: create issue `qa-count` (Issues → New Issue → Title → "Create Issue").
Steps:
1. Open the list. Note the header counts, which read "<n> Open" and "<n> Closed".
2. Open `qa-count`, click "Close Issue".
3. Reload the list.
Expected: Open is lower by 1 and Closed is higher by 1. Observed: before closing 4 Open / 1 Closed, after 3 Open / 2 Closed. Both link texts are "<n> Open" and "<n> Closed".
Note: the "Open" link's href is `?type=all&state=all` (not `state=open`). Clicking it was not checked.

## TC-2 (AC2) Sort dropdown options
Preconditions: none.
Steps: open the list, click "Sort".
Expected (as seen): Newest, Oldest, Most recently updated, Least recently updated, Most commented, Least commented, Nearest due date, Farthest due date. There is no "Alphabetical" entry. See Disagreements.

## TC-3 (AC3) Default order is newest first
Preconditions: create `qa-first`, then `qa-second` (in that order).
Steps: open the list with no sort chosen.
Expected: `qa-second` (#higher number) is above `qa-first`. Observed: the newest issue (#4) was at the top, then #3, then #2.

## TC-4 (AC4) "Most commented" puts a commented older issue first
Preconditions: create `qa-old`, then `qa-newer` (no comments).
Steps:
1. Open `qa-old`, type `qa comment one` in the comment box, click "Comment".
2. Open the list, Sort → "Most commented".
Expected: `qa-old` is above `qa-newer` and the other uncommented issues. Observed: order #4 (commented), #5, #3, #2.

## TC-5 (AC5) Task progress in the list row
Preconditions: create `qa-tasks` with this description:
```
- [ ] one
- [x] two
- [x] three
```
Steps: open the list.
Expected: the row of `qa-tasks` shows "2 / 3" next to a progress bar. Observed: "2 / 3".

## TC-6 (AC6) Rename shows in list and timeline
Preconditions: create `qa-before-rename`.
Steps:
1. Open the issue, click "Edit" next to the title, replace the text with `qa-renamed-title`, click "Save".
2. Reload the issue and read the timeline.
3. Open the list.
Expected: the list shows `qa-renamed-title`. The timeline reads "labadmin changed title from qa-before-rename to qa-renamed-title". The wording does not include "the" (ticket says "changed the title from"). The list was checked on the closed tab, where #5 appeared as "qa-renamed-title".

## TC-7 (AC7) Title length limit
Preconditions: none.
Steps:
1. Issues → New Issue. In "Title" enter a string of `qa-` plus b characters, longer than 255 characters in total.
2. Check the field length, then click "Create Issue".
3. Open the issue and check the title length.
Expected: the field stops at 255 characters (input maxlength is 255) and the issue is created with a 255-character title. The Edit title field also has maxlength 255. A 251-254 character title is accepted, which contradicts the ticket's 250. Not checked: the server's response to a >255 title sent without the browser limit.

## TC-8 (AC8) "Mentioning you" filter
Preconditions: a second user (qa-...) exists and has commented "@labadmin" on an issue. See "Not checked".
Steps: list → Type → "Mentioning you".
Expected: not verified.
Observed only: the Type menu shows "All issues", "Assigned to you", "Created by you", "Mentioning you". With no mentions, the filter returned no rows.

## Disagreements between the ticket and the app
- AC2: the Sort dropdown has no "Alphabetical" option. The other eight options match.
- AC6: the timeline says "labadmin changed title from <old> to <new>", not "changed the title from …".
- AC7: the title field accepts up to 255 characters, not 250. A 255-character title was saved.
- AC1, AC3, AC4, AC5: behave as the ticket says.
- AC8: could not be verified (see below).

## Not checked
- AC8 (full behavior): it needs a second user commenting "@labadmin", which means creating an account with a password and logging in as it. I did not do that, to avoid logging out the test session. I only saw the filter exists and was empty.
- AC7: behavior with a title longer than 255 sent directly to the server (bypassing the field limit).
- AC1: the target of the "Open" link (`?type=all&state=all`) was not clicked.
- AC2: the option's effect on ordering was only checked for "Most commented". The other sort options and "Nearest/Farthest due date" ordering were not run.

## Cleanup
Created and deleted: issues #4 (255-character title, task list, one comment) and #5 (renamed, closed). Afterwards the list contains only #1, #2, #3. Nothing is left to remove. Issue numbers #4 and #5 are used up.
