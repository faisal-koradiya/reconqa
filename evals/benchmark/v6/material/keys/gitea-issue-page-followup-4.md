# Key: gitea-issue-page-followup-4 (Gitea 28.4.0). Checked in the app on 2026-12-13.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Timeline "<user> pinned this"; button "Unpin" | "labadmin pinned this"; button "Unpin" | match | steps: 3 |
| 2 | Cards follow pin order | Pinned #2, then #1, then #4: cards in the order Second issue, First issue, Fourth issue | match | steps: 7 |
| 3 | Pinned issue still in normal list | Pinned issues are still listed below the cards | match | steps: 4 |
| 4 | Card gone, button "Pin", timeline "<user> unpinned this issue" | Card gone and button "Pin", but the timeline says "labadmin unpinned this" (no word "issue") | mismatch | steps: 5 |
| 5 | "No due date set." | "No due date set." | match | steps: 2 |
| 6 | Reference "<owner>/<repository>#<number>" | "Reference: labadmin/qa6-lab#1" | match | steps: 2 |
| 7 | Creator's button as agreed | Creator of a new issue sees "Unsubscribe" (answers.md) | match | steps: 5; depends on team answer |
| 8 | After Unsubscribe, reload, new comment, reload: as agreed | Stays "Subscribe" (answers.md: the choice sticks) | match | steps: 8; depends on team answer |
