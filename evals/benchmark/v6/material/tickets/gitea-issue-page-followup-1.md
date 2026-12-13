# Issue page: time tracking, participants and notifications

**User story:** As a team lead, I want to track time on an issue and see who takes part, so that I know the effort spent and who is following the thread.

**Where:** Gitea → a repository → Issues → open one issue → right-hand sidebar (Time Tracker, Participants, Notifications); then the Issues list.

## Acceptance criteria

1. The sidebar of a new issue has a "Time Tracker" block with a "Start timer" button.
2. After "Start timer" is pressed, the button changes to "Stop timer", and it is still "Stop timer" after the page is reloaded.
3. Stopping the timer leaves a trace in the timeline saying you worked and for how long, and the sidebar shows the total time spent.
4. The icon next to the timer opens a "Manually Add Time" dialog with Hours and Minutes. Entering 1 hour and 75 minutes is refused with an error, because minutes must stay below 60.
5. Time that has been logged on an issue is also shown on its row in the Issues list, and a second user sees it there too.
6. A second user (not the author, not a collaborator) who opens that issue also sees a "Start timer" button.
7. The sidebar shows "1 Participant" for a new issue, and "2 Participants" after a second user has commented.
8. A second user who has never commented on the issue sees a Subscribe button in the "Notifications" block.

**Open question:** When a second user writes a comment on an issue, should they be subscribed to it automatically, or only after they press the Subscribe button themselves? The ticket does not say.
