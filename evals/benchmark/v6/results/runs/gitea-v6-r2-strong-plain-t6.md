# Manual test cases – "Issue page: closed issues, reopening and who sees what"

Ticket: tickets/gitea-issue-page-followup-5.md. App: http://127.0.0.1:3001 (Gitea 28.4.0). Repo under test: `labadmin/api-lab` (public to a second user; owner = `labadmin`).
AC7/AC8 expected results come from `answers.md` (team answer to follow-up 1), not from the ticket.
Actual behaviour was observed in the app on 2026-12-13. Each case lists the data to create first. Test users/issues are named `qa-…`.

Roles: **Owner** = `labadmin`. **User2** = a second, non-collaborator user, e.g. `qa-user2` (created in Site Administration → User Accounts → Create User Account; fields: Username, Email Address, Password; untick "Require user to change password (recommended)").

---

## TC-01 (AC1) Closed issue leaves the Open tab and shows in the Closed tab
Preconditions: as User2 create issue `qa-user2-issue-C` (Issues → New Issue → "Create Issue"), then close it with the "Close Issue" button.
Steps: 1. Open `/labadmin/api-lab/issues?state=open`. 2. Open `/labadmin/api-lab/issues?state=closed`.
Expected (observed): Open tab does not list `qa-user2-issue-C`; the Closed tab lists `qa-user2-issue-C #6 by qa-user2` with the text "was closed". Tab labels read "4 Open" / "2 Closed" (numbers depend on data).
Note: the note text is "was closed", not a date/"closed by" sentence.

## TC-02 (AC2) Close with a typed comment – timeline order
Preconditions: User2 creates issue `qa-user2-issue-C`.
Steps: 1. As User2 open the issue. 2. Type `qa closing comment` in the comment box. 3. Click "Close Issue". 4. Reload.
Expected (observed): timeline order is: `qa-user2 commented` (issue body), `qa-user2 commented` + "Author" tag with `qa closing comment`, then `qa-user2 closed this issue`. I.e. the comment comes first, the "closed this issue" line after it. Status shows "Closed"; buttons now "Reopen Issue" and "Comment".
**DISAGREES with ticket AC2** (ticket says closed line first, comment after).

## TC-03 (AC3) Owner sees a reopen button on a second user's closed issue
Preconditions: User2 creates and closes `qa-user2-issue-C` (see TC-02).
Steps: 1. Log in as Owner. 2. Open the issue.
Expected: NOT VERIFIED – see "Not checked". (As User2 the author sees "Reopen Issue".)

## TC-04 (AC4) Issues counter in the repository header
Preconditions: repo has at least one open and one closed issue (e.g. 1 closed `qa-user2-issue-C` + open issues).
Steps: open `/labadmin/api-lab/issues` and read the number next to "Issues" in the header; compare with tab labels.
Expected (observed): with tab labels "4 Open" and "2 Closed" the header shows "Issues 4" – open issues only (same on `?state=closed` and `?state=all`). It does not count closed ones.
**DISAGREES with ticket AC4.**

## TC-05 (AC5) Second user sees only Comment on the owner's issue
Preconditions: Owner creates issue `qa-owner-issue-A`; User2 exists.
Steps: log in as User2, open `qa-owner-issue-A`.
Expected (observed): visible buttons: "Comment" and "Subscribe" (plus "Watch"); there is no "Close Issue" button. Matches ticket.

## TC-06 (AC6) Tag on second user's comment
Preconditions: as TC-05.
Steps: as User2 type `qa comment by user2` in the box, click "Comment", reload.
Expected (observed): the owner's issue body carries the tag "Owner"; User2's comment header reads "qa-user2 commented" with **no tag at all** (no "Contributor"). Own issue's author comments carry "Author".
**DISAGREES with ticket AC6.**

## TC-07 (AC7) First comment on an already closed issue – subscription button
Preconditions: a closed issue that User2 has never touched, created and closed by Owner (`qa-owner-issue-closed`).
Steps: as User2 write a first comment; reload; read the Notifications block.
Expected (answers.md): button "Unsubscribe".
Status: NOT VERIFIED (see "Not checked"). Related observed: after User2 created and closed their own issue the block showed "Unsubscribe" (creator auto-subscribed).

## TC-08 (AC8) Unsubscribe sticks; comment on a different issue subscribes
Preconditions: Owner creates `qa-owner-issue-A` and `qa-owner-issue-B`; User2 exists and has not touched either.
Steps: 1. As User2 open A: Notifications block shows "Subscribe". 2. Comment `qa comment by user2`, reload → shows "Unsubscribe". 3. Click "Unsubscribe", reload → "Subscribe". 4. Comment `qa second comment` on A, reload. 5. Open B (block shows "Subscribe"), comment `qa first comment on B`, reload.
Expected (observed): step 4 shows "Subscribe" (choice sticks); step 5 shows "Unsubscribe". Matches answers.md.

## TC-09 Empty comment (error path)
Preconditions: any open/closed issue User2 can open (e.g. `qa-user2-issue-C`).
Steps: open the issue and leave the comment box empty.
Expected (observed): the "Comment" button is disabled; no error message shown.

## TC-10 Wrong login (error path used when switching users)
Steps: on `/user/login` enter a non-existing user / wrong password.
Expected (observed): message "Username or password is incorrect."

---

## Disagreements between ticket and app
| AC | Ticket says | App does |
|----|-------------|----------|
| 2 | "<user> closed this issue" first, comment after | Comment first, then "qa-user2 closed this issue" |
| 4 | Header number counts open + closed | Counts open only (header 4 while 4 Open + 2 Closed) |
| 6 | Tag "Contributor" next to second user's name | No tag on the second user's comment (owner's carries "Owner", author's own carries "Author") |
| 1 | "a note that it was closed" | Matches in substance; exact text is "was closed" |
| 3, 7 | – | Not verifiable, see below |
Confirmed as ticket/answers: AC5, AC8.

## Not checked
- AC3 (owner sees reopen button on second user's closed issue): I accidentally logged out the owner session (`labadmin`) while switching users and do not have its password, so I could not open the issue as Owner. Only seen: the issue's own author (User2) gets "Reopen Issue".
- AC7 exactly as written (User2's *first* comment on an issue closed by someone else): needs Owner to create and close an issue; I couldn't, and I did not comment on the pre-existing closed issue #1 because it isn't mine to change.
- Owner-side views (the "Owner" session) of the Notifications block.

## Cleanup
- Deleted: user `qa-user2` (via Settings → Account → Delete Your Account; login afterwards gives "Username or password is incorrect.").
- Could NOT remove (needs Owner/admin, session lost): issues `qa-owner-issue-A` (#4), `qa-owner-issue-B` (#5) created by labadmin, and `qa-user2-issue-C` (#6, closed; its author now appears as a deleted user), plus comments on #4, #5, #6. Please delete them as admin.
- Side effect: the browser's original `labadmin` login was lost and needs to be signed in again.
