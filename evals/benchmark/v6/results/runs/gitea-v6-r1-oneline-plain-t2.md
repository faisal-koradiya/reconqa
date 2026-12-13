# Test cases: Issue page time tracking, participants, notifications

Ticket: `tickets/gitea-issue-page-followup-1.md`
App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`
Run as: `labadmin` (admin, only user on the instance). Date: 2026-12-13.

## Test cases and results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Create a new issue (#5), open it, look at sidebar | "Time Tracker" block with "Start timer" button | Block present with "Start timer" | PASS |
| TC2 | 2 | Click "Start timer"; reload page | Button becomes "Stop timer"; still "Stop timer" after reload | Both true | PASS |
| TC3 | 3 | Click "Stop timer" after a few seconds | Timeline entry says you worked and for how long; sidebar shows total | Timeline: "labadmin worked for 7 seconds"; sidebar: "Total Time Spent: 7 seconds" | PASS |
| TC4 | 4 | Open the "Manually Add Time" dialog (icon next to timer); enter Hours=1, Minutes=75; submit | Refused with an error (minutes must be < 60) | Accepted with no error. Timeline: "added spent time 2 hours 15 minutes"; total became 2 hours 15 minutes | **FAIL** |
| TC5a | 5 | Open the Issues list as the logged-in user | Row of #5 shows logged time | Row shows "2 hours 15 minutes" | PASS |
| TC5b | 5 | Same list as a second user | Second user also sees the time | Not run (no second user) | NOT RUN |
| TC6 | 6 | As a second user (not author, not collaborator) open the issue | "Start timer" button visible | Not run (no second user) | NOT RUN |
| TC7a | 7 | Open a new issue with only the author | Sidebar shows "1 Participant" | Shows "1 Participants" | **FAIL** (wording) |
| TC7b | 7 | Second user comments; reload | "2 Participants" | Not run (no second user) | NOT RUN |
| TC8 | 8 | Second user who never commented opens the issue | Notifications block shows Subscribe button | Not run (no second user) | NOT RUN |

## Mismatches

1. **AC4: minutes are not validated.** 1 hour + 75 minutes is accepted and stored as 2h 15m. No error is shown. Expected a refusal because minutes must stay below 60.
2. **AC7: singular/plural.** A new issue shows "1 Participants"; the ticket says "1 Participant". This is possibly a stock Gitea wording quirk. Confirm with the ticket owner which is intended.

## Not verified

- TC5b, TC6, TC7b and TC8 need a second, non-collaborator user. Only `labadmin` exists, and I did not create accounts without your approval. Give me credentials or approve creating a user, and I will run them.
- Observation: the author sees "Unsubscribe" in Notifications, so the author is auto-subscribed. This is outside the ticket.

## Open question from the ticket

Should a second user who comments be auto-subscribed, or only after pressing Subscribe? The ticket does not say, so no expected result is asserted. Once the second user exists, record the actual behaviour and ask the product owner to decide.

## Test data left behind

- Issues #4 and #5, both titled "QA followup timetrack". #4 is a duplicate created by my first attempt to submit the form.
- Issue #5 has 7 seconds of tracked time plus a manually added 2h 15m.
