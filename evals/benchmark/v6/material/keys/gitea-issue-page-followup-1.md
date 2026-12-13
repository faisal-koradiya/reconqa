# Key: gitea-issue-page-followup-1 (Gitea 28.4.0). Checked in the app on 2026-12-13.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | "Time Tracker" block with "Start timer" | Sidebar: "Time Tracker" with button "Start timer" | match | steps: 2 |
| 2 | Becomes "Stop timer", still so after reload | Button becomes "Stop timer"; still "Stop timer" after reload | match | steps: 3 |
| 3 | Timeline trace of work and duration; sidebar shows total | Timeline: "labadmin started working" and "labadmin worked for 44 seconds"; sidebar: "Total Time Spent: 44 seconds" | match | steps: 4 |
| 4 | 1 hour 75 minutes refused with error | "Manually Add Time" dialog (Hours, Minutes) accepts 1 h 75 min without any error; timeline "labadmin added spent time 2 hours 15 minutes", total "Total Time Spent: 2 hours 15 minutes" | mismatch | steps: 4 |
| 5 | Logged time shown on list row; second user sees it too | Row of the issue shows "2 hours 15 minutes" next to the title, for the owner and for the second user | match | steps: 7 (needs second user) |
| 6 | Second user sees a "Start timer" button | The second user (not the author) sees "Total Time Spent: ..." but no "Start timer" button | mismatch | steps: 5 |
| 7 | "1 Participant" then "2 Participants" | Sidebar shows "1 Participants" for a new issue and "2 Participants" after a second user comments (the first part has a wrong singular) | mismatch | steps: 5; partly right |
| 8 | Second user who never commented sees Subscribe | Notifications block shows button "Subscribe" | match | steps: 5 |

Open question (depends on answers.md): automatic subscription of a commenter. See answers.md.
