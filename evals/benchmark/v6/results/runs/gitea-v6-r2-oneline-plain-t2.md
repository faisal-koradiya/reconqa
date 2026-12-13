# Test cases: issue page time tracking, participants, notifications

Ticket: `tickets/gitea-issue-page-followup-1.md`
App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, tested 2026-12-13.
Users: `labadmin` (admin, repo owner/author), `qa_user2` (plain user, not a collaborator, created for this test).
Test data: issue #4 "QA time tracking ticket check" (created by labadmin).
Repo setting seen: time tracker enabled, `allow_only_contributors_to_track_time = true`.

## Results summary

| AC | Result |
|----|--------|
| 1 | PASS |
| 2 | PASS |
| 3 | PASS |
| 4 | **FAIL** |
| 5 | PASS |
| 6 | **FAIL** |
| 7 | PASS with a wording difference |
| 8 | PASS |

## Test cases

### TC1 (AC1): New issue shows Time Tracker with "Start timer"
1. As labadmin, create a new issue and open it.
2. Look at the right sidebar.
- Expected: a "Time Tracker" block with a "Start timer" button.
- Actual: as expected. **PASS**

### TC2 (AC2): Timer state survives reload
1. On issue #4 press "Start timer".
2. Reload the page.
- Expected: the button reads "Stop timer", before and after the reload.
- Actual: the button was "Stop timer" after the reload. **PASS**

### TC3 (AC3): Stopping the timer logs the time
1. Press "Stop timer".
- Expected: the timeline shows that you worked and for how long, and the sidebar shows the total time spent.
- Actual: the timeline shows "labadmin worked for 6 seconds". The sidebar shows "Total Time Spent: 6 seconds". **PASS**

### TC4 (AC4): Manual time with minutes of 60 or more is refused
1. Click the icon next to the timer. The "Manually Add Time" dialog opens with Hours and Minutes.
2. Enter Hours = 1 and Minutes = 75, then press "Add Time".
- Expected: an error, because minutes must be below 60.
- Actual: **FAIL**. The server accepted it (`POST /labadmin/api-lab/issues/4/times/add` returned 200 with `{"redirect":""}`). The timeline shows "labadmin added spent time 2 hours 15 minutes", and the total went from 6 seconds to 2 h 15 min. The 75 minutes were added in full. The inputs are plain `type=number` fields with no `max`.
- Note: I sent the request directly with `fetch` from the logged-in page, not by typing in the dialog, so a client-side check in the dialog was not exercised. The server accepted the values either way.
- Cleanup: the 1h 75m entry is still on issue #4.

### TC5 (AC5): Logged time appears in the Issues list
1. As labadmin, open Issues for `api-lab`.
2. Repeat as qa_user2.
- Expected: row #4 shows the logged time for both users.
- Actual: both see "QA time tracking ticket check 2 hours 15 minutes #4 opened by labadmin". **PASS**

### TC6 (AC6): A non-collaborator second user sees "Start timer"
1. Log in as qa_user2, who is not the author and not a collaborator.
2. Open issue #4 and look at the Time Tracker block.
- Expected: a "Start timer" button.
- Actual: **FAIL**. The sidebar shows only "Total Time Spent: 2 hours 15 minutes" and the time entries. There is no Start timer button and no manual-add icon.
- Likely cause: the repo setting `allow_only_contributors_to_track_time` is on. Either the ticket or the setting needs to change. Ask the product owner which is intended.

### TC7 (AC7): Participants count
1. As labadmin (the author), open a new issue with no comments. Check the Participants line.
2. As qa_user2, post a comment on issue #4.
3. Reload issue #4 and check the Participants line.
- Expected: "1 Participant" at first, then "2 Participants".
- Actual: the count and the update are correct, but the singular label reads "1 Participants" (with an "s"). **PASS** on behaviour, with a minor wording mismatch with the ticket.

### TC8 (AC8): Subscribe button for a user who never commented
1. As qa_user2, before commenting, open issue #4 and look at the Notifications block.
- Expected: a "Subscribe" button.
- Actual: the "Subscribe" button is shown. **PASS**

## Open question (observed behaviour)
The ticket asks whether commenting should subscribe the user automatically. In this app it does. After qa_user2 commented, the Notifications block changed from "Subscribe" to "Unsubscribe" without the user pressing anything. The ticket should state this as the intended behaviour, or the app should change.

## Mismatches
1. **AC4:** 1 hour 75 minutes is accepted and stored as 2 h 15 min, not refused.
2. **AC6:** a non-collaborator second user gets no "Start timer" button, because of the repo setting that restricts time tracking to contributors.
3. **AC7 (minor):** the label reads "1 Participants", not "1 Participant".
4. **Open question:** commenting auto-subscribes the commenter.

## Not tested
- The "Manually Add Time" dialog was not driven by typing into its fields. See the note under TC4.
- I did not check what the Start timer button shows for a second user who is a collaborator.

## Side effects on the lab instance
- Created issue #4 in labadmin/api-lab, with 6 s of tracked time, a 1h 75m manual entry, and a comment from qa_user2.
- Created user `qa_user2` (non-admin).
