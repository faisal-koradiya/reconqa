# Test cases: Issue page – pinned issues and sidebar details (gitea-issue-page-followup-4)

App: http://127.0.0.1:3001 (Gitea 28.4.0). Repository used: `labadmin/api-lab`, logged in as `labadmin`.
Expected results below are copied from what was seen in the app. Where the app differs from the ticket, the case says so.

## Test cases

### TC-01 Pin an issue (AC 1)
Preconditions: create issue `qa-issue-A` in labadmin/api-lab (it is not pinned).
Steps: open the issue; in the sidebar click "Pin"; reload.
Expected: the timeline shows "labadmin pinned this". The sidebar button (below "Reference: …") now reads "Unpin".
Ticket vs app: matches AC 1.

### TC-02 Order of pinned cards (AC 2)
Preconditions: create `qa-issue-A`, `qa-issue-B`, `qa-issue-C` (numbers ascending, e.g. #4, #5, #6). All unpinned.
Steps: pin C first, then A, then B (using the sidebar "Pin"). Open Issues of the repository.
Expected: three cards above the list in the order: "qa-issue-C #6 opened by labadmin", "qa-issue-A #4 opened by labadmin", "qa-issue-B #5 opened by labadmin" (= pin order, not number order).
Ticket vs app: matches AC 2.

### TC-03 Pinned issue also in the normal list (AC 3)
Preconditions: as TC-02 (A, B, C pinned).
Steps: open Issues; compare the cards with the list below.
Expected: the list below the cards still contains qa-issue-C #6, qa-issue-B #5, qa-issue-A #4 (plus #3 and #2, the existing open issues).
Ticket vs app: matches AC 3.

### TC-04 Unpin (AC 4)
Preconditions: `qa-issue-A` exists and is pinned (pin it as in TC-01); optionally another pinned issue `qa-issue-B`.
Steps: open qa-issue-A; click "Unpin"; reload the issue page; open Issues.
Expected: sidebar button reads "Pin". Timeline shows "labadmin pinned this" and then "labadmin unpinned this" (NO word "issue" at the end). The card of qa-issue-A is gone from the Issues page; other pinned cards remain.
Ticket vs app: DIFFERENCE – ticket says "<user> unpinned this issue"; app says "labadmin unpinned this".

### TC-05 No due date text (AC 5)
Preconditions: an issue without a due date (create `qa-issue-A`; the existing #1 also qualifies).
Steps: open the issue and look at "Due Date" in the sidebar.
Expected: under "Due Date" the text "No due date set."
Ticket vs app: matches AC 5.

### TC-06 Reference line (AC 6)
Preconditions: issue `qa-issue-A` exists (number N).
Steps: open the issue and read the sidebar.
Expected: "Reference: labadmin/api-lab#N" (e.g. "Reference: labadmin/api-lab#4").
Ticket vs app: format matches AC 6. Note: it is NOT the last element of the sidebar; below it are the buttons "Pin"/"Unpin", "Lock conversation" and "Delete".

### TC-07 Creator's Notifications button (AC 7, partly checked)
Preconditions: a second user (e.g. `qa-user2`) with access to the repository.
Steps: as that user create `qa-issue-D` and open it.
Expected (per answers.md, creator is auto-subscribed): Notifications block shows "Unsubscribe".
Status: NOT run for a second user (see "Not checked"). Observed instead with the admin as creator: on `qa-issue-B` (created by labadmin, no comments) the Notifications block shows "Unsubscribe". Consistent with the team answer.

### TC-08 Unsubscribe sticks after own comment (AC 8)
Preconditions: as TC-07, issue created by the second user.
Steps: press the Notifications button; reload; write a comment; reload.
Expected (per answers.md): after the press the button is "Subscribe"; after the comment and reload it is still "Subscribe".
Status: NOT run (see "Not checked").

## Disagreements between ticket and app

| AC | Ticket | App |
|----|--------|-----|
| 4 | timeline line "<user> unpinned this issue" | timeline line is "labadmin unpinned this" (no "issue") |
| 6 | "Reference" line is "at the bottom of the sidebar" | The Reference text is correct (`labadmin/api-lab#4`), but "Pin"/"Unpin", "Lock conversation" and "Delete" come after it (minor wording point) |

ACs 1, 2, 3, 5 agree with the app. ACs 7 and 8 could not be verified (below).

## Not checked

- AC 7 and AC 8 for a second user: I created user `qa-user2` but my attempt to log in as that user from a separate session (curl script) required an approval that was not granted, so I did not work around it. I did not log out of the admin session. Only the creator-is-admin observation in TC-07 was made. The ticket also refers to "follow-up 1", which I don't have; I used answers.md as the agreed behaviour.
- Due date in a set state, invalid dates, and the Pin button for users without write permission: not part of the ACs, not explored.
- Limits on the number of pinned issues: not in the ticket, not tried.

## Test data cleanup

Created: issues qa-issue-A (#4), qa-issue-B (#5), qa-issue-C (#6) and user `qa-user2`. All were deleted at the end; I confirmed that no "qa-" issues remain in the issue list and that qa-user2 no longer appears in the admin user list. Nothing is left over. (Issue numbers #4–#6 are used up and won't be reused.)
