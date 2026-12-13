# Manual test cases – Issue page: time tracking, participants and notifications

Ticket: tickets/gitea-issue-page-followup-1.md. App: Gitea 28.4.0 at http://127.0.0.1:3001.
Expected results below are what I saw in the app, with labels copied as shown on screen.

Common preconditions (each case repeats what it needs):
- **Admin** = labadmin (already logged in), owner of the repo.
- **Repo** = a public repository `qa-repo` owned by labadmin (created with a README).
- **Issue** = a new issue titled `qa-issue-1` in qa-repo, created by labadmin.
- **User2** = user `qa-user2` (created via Site Administration → User Accounts), not the author, not a collaborator, logged in in a separate browser session/profile.

---

## TC-01 Time Tracker block on a new issue (AC1)
Preconditions: Admin logged in; create Repo and Issue.
Steps: Open the issue; look at the right-hand sidebar.
Expected: Sidebar has a "Time Tracker" heading with a pencil icon (tooltip "Set estimated time") and a "Start timer" button. No "Total Time Spent" line is shown yet.

## TC-02 Start timer, state persists after reload (AC2)
Preconditions: Admin; create Repo and Issue.
Steps: 1. Click "Start timer". 2. Reload the page (F5).
Expected: After step 1 the button reads "Stop timer" and a trash icon (tooltip "Discard timer") appears next to it. After reload it is still "Stop timer".

## TC-03 Stop timer: timeline entry and total (AC3)
Preconditions: Admin; create Repo and Issue; click "Start timer", wait ~10 seconds.
Steps: Click "Stop timer".
Expected: Button returns to "Start timer" with a "+" icon next to it. Sidebar shows "Total Time Spent: 10 seconds" and a row "labadmin / 10 seconds". Timeline shows "labadmin started working" and "labadmin worked for 10 seconds".

## TC-04 Manually Add Time dialog opens (AC4)
Preconditions: Admin; create Repo and Issue. No timer running (the "+" icon is only shown next to "Start timer"; it is not shown while the timer runs).
Steps: Click the "+" icon next to "Start timer".
Expected: Dialog titled "Manually Add Time" with two number fields (placeholders "Hours" and "Minutes") separated by ":" and buttons "Cancel" and "Add Time".

## TC-05 Add time 1 hour 75 minutes (AC4) – ticket says it is refused
Preconditions: Admin; create Repo and Issue.
Steps: Open the dialog (TC-04), enter Hours 1, Minutes 75, click "Add Time".
Expected (observed): NO error. Dialog closes; timeline shows "labadmin added spent time 2 hours 15 minutes"; sidebar "Total Time Spent: 2 hours 15 minutes". (Ticket expects a refusal – see discrepancies.)

## TC-06 Add time with minutes 60 (AC4 limit)
Preconditions: Admin; create Repo and Issue.
Steps: Hours 0, Minutes 60, "Add Time".
Expected (observed): Accepted; timeline "labadmin added spent time 1 hour".

## TC-07 Add time with no time entered (AC4 error path)
Preconditions: Admin; create Repo and Issue.
Steps: Hours 0, Minutes 0, click "Add Time".
Expected: Red toast "No time was entered." Dialog stays open; no time is added.

## TC-08 Add time with empty / negative values (AC4 error path)
Preconditions: Admin; create Repo and Issue.
Steps: Try (a) both fields empty, (b) Hours -1 Minutes 0, (c) Hours 0 Minutes -5, "Add Time".
Expected: Nothing is added. NOTE: I only observed the server returning HTTP 400 for these when posting the form; I did not see the on-screen message, so record the message you see.

## TC-09 Logged time shown in Issues list (AC5, author)
Preconditions: Admin; create Repo and Issue; add 1 hour 75 minutes plus 1 hour via the dialog (total 3 hours 15 minutes in my run, after also a 10 s timer).
Steps: Open qa-repo → Issues.
Expected: Issue row shows a clock icon and "3 hours 15 minutes" at the right; the list header shows the same total next to the "2 Open"/"0 Closed" toggles. An issue with no time shows nothing.

## TC-10 Second user sees time in Issues list (AC5)
Preconditions: As TC-09; User2 exists and is logged in.
Steps: As User2 open labadmin/qa-repo → Issues.
Expected: Row for the issue shows "3 hours 15 minutes". (Header total was not shown to User2: list header only had "Labels", "Milestones", "New Issue".)

## TC-11 Second user and the timer button (AC6) – ticket says "Start timer"
Preconditions: Repo and Issue by Admin; User2 created (not collaborator), logged in.
Steps: As User2 open the issue; look at the sidebar.
Expected (observed): No "Time Tracker" heading and no "Start timer" button. Existing logged time is shown as "Total Time Spent: …" with per-user rows.

## TC-12 Participants for a new issue (AC7)
Preconditions: Admin; create Repo and Issue.
Steps: Open the issue.
Expected: Sidebar shows "1 Participants" (sic – plural form with a count of 1) and one avatar.

## TC-13 Participants after second user comments (AC7)
Preconditions: Repo and Issue; User2 logged in.
Steps: As User2 write comment `qa comment from user2` and click "Comment". Reopen the issue.
Expected: "2 Participants".

## TC-14 Notifications button for non-commenting second user (AC8)
Preconditions: Repo and Issue; User2 logged in, has never commented.
Steps: As User2 open the issue.
Expected: Under "Notifications" a "Subscribe" button.

## TC-15 Author's Notifications state (extra)
Preconditions: Admin; create Repo and Issue.
Expected: "Notifications" block shows "Unsubscribe" (author is auto-subscribed).

## TC-16 Open question: subscription after commenting
Preconditions: As TC-13.
Steps: After User2 comments, reopen the issue as User2.
Expected (observed): Notifications button reads "Unsubscribe", i.e. commenting subscribes automatically. Needs product decision (ticket open question).

---

## Disagreements between ticket and app
| AC | Ticket says | App does |
|----|-------------|----------|
| 4 | 1 hour + 75 minutes is refused with an error, minutes must stay below 60 | Accepted without error and recorded as 2 hours 15 minutes. Minutes 60 also accepted (added "1 hour"). The only error seen is "No time was entered." for 0/0. |
| 6 | Second user (not author, not collaborator) sees "Start timer" | No Time Tracker heading / "Start timer" button is shown to that user. |
| 7 | "1 Participant" | Shows "1 Participants" (and "2 Participants" for two – this part matches). |
| 3 | Timeline says you worked and for how long | Matches ("labadmin worked for 10 seconds"); also an extra "labadmin started working" entry. Not a conflict, noted. |
| 8 / open question | Auto-subscribe unspecified | Commenting subscribes automatically ("Unsubscribe" shown). |

Agreeing with the ticket: AC1, AC2, AC3, AC5 (author and second user), AC8 (Subscribe shown), AC7 "2 Participants".

## Not checked
- AC4 on-screen messages for empty, negative and non-numeric input: only saw HTTP 400 responses, not the message.
- AC6 for a collaborator or repo with time tracking disabled; whether the second user can start a timer by other means.
- AC3 with a long-running timer (hours) – formatting not checked.
- AC5 time display for closed issues, and the list header total for the second user beyond what is noted.
- The "Set estimated time" pencil, "Discard timer" and other sidebar items were not exercised.
- Notification emails/inbox content for subscribers.

## Test data cleanup
Created: user `qa-user2`, repo `labadmin/qa-repo` (issues #1 and #2, both titled `qa-issue-1`, #1 was an accidental duplicate), comment by qa-user2. Deleted: user and repo (and with them all issues/comments/time entries); confirmed both return 404 and are absent from the admin lists. Nothing left behind. One extra browser session context for qa-user2 was opened and may remain until the browser closes.
