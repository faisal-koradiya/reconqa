Ticket: tickets/gitea-issue-page-followup-1.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: the repository is labadmin/api-lab (public). "Second user" is a newly registered account that is neither the author nor a collaborator. The sidebar button next to the timer reads «Add Time» (the ticket calls it "the icon").

## Checked in the app
- AC1: created a new issue, read the sidebar → «Time Tracker» block with «Start timer» (also «Set estimated time» and «Add Time»). Match.
- AC2: clicked «Start timer» → button became «Stop timer» (plus «Discard timer»); reloaded the page → still «Stop timer». Match.
- AC3: waited about 70 seconds, clicked «Stop timer» → timeline "worked for 1 minute", sidebar «Total Time Spent: 1 minute». Match.
- AC4: clicked «Add Time», dialog «Manually Add Time» with «Hours» and «Minutes»; entered 1 and 75, clicked «Add Time» → no error; timeline "added spent time 2 hours 15 minutes", «Total Time Spent: 2 hours 16 minutes». Mismatch.
- AC5: opened the Issues list as the author and as the second user → the row shows "2 hours 16 minutes" for both. Match.
- AC6: opened the issue as the second user → no «Time Tracker» block, no «Start timer». Mismatch.
- AC7: author view «1 Participants»; after the second user commented «2 Participants». Count matches; wording "1 Participants" differs from the ticket's "1 Participant".
- AC8: second user, before commenting → «Notifications» block with «Subscribe». Match.
- Open question: after the second user commented, the «Notifications» button was «Unsubscribe» (subscribed automatically).

### TC-ISS-001 Time Tracker block with start button on a new issue
**Priority:** Medium · **Area:** Issue page · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as a repository user who can create issues; create a new issue in the repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new issue and look at the right-hand sidebar | A «Time Tracker» block is shown with the button «Start timer» |

---

### TC-ISS-002 Start timer changes to Stop timer and survives reload
**Priority:** High · **Area:** Issue page · **Source:** AC2 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the issue author; create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Start timer» in «Time Tracker» | The button is now «Stop timer» and the timeline shows "started working" |
| 2 | Reload the page | The sidebar button is still «Stop timer» |

---

### TC-ISS-003 Stopping the timer logs the time
**Priority:** High · **Area:** Issue page · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the issue author; create a new issue, open it and click «Start timer».

| # | Step | Expected |
|---|---|---|
| 1 | Wait at least 61 seconds, then click «Stop timer» | The timeline shows "worked for 1 minute" |
| 2 | Read the «Time Tracker» block | «Total Time Spent: 1 minute» is shown and the button is «Start timer» again |

---

### TC-ISS-004 Manual time with 75 minutes is refused
**Priority:** High · **Area:** Issue page · **Source:** AC4 + atlas gitea-issue-page.md, mismatch row 1
**Preconditions:** Signed in as the issue author; create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Time» in «Time Tracker» | The dialog «Manually Add Time» opens with «Hours» and «Minutes» |
| 2 | Type 1 in «Hours» and 75 in «Minutes», click «Add Time» in the dialog | An error is shown and no time is added (per ticket, currently fails: the app accepts it, timeline "added spent time 2 hours 15 minutes", mismatch row 1) |

---

### TC-ISS-005 Manual time below 60 minutes is added
**Priority:** Medium · **Area:** Issue page · **Source:** AC4 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the issue author; create a new issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Time», type 2 in «Hours» and 15 in «Minutes», click «Add Time» in the dialog | The timeline shows "added spent time" with the entered time (2 hours and 15 minutes) |
| 2 | Read the «Time Tracker» block | The total time spent equals the entered time |

---

### TC-ISS-006 Logged time is shown on the Issues list row for author and second user
**Priority:** Medium · **Area:** Issues list · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Register a second user. As the author, create an issue and add time with «Add Time» (Hours 2, Minutes 15).

| # | Step | Expected |
|---|---|---|
| 1 | As the author, open the Issues list | The row of the issue shows the logged time next to its title |
| 2 | Sign out, sign in as the second user, open the Issues list | The same row shows the same logged time |

---

### TC-ISS-007 Second user sees a Start timer button
**Priority:** High · **Area:** Issue page · **Source:** AC6 + atlas gitea-issue-page.md, mismatch row 2
**Preconditions:** Register a second user (not collaborator). As the author, create an issue. Sign in as the second user and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the sidebar of the issue | The button «Start timer» is shown (per ticket, currently fails: the app shows no «Time Tracker» block and no «Start timer», mismatch row 2) |

---

### TC-ISS-008 Participant count after a second user comments
**Priority:** Medium · **Area:** Issue page · **Source:** AC7 + atlas gitea-issue-page.md, mismatch row 3
**Preconditions:** Register a second user. As the author, create an issue and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Read the participants line in the sidebar | «1 Participants» is shown (ticket wording: "1 Participant", mismatch row 3) |
| 2 | Sign in as the second user, open the issue, type text in «Leave a comment», click «Comment» | «2 Participants» is shown |

---

### TC-ISS-009 Second user sees Subscribe before commenting
**Priority:** Medium · **Area:** Issue page · **Source:** AC8 + atlas gitea-issue-page.md
**Preconditions:** Register a second user. As the author, create an issue. Sign in as the second user and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the «Notifications» block | The button «Subscribe» is shown |

---

### TC-ISS-010 Commenting subscribes the second user automatically
**Priority:** Low · **Area:** Issue page · **Source:** open question + atlas gitea-issue-page.md
**Preconditions:** Register a second user. As the author, create an issue. Sign in as the second user and open it.

| # | Step | Expected |
|---|---|---|
| 1 | Type text in «Leave a comment» and click «Comment» | The comment appears in the timeline |
| 2 | Look at the «Notifications» block | The button is «Unsubscribe» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: 1 hour and 75 minutes is refused with an error | No error; accepted as 2 hours 15 minutes (timeline "added spent time 2 hours 15 minutes") | mismatch | Should minutes above 59 be refused, or is normalising intended? |
| 2 | AC6: a second user (not author, not collaborator) sees «Start timer» | No «Time Tracker» block and no «Start timer»; only «Total Time Spent: 2 hours 16 minutes» | mismatch | Should non-collaborators be able to track time? |
| 3 | AC7: "1 Participant" | «1 Participants» | mismatch | Is the singular form wanted? (the count for two matches: «2 Participants») |
| 4 | Open question: auto-subscribe on comment? | The commenting user became subscribed (button «Unsubscribe») | missing in ticket | Confirm that automatic subscription is intended. |

## Also seen
- Time Tracker also has «Set estimated time», and «Discard timer» while running.
- Timeline shows "started working" after start and a button «Delete this time log» on the logged entry.
- The Issues list shows a summary of tracked time next to «3 Open» and «1 Closed».

## Not checked, and why
- Button «Cancel» of «Manually Add Time», «Discard timer», «Delete this time log», «Set estimated time»: not tried (extra-action budget used on the criteria).
- Hours alone, Minutes 59 and 60 boundaries: not tried (budget).
- Collaborator view of the timer: not tried (no collaborator account; adding one changes permissions).

## Test data
- Issue reconqa-d912fc08 (#4, labadmin/api-lab): left. Deleting needs the repository owner, and the browser session was signed out to register the second user (no password available).
- Account reconqa-ec09251c@example.test: left (accounts are not deleted).
- Comment by reconqa-ec09251c on #4: left with the issue.
