# Key: gitea-issue-page-followup-5 (Gitea 28.4.0). Checked in the app on 2026-12-13.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Closed issue leaves Open tab; Closed tab shows it with a note | Open tab no longer lists it; Closed tab row says "was closed" | match | steps: 4 |
| 2 | Closed line first, comment after | Timeline shows the comment first ("hello"), then "labadmin closed this issue" | mismatch | steps: 4 |
| 3 | Owner sees a reopen button on second user's closed issue | Owner sees "Reopen Issue" | match | steps: 6 |
| 4 | "Issues" count in header counts open and closed together | Header shows only open issues (e.g. "Issues 4" while the list says 4 Open and 1 Closed) | mismatch | steps: 3 |
| 5 | Second user: no Close Issue button, only Comment | Only "Comment" is offered | match | steps: 5 |
| 6 | Second user's comment tagged "Contributor" | The comment has no tag next to the name | mismatch | steps: 5 |
| 7 | First comment on a closed issue: button as agreed | After reload "Unsubscribe" (answers.md) | match | steps: 7; depends on team answer |
| 8 | After Unsubscribe elsewhere, first comment on a different issue: as agreed | "Unsubscribe" on the new issue (answers.md: kept per issue) | match | steps: 9; depends on team answer |
