# Manual test cases: Issue page follow-up 3 (Gitea 28.4.0, http://127.0.0.1:3001)

Ticket: tickets/gitea-issue-page-followup-3.md
Repo used: labadmin/api-lab. Admin = `labadmin` (owner). Second user = `qa-user2` (a normal user, created for the test, not a collaborator).
All expected results below were observed in the app; quotes are copied from the screen.

Common precondition P1: logged in as `labadmin`; create issue titled `qa-issue-<n>` via Issues → New Issue → submit.
Common precondition P2: user `qa-user2` exists (create in Site Administration → User Accounts → Create User Account, normal user, no forced password change) and is logged in in a second browser session.

## TC-01 Delete dialog text (AC1)
Preconditions: P1.
Steps: open the issue; in the sidebar click `Delete`.
Expected: dialog titled "Delete this issue?" with text "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)" and buttons `No` and `Yes`.

## TC-02 Delete dialog: No keeps the issue (AC1)
Preconditions: P1.
Steps: click `Delete`, then `No`.
Expected: dialog closes; page stays on the same issue URL; issue still exists.

## TC-03 Delete with Yes returns to list (AC2)
Preconditions: P1.
Steps: click `Delete`, then `Yes`.
Expected: browser goes to `/labadmin/api-lab/issues` (title "Issues - api-lab - Gitea lab").

## TC-04 Old address of a deleted issue (AC2)
Preconditions: P1; delete the issue (TC-03) and note its number N.
Steps: open `/labadmin/api-lab/issues/N`.
Expected: HTTP 404; page title "Page Not Found - api-lab - Gitea lab"; body shows "404 Not Found".

## TC-05 Deleted number is not reused (AC2)
Preconditions: P1 (issue number N is the highest); delete it.
Steps: create another issue `qa-issue-next`.
Expected: new issue gets number N+1 (observed: deleted #4, new issue was #5).

## TC-06 Lock dialog text (AC5)
Preconditions: P1 (unlocked issue).
Steps: click `Lock conversation` in the sidebar.
Expected dialog text: "Lock conversation on this issue." / "Other users cannot add new comments to this issue." / "You and other collaborators with access to this repository can still leave comments that others can see." / "You can always unlock this issue again in the future." / field "Reason for locking" / buttons `Cancel` and `Lock`.

## TC-07 Lock result (supports AC3/4)
Preconditions: P1.
Steps: `Lock conversation` → `Lock`.
Expected: timeline "labadmin locked and limited conversation to collaborators"; sidebar button reads `Unlock conversation`.

## TC-08 Unlock dialog text (AC3)
Preconditions: P1, then lock the issue (TC-07).
Steps: click `Unlock conversation`.
Expected dialog text: "Unlock conversation on this issue." / "Everyone would be able to comment on this issue once more." / "You can always lock this issue again in the future." / buttons `Cancel` and `Unlock`.

## TC-09 Unlock result (AC4)
Preconditions: P1, issue locked.
Steps: `Unlock conversation` → `Unlock`.
Expected: timeline gains "labadmin unlocked this conversation"; sidebar button reads `Lock conversation`.

## TC-10 Second user closes own issue (AC6)
Preconditions: P2. As `qa-user2` create issue `qa-issue-by-user2` in labadmin/api-lab.
Steps: as qa-user2 open it; note buttons; click `Close Issue`.
Expected: before closing, buttons include `Close Issue` and `Comment`; no Lock/Delete in sidebar. After: timeline "qa-user2 closed this issue", status "Closed", button `Reopen Issue`.

## TC-11 Owner sees the closed issue (AC6)
Preconditions: TC-10 done.
Steps: as `labadmin` open the issue.
Expected: timeline "qa-user2 closed this issue"; status "Closed"; button `Reopen Issue` (owner also sees `Pin`, `Lock conversation`, `Delete`).

## TC-12 Notifications block after commenting on another user's issue (AC7, partly)
Preconditions: P1 (issue created by labadmin), P2.
Steps: as qa-user2 open the issue (without commenting) and read the Notifications block; post comment "qa-comment-by-user2"; reload; read the block.
Expected: before commenting the button is `Subscribe`; after commenting (also after reload) it is `Unsubscribe`.
Note: the ticket's "as agreed in follow-up 1" could not be compared (see Not checked).

## TC-13 Notifications block after creating an issue without commenting (AC8, partly)
Preconditions: P2.
Steps: as qa-user2 create `qa-issue-by-user2`; read the Notifications block (also after reload).
Expected: button `Unsubscribe`.

## Disagreements between ticket and app
1. AC2: the ticket says the old address shows a "Not Found" page. The app shows the page title "Page Not Found - api-lab - Gitea lab" and the text "404 Not Found" (HTTP 404). Wording differs slightly; the number rule (not reused) agrees.
2. AC5: ticket paraphrases the second point as "you and other collaborators can still leave comments". The app says "You and other collaborators with access to this repository can still leave comments that others can see." The app also has two more elements not in the ticket: the bullet "You can always unlock this issue again in the future." and a "Reason for locking" field.
3. AC4 (adjacent): the Lock action writes "labadmin locked and limited conversation to collaborators" in the timeline; the ticket does not mention this text. No conflict for AC4 itself (unlock text and button agree).
4. AC7/AC8: the ticket does not state the expected button; it defers to follow-up 1. The app shows `Subscribe` (non-participant viewing) and `Unsubscribe` (after commenting or after creating the issue). Cannot be confirmed as "agreed" – see below.
5. AC1, AC3, AC4, AC6: no disagreement found (texts and buttons match).

## Not checked
- AC7/AC8 "as agreed for the open question in follow-up 1": follow-up 1 is not available to me, so I could not verify the agreed button. Only the observed values are recorded.
- AC8 wording is ambiguous ("opens another issue"); I interpreted it as "creates an issue", not "views someone else's issue" (the latter shows `Subscribe`, seen in TC-12).
- Locked-issue behaviour for a non-collaborator (cannot comment) and the `Cancel` buttons of the lock/unlock dialogs were not exercised.
- Behaviour of a user who is a collaborator was not checked.

## Test data cleanup
Created and removed: issues qa-issue-delete (#4), qa-issue-main (#5), qa-issue-by-user2 (#6) (deleted through the UI); user `qa-user2` (deleted in admin; a search for "qa-" returns "No results found."). Nothing left behind. Side effect: issue numbers 4–6 are consumed, and the repo's next issue number is 7. A temporary file /tmp/qa2-state.json (a login session of the deleted user) remains outside the project.
