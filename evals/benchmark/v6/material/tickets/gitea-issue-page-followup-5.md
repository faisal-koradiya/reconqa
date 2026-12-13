# Issue page: closed issues, reopening and who sees what

**User story:** As a contributor, I want to see the state of an issue clearly and know what I may do on someone else's issue, so that I do not waste time on actions I cannot take.

**Where:** Gitea → a repository → Issues (Open / Closed tabs) → open one issue; the repository header.

## Acceptance criteria

1. A closed issue disappears from the Open tab, and the Closed tab shows it with a note that it was closed.
2. When an issue is closed together with a typed comment, the timeline shows the line "<user> closed this issue" first and the comment after it.
3. If a second user closed their own issue, the repository owner who opens it sees a button to reopen it.
4. The number next to "Issues" in the repository header counts all issues, open and closed together.
5. A second user who opens an issue that was created by the repository owner does not get a Close Issue button, only the Comment button.
6. A comment written by the second user on the owner's issue carries the tag "Contributor" next to the name.
7. The second user writes a first comment on an issue that is already closed. After a reload the Notifications block shows the button as agreed for the open question in follow-up 1.
8. The second user has pressed Unsubscribe on one issue; later they write a first comment on a different issue that they have not touched before. After a reload the Notifications block of that different issue shows the button as agreed for the open question in follow-up 1.
