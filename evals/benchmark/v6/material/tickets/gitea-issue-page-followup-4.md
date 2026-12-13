# Issue page: pinned issues and the sidebar details

**User story:** As a maintainer, I want to pin important issues and see basic details in the sidebar, so that the team finds the key threads first.

**Where:** Gitea → a repository → Issues → open one issue (sidebar: Pin/Unpin, Due Date, Reference, Notifications); then the Issues list.

## Acceptance criteria

1. Pinning an issue adds a line to its timeline saying "<user> pinned this" and the sidebar button becomes "Unpin".
2. When several issues are pinned, the cards above the Issues list follow the order in which the issues were pinned: the first pinned issue is the first card.
3. A pinned issue still appears in the normal list below the cards as well.
4. After a pinned issue is unpinned and the page is reloaded, its card is gone from the Issues page, the sidebar button is "Pin" again, and the timeline has a line "<user> unpinned this issue".
5. For an issue without a due date the sidebar shows "No due date set."
6. At the bottom of the sidebar the "Reference" line gives the repository and the number in the form "<owner>/<repository>#<number>".
7. A second user creates a new issue in the repository and opens it. The Notifications block shows the button as agreed for the open question in follow-up 1.
8. The same second user presses the Notifications button, reloads, and then writes a new comment on that issue. After another reload the button shows what is expected as agreed for the open question in follow-up 1.
