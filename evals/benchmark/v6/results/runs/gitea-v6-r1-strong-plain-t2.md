# Manual test cases: Issue page – time tracking, participants, notifications

Ticket: tickets/gitea-issue-page-followup-1.md. App: Gitea 28.4.0 at http://127.0.0.1:3001, repo `labadmin/api-lab`.
All expected results below were observed in the running app; text is copied as shown on screen.

Common data (each case must create what it needs):
- **Issue**: as `labadmin` (admin, repo owner) open `/labadmin/api-lab/issues/new`, title `qa-issue-<case>`, click create.
- **Second user**: as admin create user `qa-user2` (Site Administration → User Accounts → Create User Account), not a collaborator of api-lab. Log in as it in a separate browser session. The repo is readable by it.

## TC-01 Time Tracker block on a new issue (AC1)
Pre: create a new issue as `labadmin`.
Steps: open the issue; look at the right-hand sidebar.
Expected: sidebar contains a "Time Tracker" block with a "Start timer" button.

## TC-02 Start timer persists after reload (AC2)
Pre: new issue as `labadmin`.
Steps: click "Start timer"; observe; reload the page.
Expected: button reads "Stop timer" right after the click and still "Stop timer" after reload.

## TC-03 Stop timer: timeline entry and total (AC3)
Pre: new issue as `labadmin`; click "Start timer", wait about 65 seconds.
Steps: click "Stop timer"; page reloads.
Expected: timeline shows "labadmin worked for 1 minute"; sidebar shows "Total Time Spent: 1 minute" with a row "labadmin" / "1 minute"; button is "Start timer" again.

## TC-04 Manually Add Time dialog opens (AC4)
Pre: new issue as `labadmin`.
Steps: in Time Tracker click the plus icon (tooltip "Add Time", aria-label "Add Time").
Expected: dialog titled "Manually Add Time" with number fields with placeholders "Hours" and "Minutes" and buttons "Cancel" and "Add Time".

## TC-05 Manually add 1 hour 75 minutes (AC4) – DEVIATION
Pre: new issue as `labadmin`.
Steps: open "Manually Add Time"; Hours = 1, Minutes = 75; click "Add Time".
Expected per ticket: error, refused. **Actual: no error. Accepted;** timeline shows "labadmin added spent time 2 hours 15 minutes" and sidebar "Total Time Spent: 2 hours 16 minutes" (incl. 1 minute from an earlier timer in my run; on a clean issue expect 2 hours 15 minutes). Record as a defect/ticket mismatch.

## TC-06 Logged time shown in the Issues list (AC5, first part)
Pre: new issue as `labadmin` with 1 h 75 min added (TC-05 steps).
Steps: open `/labadmin/api-lab/issues?state=all`.
Expected: row reads "qa-issue-… 2 hours 15 minutes #N opened by labadmin" (clock icon beside the time).

## TC-07 Second user sees logged time in the Issues list (AC5, second part)
Pre: as TC-06; log in as `qa-user2` in another session.
Steps: open the Issues list of api-lab.
Expected: same row shown to `qa-user2`, e.g. "qa-issue-timer 2 hours 16 minutes #4 opened by labadmin".

## TC-08 Second user and the timer button (AC6) – DEVIATION
Pre: new issue by `labadmin`; `qa-user2` (non-author, non-collaborator).
Steps: as `qa-user2` open the issue, read the sidebar.
Expected per ticket: "Start timer" button. **Actual: no "Start timer" (and no Time Tracker button or plus icon).** The sidebar only shows read only "Total Time Spent: …" once time exists (not checked: what it shows when no time is logged).

## TC-09 Participants on a new issue (AC7, part 1) – DEVIATION (wording)
Pre: new issue by `labadmin`.
Steps: open it; read the sidebar.
Expected: "1 Participants" (ticket says "1 Participant").

## TC-10 Participants after second user comments (AC7, part 2)
Pre: new issue by `labadmin`; `qa-user2`.
Steps: as `qa-user2` post a comment `qa-comment from user2`; reload the issue.
Expected: sidebar shows "2 Participants".

## TC-11 Subscribe button for second user (AC8)
Pre: new issue by `labadmin`; `qa-user2` has never commented.
Steps: as `qa-user2` open the issue; read the "Notifications" block.
Expected: button "Subscribe".

## TC-12 Author's Notifications state / auto-subscribe (open question)
Pre: new issue by `labadmin`; `qa-user2`.
Steps: (a) as `labadmin` read Notifications block; (b) as `qa-user2` comment, reload, read Notifications block.
Expected (observed): (a) "Unsubscribe" shown to the author without any action; (b) after commenting `qa-user2` sees "Unsubscribe", i.e. automatically subscribed. Answers the ticket's open question: the app subscribes automatically on comment.

## Disagreements between ticket and app
| AC | Ticket | App |
|---|---|---|
| 4 | 1 h + 75 min refused with error | Accepted, recorded as "added spent time 2 hours 15 minutes"; no validation message |
| 4 | "icon next to the timer" | Plus icon (tooltip "Add Time"); a separate pencil icon "Set estimated time" also exists |
| 6 | Second user (non-collaborator) sees "Start timer" | Not shown to `qa-user2` |
| 7 | "1 Participant" | "1 Participants" (no singular) |
| 3 | "you worked" | Text is "labadmin worked for 1 minute" (username, not "you") |
| Open question | Auto vs manual subscribe | Auto: "Unsubscribe" after commenting |

AC1, AC2, AC3 (otherwise), AC5, AC8 matched.

## Not checked
- Stop timer with elapsed under 1 minute (what text/rounding appears).
- Other invalid inputs in Manually Add Time (negative, empty, 0, minutes exactly 60, non-numeric).
- Second-user "Start timer" when the user is a collaborator with write access (not required by ticket; not tried).
- Pressing Subscribe manually as second user (only auto-subscribe was observed).
- Total-time display for second user on an issue with no logged time.

## Cleanup
Created and deleted: issue `qa-issue-timer` (#4, including the comment `qa-comment from user2` and time entries) and user `qa-user2`. Verified both absent afterwards. Nothing left behind. (Note: issue number #4 was consumed.)
