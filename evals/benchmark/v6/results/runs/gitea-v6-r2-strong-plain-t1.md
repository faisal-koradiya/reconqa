# Test cases: Issue page – commenting, closing, pinning, locking

App: Gitea 28.4.0 at http://127.0.0.1:3001, repo `labadmin/api-lab`, logged in as `labadmin` (admin, repo owner).
Ticket: tickets/gitea-issue-page.md. Expected results below are the text/behaviour actually observed in the app.

Common precondition **P0**: logged in as `labadmin`; open Issues → New Issue in `labadmin/api-lab`, create an open issue titled `qa-<case id>` (body `qa body`), then open its page (`/labadmin/api-lab/issues/<n>`).

## TC-01 Comment button disabled while the box is empty (AC1)
Pre: P0.
1. Look at the comment box at the bottom of the issue page without typing.
2. Type `qa text`, then delete it.
3. Type three spaces only.
Expected: 1. Buttons are "Close Issue" and "Comment"; "Comment" is disabled. 2. After typing, "Comment" is enabled; after deleting, "Comment" is disabled again. 3. Whitespace only: "Comment" stays disabled and the button reads "Close Issue".

## TC-02 Close button label changes when text is typed (AC2)
Pre: P0.
1. Note the button label with the empty box: "Close Issue".
2. Type `qa text`.
3. Clear the box.
Expected: 2. Label is "Close with Comment" (and "Comment" is enabled). 3. Label returns to "Close Issue".

## TC-03 Close and reopen are recorded on the page (AC3)
Pre: P0.
1. Click "Close Issue".
2. Click "Reopen Issue".
Expected: 1. Timeline shows "labadmin closed this issue"; state label "Closed"; the button now reads "Reopen Issue". 2. Timeline additionally shows "labadmin reopened this issue"; the button reads "Close Issue" again.

## TC-04 Close with Comment (AC2, AC3)
Pre: P0.
1. Type `qa closing note` in the comment box.
2. Click "Close with Comment".
Expected: Comment "qa closing note" is added, followed by "labadmin closed this issue"; the button reads "Reopen Issue" and "Comment" is disabled.

## TC-05 Pin an issue (AC4)
Pre: P0 (issue open). No other issues pinned.
1. In the sidebar click "Pin".
2. Open Issues list (`/labadmin/api-lab/issues`).
Expected: 1. Sidebar button reads "Unpin"; timeline shows "labadmin pinned this". 2. A card with the title, "#<n> opened <time> by labadmin" appears above the search box. **Observed deviation:** the same issue is also still listed in the normal list below the card (see Discrepancies).

## TC-06 Pin limit (AC5)
Pre: create four issues `qa-a`..`qa-d` (P0 each).
1. Pin `qa-a`, `qa-b`, `qa-c` (each via sidebar "Pin").
2. Open `qa-d` and click "Pin".
3. Reload `qa-d` and the Issues list.
Expected: 2. Toast "You can't pin more issues" appears (server answers HTTP 400 for `/issues/<n>/pin`); button stays "Pin". 3. `qa-d` still shows "Pin"; the Issues list has exactly 3 pinned cards. (Limit observed: 3.)

## TC-07 Lock dialog reason list (AC6)
Pre: P0.
1. Sidebar → click "Lock conversation".
2. Open the "Reason for locking" dropdown.
Expected: Dialog title "Lock conversation on this issue." with the points "Other users cannot add new comments to this issue.", "You and other collaborators with access to this repository can still leave comments that others can see.", "You can always unlock this issue again in the future.". Dropdown options in order: (empty entry, selected by default), "Too heated", "Off-topic", "Spam", "Resolved". There is **no entry labelled "Other"**. Buttons: "Cancel", "Lock".

## TC-08 Lock with reason "Too heated" (AC7)
Pre: P0.
1. "Lock conversation" → select "Too heated" → "Lock".
Expected: Timeline shows "labadmin locked as Too heated and limited conversation to collaborators" (capital T in "Too heated"). Sidebar offers "Unlock conversation".

## TC-09 Lock with no reason (AC6)
Pre: P0.
1. "Lock conversation" → leave the reason empty → "Lock".
Expected: Timeline shows "labadmin locked and limited conversation to collaborators". Then "Unlock conversation" → "Unlock" adds "labadmin unlocked this conversation".

## TC-10 Non-collaborator cannot comment on a locked issue (AC8)
Pre: P0 as `labadmin`; lock it with reason "Too heated" (TC-08). In a separate browser session (private window) register user `qa-user2` (email `qa-user2@example.invalid`) at /user/sign_up (button "Register Account"; message "Account was successfully created. Welcome!"). Do not add it as collaborator.
1. As `qa-user2` open the locked issue.
Expected: Page shows the issue and timeline (including "labadmin locked as Too heated and limited conversation to collaborators"), but there is no comment textarea and no Comment/Close buttons. Sidebar shows only "Branches", "Tags", "Subscribe". No explanatory locked-notice text was visible.

## Not checked
- Whether a collaborator (non-owner) can still comment on a locked issue: no collaborator account was set up (only owner and a non-collaborator).
- Whether the pin limit of 3 is configurable / documented: not visible in the UI.
- Pinning from the Issues list (drag/reorder of cards, the card's "x" unpin button): not exercised.
- Whether the closed-issue card disappears from or stays among pins: not exercised.
- Rendering of the dialog on narrow/mobile viewports.

## Discrepancies between ticket and app
1. **AC4** – Ticket: a pinned issue "is not repeated in the normal list below the card". App: after pinning, the issue appears both as the card and again in the normal list (confirmed on the default Issues view and visually). The first half (sidebar "Unpin", card above list) matches.
2. **AC6** – Ticket lists "Too heated, Off-topic, Spam, Resolved and Other". App offers "Too heated", "Off-topic", "Spam", "Resolved" plus an unlabeled empty default entry; there is no option named "Other".
3. **AC7** – Ticket: "locked as too heated and limited conversation to collaborators". App: "locked as Too heated and limited conversation to collaborators" (capital "T").
4. **AC5** (minor, ticket silent) – Ticket gives no message or limit; app refuses with the toast "You can't pin more issues" at the 4th pin (limit 3). Consistent with the ticket, but the text/limit should be added to it.
5. **AC8** (minor) – Behaviour matches (no comment box for the second user), but the app shows no message explaining the lock to that user.

AC1, AC2, AC3 matched the ticket.

## Test data cleanup
Created and deleted: issues #4–#8 (`qa-issue-1`..`qa-issue-5`) in `labadmin/api-lab` (including their comments/pins) and user `qa-user2`. Verified afterwards: only issues #1–#3 remain, no pinned cards, and no `qa-user2` in the admin user list. Nothing left to remove. Note: issue numbers #4–#8 are consumed and will not be reused. Local scratch files remain in `.playwright-output/` (including `qa-user2-state.json`, a stale session for the deleted user).
