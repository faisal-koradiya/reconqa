# Test cases: gitea-issue-page-followup-3

App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, logged in as `labadmin` (the only user on the instance).

## Results summary

| # | Criterion | Result |
|---|-----------|--------|
| 1 | Delete dialog title, text, buttons | PASS |
| 2 | Delete redirect, number not reused, old URL Not Found | PASS (redirect and Not Found checked via HTTP, not by clicking) |
| 3 | Unlock dialog text and buttons | PASS |
| 4 | Timeline "unlocked this conversation", button back to "Lock conversation" | PASS |
| 5 | Lock dialog wording | PASS |
| 6 | Second user closes own issue | NOT RUN (blocked) |
| 7 | Second user first comment: Notifications button | NOT RUN (blocked) |
| 8 | Second user only opens issue: Notifications button | NOT RUN (blocked) |

**Mismatches found: none** in the criteria that could be run.

## Test cases

### TC1 – Delete dialog (criterion 1)
Steps: open an issue, look at the Delete modal (`#sidebar-delete-issue`).
Expected: title "Delete this issue?"; body "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)"; buttons No, Yes.
Actual: exactly as expected. PASS.

### TC2 – Delete redirect and number not reused (criterion 2)
Steps: with issues #1–#3 existing, create #4 and delete it (POST `/issues/4/delete`). Create another issue. Open `/issues/4`.
Expected: redirect to the Issues list; new issue is not #4; old URL gives "Not Found".
Actual: delete ended on `/labadmin/api-lab/issues`; `/issues/4` returned HTTP 404; the next issue was #5. PASS.
Not verified: I did not click the Yes button, and I did not look at the rendered "Not Found" page, only the 404 status.

### TC3 – Unlock dialog (criterion 3)
Steps: lock issue #3, reload, check the sidebar button and the modal.
Expected: button "Unlock conversation"; dialog "Unlock conversation on this issue." with "Everyone would be able to comment on this issue once more." and "You can always lock this issue again in the future."; buttons Cancel, Unlock.
Actual: exactly as expected. PASS.

### TC4 – After unlocking (criterion 4)
Steps: submit the Unlock form on #3, reload.
Expected: timeline "labadmin unlocked this conversation"; sidebar button "Lock conversation".
Actual: timeline showed "labadmin unlocked this conversation". The button was "Lock conversation" on unlocked issues (#3 before locking, #4), but I did not re-read it on #3 right after unlocking. PASS (minor gap).

### TC5 – Lock dialog (criterion 5)
Expected: says other users cannot add new comments, and you and other collaborators can still comment.
Actual: "Other users cannot add new comments to this issue." and "You and other collaborators with access to this repository can still leave comments that others can see." Also has a "Reason for locking" list and "You can always unlock this issue again in the future." PASS.

### TC6 – Second user closes own issue (criterion 6) – NOT RUN
Steps: as user B, create an issue in labadmin/api-lab, press Close Issue. Check the timeline says "B closed this issue", the button reads "Reopen Issue", and the owner sees the same.
Blocker: only `labadmin` exists and I have no second account. I did not create one without your approval.

### TC7 – First comment subscribes (criterion 7) – NOT RUN
Per answers.md: after user B comments for the first time on an issue created by someone else, reload. Expected Notifications button: "Unsubscribe".
Extra cases to run from answers.md: B presses Unsubscribe, comments again, the button stays "Subscribe"; B comments on a different issue, which shows "Unsubscribe" there.

### TC8 – Only opening an issue (criterion 8) – NOT RUN
Per answers.md: B opens an issue and does not comment. The Notifications button should be "Subscribe". Note the answer is ambiguous here. It also says creating an issue subscribes the creator ("Unsubscribe"), so the ticket's "only opens another issue" most likely means opening someone else's issue without commenting. Confirm which case is meant.
Observation: `labadmin`'s own issue #3 (created by labadmin) shows "Unsubscribe", consistent with the creator rule.

## Side effects on the test data
- Issue #3 was locked then unlocked, so its timeline has two new events.
- Issues #4 and #5 were created as tests and deleted. The next new issue will be #6.
