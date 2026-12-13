# Key: gitea-issue-page (Gitea 28.4.0). Checked in the app on 2026-12-13.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Comment button cannot be used while the box is empty | The Comment button is disabled while the comment box is empty | match | steps: 2 |
| 2 | Close Issue changes to "Close with Comment" once text is typed | Typing text changes the button to "Close with Comment"; clearing the text brings back "Close Issue" | match | steps: 3 |
| 3 | Timeline "<user> closed this issue"; button offers reopen; reopening adds "<user> reopened this issue" | Timeline: "labadmin closed this issue", button "Reopen Issue"; after reopen: "labadmin reopened this issue", button "Close Issue" | match | steps: 4 |
| 4 | Sidebar button "Unpin"; issue shown as a card above the list; not repeated in the normal list | Button becomes "Unpin" and a card is shown above the list, BUT the issue is also still listed in the normal list below | mismatch | steps: 4; partly right |
| 5 | Pinning one more than allowed is refused with a message; issue stays unpinned | After 3 issues are pinned, pinning a 4th shows a short message "You can't pin more issues" (disappears after about 2 seconds; caught by polling the page every 150 ms); button stays "Pin" | match | steps: 8 (pin 3 issues, then a 4th) |
| 6 | Reasons: Too heated, Off-topic, Spam, Resolved and Other | The list has an empty choice plus "Too heated", "Off-topic", "Spam", "Resolved"; there is no "Other" | mismatch | steps: 3 |
| 7 | Timeline "<user> locked as too heated and limited conversation to collaborators" | "labadmin locked as Too heated and limited conversation to collaborators" (capital T in "Too heated") | mismatch | steps: 4 |
| 8 | Second user cannot write a comment on a locked issue | The second user (qa-registered) sees the issue and timeline but no comment box and no Comment button | match | steps: 6 (lock, register second user, open issue) |
