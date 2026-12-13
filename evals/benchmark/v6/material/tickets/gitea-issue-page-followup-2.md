# Issues list: counts, sorting, filters and renaming

**User story:** As a developer, I want to find issues quickly in the list, so that I can see what is open and what changed recently.

**Where:** Gitea → a repository → Issues (list); the issue page for renaming.

## Acceptance criteria

1. The list header shows how many issues are open and how many are closed. After one issue is closed and the page is reloaded, the numbers have moved accordingly.
2. The Sort dropdown offers: Newest, Oldest, Most recently updated, Least recently updated, Most commented, Least commented, Nearest due date, Farthest due date and Alphabetical.
3. Without choosing anything, the list shows the newest issues first.
4. After a comment is added to an old issue, choosing "Most commented" puts that issue above issues that have no comments.
5. When an issue text contains three task lines (`- [ ] one`, `- [x] two`, `- [x] three`), its row in the list shows the progress "2 / 3".
6. After an issue is renamed, the list shows the new title, and the timeline of the issue says "<user> changed the title from <old> to <new>".
7. The title of an issue can have up to 250 characters; the title field does not accept more.
8. In the "Type" filter, "Mentioning you" lists the issues in which another user has written your @username in a comment.
