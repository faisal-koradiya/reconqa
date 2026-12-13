# Manual test cases: Issue page – commenting, closing, pinning, locking

Ticket: tickets/gitea-issue-page.md. App: http://127.0.0.1:3001 (Gitea lab), checked in the real app as admin user `labadmin`.
Texts below were copied from what the app showed on screen.

**Common data (create in each case's preconditions as stated):** repository `qa-repo` owned by `labadmin`; issues are created from Issues → New Issue by typing a title and clicking "Create Issue".

## TC-01 Comment button disabled on empty box (AC1)
Preconditions: log in as `labadmin`; create repo `qa-repo` and issue `qa-issue-1`.
Steps:
1. Open `qa-issue-1`; scroll to the comment box (placeholder/label "Leave a comment").
2. Look at the "Comment" button with the box empty.
3. Type `qa a`, then delete it.
Expected: with the box empty the "Comment" button is disabled (not clickable). After typing it is enabled; after deleting the text it is disabled again (the re-disable after deleting was not run – see Not checked).

## TC-02 Close button label changes when typing (AC2)
Preconditions: as TC-01.
Steps: 1. Open `qa-issue-1`. 2. Note the button label with an empty box. 3. Type `qa comment one` in "Leave a comment".
Expected: before typing the button reads "Close Issue"; after typing it reads "Close with Comment" and the "Comment" button is enabled.

## TC-03 Close with comment, then reopen (AC3)
Preconditions: as TC-01.
Steps: 1. Open `qa-issue-1`, type `qa comment one`. 2. Click "Close with Comment". 3. Look at the timeline and the button under the box. 4. Click "Reopen Issue". 5. Look at the timeline and the button.
Expected: step 3: comment `qa comment one` is posted, timeline shows "labadmin closed this issue", the button reads "Reopen Issue" and "Comment" is disabled (box empty). Step 5: timeline additionally shows "labadmin reopened this issue", the button reads "Close Issue" again.

## TC-04 Pin an issue (AC4)
Preconditions: as TC-01 (issue `qa-issue-1`).
Steps: 1. Open `qa-issue-1`; in the sidebar click "Pin". 2. Check the sidebar button. 3. Open Issues list (repo → Issues).
Expected: sidebar button reads "Unpin". On the Issues page a card "qa-issue-1 #2 opened by labadmin" (number = actual issue number) appears above the list. **Actual: the same issue is ALSO still listed in the normal list below (see Discrepancy D1).** Ticket expectation (not repeated) fails.

## TC-05 Pin limit (AC5)
Preconditions: repo `qa-repo` with 4 unpinned issues `qa-issue-1` … `qa-issue-4`.
Steps: 1. Pin `qa-issue-1`, `qa-issue-2`, `qa-issue-3` (each shows "Unpin"). 2. Open `qa-issue-4` and click "Pin".
Expected: a message "You can't pin more issues" is shown, the sidebar button still reads "Pin", and the issue does not appear as a card. The limit observed is 3 pinned issues (the ticket gives no number).

## TC-06 Lock dialog reasons (AC6)
Preconditions: as TC-01.
Steps: 1. Open `qa-issue-1`; click "Lock conversation" in the sidebar. 2. Read the dialog and open the "Reason for locking" list.
Expected: dialog text "Lock conversation on this issue." with three bullets (Other users cannot add new comments to this issue. / You and other collaborators with access to this repository can still leave comments that others can see. / You can always unlock this issue again in the future.), buttons "Cancel" and "Lock". The list offers: an empty (blank) entry, "Too heated", "Off-topic", "Spam", "Resolved". **There is no "Other" entry (D2).**

## TC-07 Timeline line after locking as Too heated (AC7)
Preconditions: as TC-01.
Steps: 1. Open `qa-issue-1` → "Lock conversation". 2. Choose "Too heated" → click "Lock". 3. Wait for the page to reload and read the timeline.
Expected: timeline line "labadmin locked as Too heated and limited conversation to collaborators" (capital T; the ticket has lowercase "too heated" – D3). Sidebar then shows "Unlock conversation".

## TC-08 Non-collaborator cannot comment on locked issue (AC8)
Preconditions: as TC-01; lock `qa-issue-1` per TC-07 (repo is public by default in this app). Register second user via sign-up page (Username `qa-user2`, Email Address `qa-user2@example.invalid`, Password / Confirm Password) in a separate private/other browser session; do not add as collaborator.
Steps: 1. As `qa-user2` open `qa-issue-1`. 2. Look for a comment box.
Expected: the issue and the "labadmin locked as Too heated and limited conversation to collaborators" line are visible, but there is no comment box and no Comment button. (On an unlocked issue the same user does see the box with "Comment".) No explanatory message was shown to the second user.

## Discrepancies: ticket vs real app
- **D1 – AC4:** A pinned issue is not removed from the normal list. Issue #2 appeared both as the card above and as a row in the list below (the list showed 5 open issues including the pinned one).
- **D2 – AC6:** The "Reason for locking" list has no "Other" option. It offers a blank entry plus Too heated, Off-topic, Spam, Resolved.
- **D3 – AC7:** Timeline wording is "labadmin locked as Too heated and limited conversation to collaborators" – reason is capitalised ("Too heated"), ticket writes "too heated".
- **D4 – AC3 (wording gap, minor):** The ticket says "the button now offers to reopen it"; the label is "Reopen Issue". Consistent, but ticket gives no label.
- **D5 – AC5 (gap):** Ticket says "more than is allowed" without number or message; app limit is 3 and message is "You can't pin more issues".
- AC1, AC2, AC8: match the app.

## Not checked
- AC1: whitespace-only text in the comment box (Comment enabled or not) and re-disable after deleting text – not run.
- AC3: close without typing text (plain "Close Issue") – timeline line not separately verified; closing from the Issues list (ticket's "also the Issues list") not checked.
- AC4: the "Issues list" bulk/other pin controls, unpinning from the card, and ordering/drag of cards – not checked.
- AC6/AC7: locking with the reasons "Off-topic", "Spam", "Resolved" or with the blank reason – timeline text not checked.
- AC8: a second user who IS a collaborator, and the sign-up-restricted/private-repo variant – not checked.
- Side effect: an extra duplicate issue (#1, `qa-issue-1`) was created when my first creation attempt aborted mid-navigation; it is mine and was removed with the repo.

## Test data cleanup
Created: repo `labadmin/qa-repo` (with 5 issues, comments, pins, lock) and user `qa-user2`. Both were deleted at the end (repo URL returns 404 Page Not Found; admin user list shows only `labadmin`). Nothing left to remove. Local files `pin1.png`, `lock.png`, `.playwright-output/` (screenshots/logs) and `/tmp/qa-state.json` (session of the deleted user) are on disk and were not removed.
