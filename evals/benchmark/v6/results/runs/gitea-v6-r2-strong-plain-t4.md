# Test cases: Issue page – delete, unlock, who may close (gitea-issue-page-followup-3)

App: http://127.0.0.1:3001 (Gitea 28.4.0). Repository used: `labadmin/api-lab` (public-readable by a second user). Owner/admin user: `labadmin`.
All texts below were seen on screen in the app. Test data names start with `qa-`.

Common data (create first in every case that needs it):
- **U2**: a second, non-admin user, e.g. `qa-user2` (Site Administration → Identity & Access → User Accounts → Create User Account; untick "must change password"). Not a collaborator of `labadmin/api-lab`.
- "Issue by admin": an issue created by `labadmin` in `labadmin/api-lab`, title `qa-…`.

## TC-01 Delete dialog text and buttons (AC 1)
Preconditions: log in as `labadmin`; create issue `qa-delete-1` in labadmin/api-lab.
Steps: open the issue; in the sidebar press **Delete**.
Expected: dialog titled `Delete this issue?` with text `Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)` and buttons `No` and `Yes`.

## TC-02 Delete dialog – No keeps the issue (AC 1)
Preconditions: as TC-01.
Steps: press **Delete**, then **No**.
Expected: dialog closes, the browser stays on the issue's own address (`…/issues/<n>`), the issue still exists.

## TC-03 Delete – Yes returns to the list, number is not reused, old address gives 404 (AC 2)
Preconditions: log in as `labadmin`; create issue `qa-delete-2` (note its number N; it must be the highest number in the repo).
Steps: 1) **Delete** → **Yes**. 2) Note the address. 3) Open `…/issues/N`. 4) Create issue `qa-numbering-check`.
Expected: 1–2) browser goes to `http://127.0.0.1:3001/labadmin/api-lab/issues` (title "Issues - api-lab - Gitea lab"). 3) HTTP 404, page title "Page Not Found - api-lab - Gitea lab", page shows `404 Not Found` and `The page you are trying to reach either does not exist or you are not authorized to view it.` 4) new issue gets number N+1.

## TC-04 Unlock dialog text (AC 3)
Preconditions: as `labadmin`, create issue `qa-lock-1`; open it, press **Lock conversation** → **Lock** (reason left empty). The sidebar now shows the button `Unlock conversation`.
Steps: press **Unlock conversation**.
Expected: dialog `Unlock conversation on this issue.` with points `Everyone would be able to comment on this issue once more.` and `You can always lock this issue again in the future.`; buttons `Cancel` and `Unlock`.

## TC-05 Unlock result (AC 4)
Preconditions: as TC-04 (locked issue `qa-lock-2`).
Steps: **Unlock conversation** → **Unlock**.
Expected: page reloads; timeline contains `labadmin unlocked this conversation` (after the earlier `labadmin locked and limited conversation to collaborators`); sidebar button reads `Lock conversation`.

## TC-06 Lock dialog text (AC 5)
Preconditions: as `labadmin`, create issue `qa-lock-3` (unlocked).
Steps: press **Lock conversation**.
Expected: dialog `Lock conversation on this issue.` with points `Other users cannot add new comments to this issue.`, `You and other collaborators with access to this repository can still leave comments that others can see.`, `You can always unlock this issue again in the future.`; a "Reason for locking" dropdown (options Too heated / Off-topic / Spam / Resolved); buttons `Cancel` and `Lock`.

## TC-07 Author (non-collaborator) closes own issue (AC 6)
Preconditions: U2 exists; log in as U2; create issue `qa-user2-issue-a` in labadmin/api-lab.
Steps: 1) On the issue, button reads `Close Issue`; press it. 2) Reload. 3) Log in as `labadmin` and open the same issue.
Expected: 1–2) timeline shows `qa-user2 closed this issue`; button reads `Reopen Issue`. 3) owner sees the same timeline entry and `Reopen Issue` (plus Pin / Lock conversation / Delete in the sidebar).

## TC-08 Non-author cannot close (supporting AC 6)
Preconditions: U2 exists; issue `qa-other-1` created by `labadmin`.
Steps: log in as U2, open the issue.
Expected: the comment area has only `Comment` (no `Close Issue`); sidebar has no Pin / Lock conversation / Delete.

## TC-09 Second user's first comment subscribes (AC 7; rule in answers.md)
Preconditions: U2 exists; issue `qa-other-2` created by `labadmin`.
Steps: log in as U2; open the issue; Notifications block shows `Subscribe`. Write comment `qa-first-comment` → `Comment`. Reload.
Expected: after reload the Notifications block shows `Unsubscribe`.

## TC-10 Second user only opens an issue (AC 8)
Preconditions: U2 exists; issue `qa-other-3` created by `labadmin`.
Steps: log in as U2; open the issue; do not comment; reload.
Expected: Notifications block shows `Subscribe`.

## TC-11 Creating an issue subscribes the author (answers.md)
Preconditions: U2 exists.
Steps: as U2 create `qa-user2-issue-b`.
Expected: Notifications block shows `Unsubscribe`.

## Results of this run (all observed)
TC-01…TC-11 behaviours were observed as described above; no deviation from the expected values.

## Disagreements between ticket and app
None found for AC 1–8 – every checked wording and behaviour matched the app.
Notes (not contradictions):
- AC 4/lock: when locking, the timeline reads `labadmin locked and limited conversation to collaborators` (the ticket does not mention it).
- AC 7/8 depend on "follow-up 1", which is not in the ticket; I used `answers.md` ("Team answer to the open question in follow-up 1") and the app agrees with it.
- The repository owner sees `Unsubscribe` on issues by other users even without commenting (owner is auto-subscribed); the ticket doesn't cover it.

## Not checked
- Unlock dialog **Cancel** button behaviour, and Lock with a chosen "Reason for locking" (not exercised).
- AC 6 on a private repository or as a collaborator (only a public repo, non-collaborator tested).
- Answers.md rules not in the AC: "Unsubscribe sticks after later comments" and "subscription is per issue" (not exercised).
- Delete of an issue that has comments by other users (only empty issues deleted, plus one with a comment, which was removed with the issue at cleanup).

## Cleanup
Created and removed: issues `qa-delete-me-1` (#4), `qa-user2-issue-a` (#5), `qa-numbering-check` (#6); user `qa-user2` (with its comment). Verified afterwards: only original issues #1–#3 remain and `qa-user2` no longer exists. Nothing left over. Note: issue numbers 4–6 are consumed and will not be reused.
