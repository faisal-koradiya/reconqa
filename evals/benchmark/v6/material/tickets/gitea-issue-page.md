# Issue page: commenting, closing, pinning and locking

**User story:** As a maintainer, I want to discuss, close, pin and lock an issue from its page, so that a thread stays tidy and on topic.

**Where:** Gitea → a repository → Issues → open one issue (the issue page; also the Issues list).

## Acceptance criteria

1. In the comment box at the bottom of an issue the Comment button cannot be used while the box is empty.
2. As soon as some text is typed into the comment box, the Close Issue button changes its label to "Close with Comment".
3. Closing an issue is recorded on the page: a line in the timeline says "<user> closed this issue", and the button now offers to reopen it. Reopening adds a line "<user> reopened this issue".
4. Pinning an issue changes the sidebar button to "Unpin", and the issue is shown as a card above the list on the Issues page. A pinned issue is not repeated in the normal list below the card.
5. Trying to pin one more issue than is allowed is refused with a message, and the issue stays unpinned.
6. In the Lock conversation dialog the "Reason for locking" list offers: Too heated, Off-topic, Spam, Resolved and Other.
7. After locking with the reason "Too heated" the timeline shows "<user> locked as too heated and limited conversation to collaborators".
8. When a second user (registered through the sign-up page, not a collaborator) opens a locked issue, they cannot write a comment.
