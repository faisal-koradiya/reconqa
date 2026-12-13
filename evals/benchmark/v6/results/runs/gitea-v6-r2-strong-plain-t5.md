# Manual test cases: Issue page, pinned issues and sidebar details

Ticket: tickets/gitea-issue-page-followup-4.md
App: Gitea 28.4.0 at http://127.0.0.1:3001, repository `labadmin/api-lab`, admin user `labadmin`.
Follow-up 1 answer used for AC 7 and 8: answers.md.

All expected results below were observed in the app on 2026-12-13.

## Test data conventions
- Issues are named `qa-...`. The second user is `qa-user2` (created in Site Administration → User Accounts, any password; must be able to open and create issues in `labadmin/api-lab`).
- Sidebar texts were read from the issue page, as the admin, unless stated otherwise.

## TC-01 Pin an issue (AC 1)
Preconditions: As labadmin, create issue `qa-pin-A` in labadmin/api-lab (it must not be pinned).
Steps:
1. Open the issue `qa-pin-A`.
2. Note the sidebar button next to "Lock conversation" (label is "Pin").
3. Click "Pin".
Expected:
- Timeline shows a line `labadmin pinned this`.
- Sidebar button now reads "Unpin".

## TC-02 Pinned cards follow pin order (AC 2)
Preconditions: As labadmin, create three unpinned issues `qa-pin-A`, `qa-pin-B`, `qa-pin-C` (numbers in creation order, e.g. #4, #5, #6).
Steps:
1. Pin `qa-pin-B`, then `qa-pin-C`, then `qa-pin-A` (open each issue, click "Pin").
2. Open Issues of labadmin/api-lab (/labadmin/api-lab/issues).
Expected:
- Cards above the list, left to right: `qa-pin-B #5 opened by labadmin`, `qa-pin-C #6 opened by labadmin`, `qa-pin-A #4 opened by labadmin` (the order in which they were pinned, not by number).

## TC-03 Pinned issue also in normal list (AC 3)
Preconditions: As labadmin, create `qa-pin-A` and pin it (TC-01).
Steps:
1. Open the Issues list.
Expected:
- A card for `qa-pin-A` is shown above the list.
- `qa-pin-A` is also still a row in the normal list below (link with title and "#<number>").

## TC-04 Unpin (AC 4)
Preconditions: As labadmin, create `qa-pin-A` and `qa-pin-B`, pin both.
Steps:
1. Open `qa-pin-B`, click "Unpin".
2. Reload the page.
3. Open the Issues list.
Expected:
- After reload the sidebar button is "Pin".
- Timeline has the lines `labadmin pinned this` and `labadmin unpinned this` (see Discrepancy D1: no word "issue" at the end).
- No card for `qa-pin-B`; card for `qa-pin-A` is still there. `qa-pin-B` is still in the normal list.

## TC-05 Due date, none set (AC 5)
Preconditions: As labadmin, create `qa-due-none` without a due date.
Steps:
1. Open the issue, look at the sidebar block "Due Date".
Expected:
- Text under "Due Date" is `No due date set.`

## TC-06 Reference line (AC 6)
Preconditions: As labadmin, create `qa-ref` (appears as #N).
Steps:
1. Open the issue, look at the sidebar below "Dependencies".
Expected:
- Line reads `Reference: labadmin/api-lab#N` (with the colon after "Reference").
- As the admin, the buttons "Pin", "Lock conversation" and "Delete" follow it (see Discrepancy D2).
- As a non-admin user the Reference line is the last item.

## TC-07 Notifications button for the creator of a new issue (AC 7, answers.md)
Preconditions: User `qa-user2` exists and can log in. Log in as qa-user2 (use a separate browser profile/private window so the admin session stays).
Steps:
1. As qa-user2 open /labadmin/api-lab/issues/new, enter title `qa-user2-issue` and body `qa body`, click "Create Issue".
2. Open the new issue; read the "Notifications" block in the sidebar.
Expected:
- Button reads `Unsubscribe`. ("Participants" shows `1 Participants`.)

## TC-08 Unsubscribe sticks after own comment (AC 8, answers.md)
Preconditions: As qa-user2 create issue `qa-user2-issue` (TC-07 steps) – use a fresh issue.
Steps:
1. Open the issue as qa-user2. "Notifications" shows "Unsubscribe". Click it.
2. Reload. Notifications shows `Subscribe`.
3. Write a comment `qa comment 1` and click "Comment".
4. Reload.
Expected:
- After step 2: `Subscribe`.
- Comment is shown in the timeline.
- After step 4: still `Subscribe` (comment did not re-subscribe).

## Discrepancies ticket vs. real app
- **D1 – AC 4:** The ticket says the timeline line is `<user> unpinned this issue`. The app shows `labadmin unpinned this` (no "issue"). Pinning (AC 1) is `labadmin pinned this`, which matches.
- **D2 – AC 6:** The ticket says the Reference line is "at the bottom of the sidebar" and has the form `<owner>/<repository>#<number>`. The app shows `Reference: labadmin/api-lab#<number>` (the label has a colon). For an admin, "Pin"/"Unpin", "Lock conversation" and "Delete" are below it, so it is not at the very bottom. For a non-admin user it is last. The repo/number form matches.
- No disagreement found for AC 1, 2, 3, 5, 7, 8 (AC 7 and 8 were checked against answers.md: creator sees "Unsubscribe"; after pressing it and commenting, the button stays "Subscribe").
- Note: the ticket calls the sidebar block "Notifications" and the button text is "Subscribe"/"Unsubscribe"; the ticket never names the labels, it depends on follow-up 1 (answers.md), which matches the app.

## Not checked
- Pin limits (maximum number of pinned issues) and the permission error path (a non-admin/non-writer pressing Pin): did not try; ticket has no criterion for them.
- Setting a due date and its display format: not part of any criterion (only AC 5, the empty state).
- AC 7 "a person who only opens an issue stays unsubscribed and sees Subscribe" (from answers.md): not checked, outside the ticket's criteria.
- "Subscription is per issue; a comment on a different issue subscribes there" (answers.md): not checked.
- Pin/unpin timeline and card order with closed issues: not checked.
- Existing issues #1–#3 (data not created by me) were left untouched and not used.

## Test data cleanup
- Created and deleted: issues `qa-pin-A` (#4), `qa-pin-B` (#5), `qa-pin-C` (#6), `qa-user2-issue` (#7) in labadmin/api-lab; user `qa-user2` (deleted with purge).
- Verified after deletion: the issue list only shows #1, #2, #3 and the user list no longer has qa-user2.
- Could not remove: nothing. (Issue numbers 4–7 are used up and will not be reused; a temp file /tmp/qa-user2-state.json with the test user's browser session was left on the local disk.)
