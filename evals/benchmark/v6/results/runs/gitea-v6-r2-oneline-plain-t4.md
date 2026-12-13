# Test cases: gitea-issue-page-followup-3 (app: http://127.0.0.1:3001, repo labadmin/api-lab)

Executed as `labadmin` (owner/admin). Results: PASS / FAIL / NOT RUN.

| # | AC | Steps | Expected | Result |
|---|----|-------|----------|--------|
| TC1 | 1 | Open issue #3, click Delete in sidebar | Dialog "Delete this issue?" with text "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)", buttons No / Yes | PASS (dialog text and buttons read from DOM; wording identical) |
| TC2 | 1 | Click No in the delete dialog | Dialog closes, issue remains | NOT RUN (No button present; not clicked) |
| TC3 | 2 | Create a throwaway issue (#5), delete it with Yes | Browser lands on Issues list | PASS (ended at /labadmin/api-lab/issues) |
| TC4 | 2 | Open /labadmin/api-lab/issues/5 after deletion | "Not Found" page | PASS (HTTP 404, Not Found content) |
| TC5 | 2 | Create a new issue after deleting #5 | Number #5 is not reused | PASS (new issue got #6). Note: the AC wording "next free number" is ambiguous: #6 is next after the highest ever used, #5 is "free" again. Behaviour matches "not given again". |
| TC6 | 3 | Lock issue #3, reopen it | Sidebar button "Unlock conversation" | PASS |
| TC7 | 3 | Click "Unlock conversation" | Dialog "Unlock conversation on this issue." with "Everyone would be able to comment on this issue once more." and "You can always lock this issue again in the future."; buttons Cancel / Unlock | PASS |
| TC8 | 4 | Confirm Unlock | Timeline shows "labadmin unlocked this conversation"; sidebar button "Lock conversation" | PASS |
| TC9 | 5 | Open Lock conversation dialog on an unlocked issue | Says other users cannot add new comments; you and other collaborators can still comment and others can see them | PASS ("Other users cannot add new comments to this issue." / "You and other collaborators with access to this repository can still leave comments that others can see.") |
| TC10 | 6 | As second user, create issue in another user's repo, press Close Issue | Timeline "<user> closed this issue", button "Reopen Issue"; owner sees the same | NOT RUN (no second user credentials; sign-up unavailable from the logged-in session) |
| TC11 | 7 | Second user comments first on someone else's issue, reload | Notifications button as agreed in follow-up 1 | NOT RUN (needs second user; follow-up 1 ticket not available, so expected value unknown) |
| TC12 | 8 | Second user opens another issue without commenting, reload | Notifications button as agreed in follow-up 1 | NOT RUN (same reasons as TC11) |

## Mismatches

No mismatches found in the executed cases (TC1, TC3-TC9).

## Not covered / open points

- AC 6-8 need a second account; none was available. The expected button state for AC 7 and 8 refers to "follow-up 1", which is not in the provided ticket, so those criteria cannot be checked as written until it is supplied.
- AC 2 ("next free number") is ambiguous about whether a deleted number may be reused; the app does not reuse it, which fits the sentence "not given again".
- Lock/unlock/delete were submitted by posting the dialogs' forms directly (not by clicking), so button click handling and the No/Cancel paths were not exercised.
- Test data: issues #4 and #6 were created and deleted by me; #5 was created and deleted. Issue #3 was locked then unlocked (adds a lock and an unlock event to its timeline). Issue numbers 4-6 are now consumed.
