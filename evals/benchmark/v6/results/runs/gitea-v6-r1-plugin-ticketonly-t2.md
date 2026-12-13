# Test cases: Issue page, time tracking, participants and notifications

Ticket: tickets/gitea-issue-page-followup-1.md · Atlas: issue-page.md · Checked live: 2026-12-13

Notes: the "Participants" label is shown plural even for one ("1 Participants"). "Second user" means a freshly registered account (not author, not collaborator); register it with a name from test-data.

## Checked in the app
- AC1: created a new issue as labadmin, opened it → sidebar has the Time Tracker block with «Start timer» (also «Set estimated time», «Add Time»).
- AC2: clicked «Start timer» → button became «Stop timer» (plus «Discard timer»); reloaded → still «Stop timer».
- AC3: clicked «Stop timer» → timeline "labadmin worked for 6 seconds now"; sidebar "Total Time Spent: 6 seconds".
- AC4: clicked «Add Time» → dialog «Manually Add Time» with «Hours» and «Minutes»; entered 1 and 75, clicked «Add Time» → accepted, no error; timeline "labadmin added spent time 2 hours 15 minutes now".
- AC5: Issues list row of the issue shows "2 hours 15 minutes" as labadmin and as the second user.
- AC6: as second user opened the issue → no Time Tracker block, no «Start timer», no «Add Time»; only "Total Time Spent: 2 hours 15 minutes".
- AC7: author view shows "1 Participants"; after the second user commented it shows "2 Participants".
- AC8: second user (no comment yet) sees «Subscribe» under «Notifications».
- Open question: after commenting, the second user's button is «Unsubscribe» (auto-subscribed).

### TC-TIME-001 Time Tracker block with Start timer on a new issue
**Priority:** High · **Area:** Time tracking · **Source:** AC1 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; create a new issue in the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new issue and look at the right-hand sidebar | The sidebar shows a «Time Tracker» block with a «Start timer» button |

---

### TC-TIME-002 Timer state survives reload
**Priority:** High · **Area:** Time tracking · **Source:** AC2 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Start timer» in the sidebar | The button becomes «Stop timer»; the timeline shows a "started working" line |
| 2 | Reload the page | The sidebar still shows «Stop timer» |

---

### TC-TIME-003 Stopping the timer logs time
**Priority:** High · **Area:** Time tracking · **Source:** AC3 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; create a new issue, open it and click «Start timer».

| # | Step | Expected |
|---|---|---|
| 1 | Wait a few seconds, then click «Stop timer» | The timeline shows a "worked for" line with the elapsed duration |
| 2 | Look at the sidebar | "Total Time Spent:" shows the same duration; the button is «Start timer» again |

---

### TC-TIME-004 Manual time with minutes of 60 or more is refused
**Priority:** High · **Area:** Time tracking · **Source:** AC4 + atlas issue-page.md, mismatch row 1
**Preconditions:** Logged in as the repository owner; create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Time» in the sidebar | The dialog «Manually Add Time» opens with «Hours» and «Minutes» fields |
| 2 | Type 1 in «Hours» and 75 in «Minutes», click «Add Time» in the dialog | An error is shown and no time is logged (per ticket, currently fails: the app accepts it and logs "2 hours 15 minutes" in total with 6 seconds already tracked, mismatch row 1) |

---

### TC-TIME-005 Manual time with valid minutes is logged
**Priority:** Medium · **Area:** Time tracking · **Source:** AC4 + atlas issue-page.md
**Preconditions:** Logged in as the repository owner; create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Time», type 1 in «Hours» and 15 in «Minutes», click «Add Time» in the dialog | The timeline shows "added spent time 1 hour 15 minutes"; "Total Time Spent:" shows 1 hour 15 minutes |

---

### TC-TIME-006 Cancel in the manual time dialog logs nothing
**Priority:** Low · **Area:** Time tracking · **Source:** AC4 + atlas issue-page.md (extra check, not run live)
**Preconditions:** Logged in as the repository owner; create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Time», type 1 in «Hours», click «Cancel» | The dialog closes; no "Total Time Spent:" line appears in the sidebar |

---

### TC-TIME-007 Logged time shows on the Issues list for author and second user
**Priority:** High · **Area:** Time tracking · **Source:** AC5 + atlas issue-page.md
**Preconditions:** Register a second user. As the repository owner create an issue and add 1 hour 15 minutes with «Add Time».

| # | Step | Expected |
|---|---|---|
| 1 | As the owner open the repository Issues list | The row of the issue shows "1 hour 15 minutes" |
| 2 | Log out, log in as the second user and open the same Issues list | The row of the issue shows "1 hour 15 minutes" |

---

### TC-TIME-008 Second user sees a Start timer button
**Priority:** High · **Area:** Time tracking · **Source:** AC6 + atlas issue-page.md, mismatch row 2
**Preconditions:** Register a second user. As the repository owner create an issue.

| # | Step | Expected |
|---|---|---|
| 1 | Log in as the second user and open the issue | The sidebar shows a «Start timer» button (per ticket, currently fails: the app shows no Time Tracker block and no «Start timer», mismatch row 2) |

---

### TC-TIME-009 Second user sees the total time spent
**Priority:** Medium · **Area:** Time tracking · **Source:** atlas issue-page.md, Also seen
**Preconditions:** Register a second user. As the repository owner create an issue and add 1 hour 15 minutes.

| # | Step | Expected |
|---|---|---|
| 1 | Log in as the second user and open the issue | The sidebar shows "Total Time Spent: 1 hour 15 minutes" |

---

### TC-PART-001 Participants count for a new issue and after a second user comments
**Priority:** Medium · **Area:** Participants · **Source:** AC7 + atlas issue-page.md, mismatch row 3
**Preconditions:** Register a second user. As the repository owner create an issue.

| # | Step | Expected |
|---|---|---|
| 1 | As the owner open the issue and read the Participants line in the sidebar | It shows "1 Participant" (per ticket, currently fails: the app shows "1 Participants", mismatch row 3) |
| 2 | Log in as the second user, type a comment in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 3 | Look at the sidebar | It shows "2 Participants" |

---

### TC-NOTIF-001 Second user sees Subscribe before commenting
**Priority:** Medium · **Area:** Notifications · **Source:** AC8 + atlas issue-page.md
**Preconditions:** Register a second user. As the repository owner create an issue.

| # | Step | Expected |
|---|---|---|
| 1 | Log in as the second user and open the issue | The «Notifications» block shows a «Subscribe» button |

---

### TC-NOTIF-002 Commenting subscribes the second user
**Priority:** Medium · **Area:** Notifications · **Source:** ticket open question + atlas issue-page.md, mismatch row 4
**Preconditions:** Register a second user. As the repository owner create an issue.

| # | Step | Expected |
|---|---|---|
| 1 | Log in as the second user, open the issue, type a comment and click «Comment» | The comment appears in the timeline |
| 2 | Look at the «Notifications» block | The button is «Unsubscribe» |

---

### TC-NOTIF-003 Issue author sees Unsubscribe
**Priority:** Low · **Area:** Notifications · **Source:** atlas issue-page.md, Also seen
**Preconditions:** Logged in as the repository owner; create a new issue.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new issue and look at the «Notifications» block | The button is «Unsubscribe» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: Hours 1 with Minutes 75 is refused with an error | Accepted without error; the 75 minutes were added on top of the hour (total shown: 2 hours 15 minutes) | mismatch | Should minutes of 60 or more be refused, or is converting them intended? |
| 2 | AC6: a second user sees «Start timer» | Second user sees no Time Tracker block, no «Start timer», no «Add Time» | mismatch | Should non-collaborators be able to track time? (Gitea normally limits it to users with write access.) |
| 3 | AC7: "1 Participant" | "1 Participants" (plural for one) | mismatch | Is the plural form for one participant accepted? |
| 4 | Open question: auto-subscribe on comment? | Second user is subscribed automatically after commenting («Unsubscribe» shown) | missing in ticket | Please record auto-subscribe as the intended behaviour. |

## Also seen
- Author of a new issue sees «Unsubscribe», not «Subscribe».
- The Time Tracker also has «Set estimated time» and, while the timer runs, «Discard timer» and a top-bar «Active Time Tracker» indicator.
- The Issues list shows a «Summary of tracked time based on filters of issue list».

## Not checked, and why
- «Discard timer», «Set estimated time», «Cancel» in the «Manually Add Time» dialog (TC-TIME-006 is untried), Hours/Minutes limits other than 75 minutes: not tried (extra-action budget; time spent on the ticket's criteria).
- Whether a collaborator sees «Start timer»: not tried (needs changing repository permissions, which is forbidden).
- Closing an issue with a running timer: not tried.

## Test data
- Created: issue reconqa-7428da3c (labadmin/api-lab, #4, with 6 s tracked, a 1 h 75 min manual entry and the second user's comment); account reconqa-eb83da63@example.test.
- Deleted: none.
- Left: the issue (deleting needs the labadmin session, which was replaced by the second user's login) and the account (accounts are not deleted).
