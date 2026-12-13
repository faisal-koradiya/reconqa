# Manual test cases: Issues list – counts, sorting, filters, renaming

Ticket: `tickets/gitea-issue-page-followup-2.md`
App: Gitea 28.4.0 at http://127.0.0.1:3001, repository `labadmin/api-lab`, user `labadmin`.
Issues list URL: `/labadmin/api-lab/issues`. All expected results below were observed in the app.

Pre-existing data (not created by QA, never modify): issue #1 "probe one" (closed), #2 and #3 (open, long titles made of `x` / `y` characters).

## Cases

### TC-01 (AC1) Header counts move after closing an issue
Preconditions: Create issue "qa-count" (title only) in labadmin/api-lab. Note the header numbers on the Issues list.
Steps:
1. Open `/labadmin/api-lab/issues`. Note the numbers next to "Open" and "Closed".
2. Open issue "qa-count" and click "Close Issue".
3. Reload `/labadmin/api-lab/issues`.
Expected: The header shows "<n-1> Open" and "<m+1> Closed" (observed: 4 Open / 1 Closed before, 3 Open / 2 Closed after). The closed issue is not in the default list.

### TC-02 (AC2) Sort dropdown options
Preconditions: None.
Steps:
1. Open `/labadmin/api-lab/issues`. Click "Sort".
Expected: Exactly these 8 entries, in this order: "Newest", "Oldest", "Most recently updated", "Least recently updated", "Most commented", "Least commented", "Nearest due date", "Farthest due date". There is NO "Alphabetical" entry (see Disagreements).

### TC-03 (AC3) Default order is newest first
Preconditions: Create issues "qa-first" then "qa-second" (in that order).
Steps:
1. Open `/labadmin/api-lab/issues` without choosing any sort.
Expected: "qa-second" is listed above "qa-first", both above the older issues #2/#3. In the Sort menu "Newest" is the active entry.

### TC-04 (AC4) "Most commented" puts commented issue first
Preconditions: Create issue "qa-old" (body "plain body"), then create issue "qa-newer" (no comments). Add the comment "qa-comment one" to "qa-old".
Steps:
1. Open `/labadmin/api-lab/issues`, click "Sort", choose "Most commented" (URL gets `sort=mostcomment`).
Expected: "qa-old" (shows comment count 1) is above "qa-newer" and above issues #2/#3 that have no comments.
Note: the ticket says "an old issue"; QA tested with an issue created earlier than the other qa- issue, not with pre-existing #2/#3 (not ours to change).

### TC-05 (AC5) Task progress in the list
Preconditions: Create issue "qa-tasks" with this body, one per line:
`- [ ] one` / `- [x] two` / `- [x] three`
Steps:
1. Open `/labadmin/api-lab/issues`.
Expected: The row of "qa-tasks" shows "2 / 3" and a progress bar (value 2, max 3).

### TC-06 (AC6) Rename shows in list and timeline
Preconditions: Create issue "qa-before".
Steps:
1. Open the issue, click "Edit", change the title to "qa-after", click "Save".
2. Scroll to the timeline.
3. Open `/labadmin/api-lab/issues`.
Expected: Page title becomes "#<n> - qa-after - api-lab - Gitea lab". Timeline reads "labadmin changed title from qa-before to qa-after". The list row shows "qa-after".

### TC-07 (AC7) Title length limit
Preconditions: Create issue "qa-len".
Steps:
1. Open the issue, click "Edit".
2. Clear the title and enter 260 characters (e.g. `qa-long-` followed by `a` characters, ending in `-END`).
3. Check the length of the field value.
4. Click "Save".
5. Repeat steps 1–2 on the New Issue form (`/labadmin/api-lab/issues/new`, field "Title").
Expected: The field keeps only the first 255 characters (the trailing `-END` is cut off). Saving 255 characters succeeds and the timeline shows "labadmin changed title from qa-len to qa-long-aaaa…". The New Issue "Title" field also has a 255 limit. The limit is 255, not 250 (see Disagreements).
Boundary values to also try: exactly 250, 251, 255, 256 characters.

### TC-08 (AC8) "Mentioning you" – empty result for self-mention
Preconditions: Create issue "qa-mention". Add the comment "qa-self mention @labadmin" as labadmin.
Steps:
1. Open `/labadmin/api-lab/issues`, click "Type", choose "Mentioning you" (URL `type=mentioned`).
Expected (observed, with only one user): header "0 Open" / "0 Closed" and the list text "No results" / "Try adjusting your search filters." The case of ANOTHER user mentioning labadmin was NOT verified, see "Not checked".

## Disagreements between ticket and app

| AC | Ticket says | App does |
|----|-------------|----------|
| AC2 | Sort offers nine entries including "Alphabetical" | Sort offers only eight entries; there is no "Alphabetical" (the other eight match, in the ticket's order). |
| AC7 | Title accepts up to 250 characters, no more | Title field (issue edit and New Issue) has maxlength 255; 255 characters are accepted and saved, 256+ are cut off. Limit is 255. |

Other observations (not tied to a ticket criterion, not disagreements):
- AC1: the "Open" link in the list header points to `?type=all&state=all` (it showed open AND closed issues when followed), whereas "Closed" points to `state=closed`. The counts themselves match the ticket.
- AC1, AC3, AC4, AC5, AC6 agree with the ticket (AC6 text observed: "labadmin changed title from <old> to <new>").
- AC8 cannot be confirmed or refuted (see below).

## Not checked

- AC8, another user mentioning labadmin: only one user (labadmin) exists in this copy, and the session is logged in only as labadmin. Creating a second user and switching sessions was not attempted. Only the self-mention was tried (result in TC-08).
- AC4, comment on an *old pre-existing* issue (#2/#3): not done because those records are not ours to change; a qa- issue created earlier was used instead.
- AC7, a 250-character exact boundary and server-side rejection of >255 titles (e.g. via direct request): not tried; only the browser field behaviour was observed.
- AC2, the effect of each sort option other than "Newest" and "Most commented" (ordering of Oldest, updated, due date sorts) was only confirmed to exist as menu entries.

## Test data cleanup

Created during testing (all in labadmin/api-lab): issue #4 (qa-old, later renamed, with 2 comments) and issue #5 (qa-tasks, closed). Both were deleted through the issue page "Delete" button and the list went back to 2 Open / 1 Closed. Nothing is left over. Pre-existing issues #1, #2, #3 were not changed. (Local files `s4.yml`, `del.yml` and `.playwright-output/` in the working directory are browser snapshot artifacts from this session.)
