# Issue page: deleting an issue, unlocking, and who may close

**User story:** As a maintainer, I want clear confirmations when I delete or unlock an issue, and I want authors to manage their own issues, so that mistakes are hard to make.

**Where:** Gitea → a repository → Issues → open one issue (Delete and Lock/Unlock in the sidebar, the comment box at the bottom).

## Acceptance criteria

1. The Delete button in the sidebar opens a dialog titled "Delete this issue?" that asks: "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)", with the buttons No and Yes.
2. After Yes is pressed the browser goes back to the Issues list. The number of the deleted issue is not given again: the next issue created gets the next free number, and opening the old address shows a "Not Found" page.
3. On a locked issue the sidebar button reads "Unlock conversation"; it opens a dialog that says "Unlock conversation on this issue." with the points "Everyone would be able to comment on this issue once more." and "You can always lock this issue again in the future.", and the buttons Cancel and Unlock.
4. After unlocking, the timeline shows "<user> unlocked this conversation" and the sidebar button is "Lock conversation" again.
5. The Lock conversation dialog says that other users cannot add new comments, and that you and other collaborators can still leave comments that others can see.
6. A second user who created an issue in someone else's repository can close it with the Close Issue button. The timeline then shows "<user> closed this issue", the button reads "Reopen Issue", and the repository owner sees the same.
7. When the second user writes a first comment on an issue that someone else created, the Notifications block (after a page reload) shows the button as agreed for the open question in follow-up 1.
8. When the second user only opens another issue and does not comment, the Notifications block shows the button as agreed for the open question in follow-up 1.
