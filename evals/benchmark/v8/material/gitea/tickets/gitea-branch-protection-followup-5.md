# Help texts, second tries and the file editor

**User story:** As a repository owner, I want the screens to explain themselves and to cope with repeated actions, so that mistakes are caught early.

**Where:** Gitea → a repository you own → Settings → Branches, Code → Branches, and Code → New File / Edit File

## Acceptance criteria

1. Under "Enable Push" the help text says: Anyone with write access will be allowed to push to this branch (and force push).
2. Under "Disable Force Push" the help text says: No force pushing will be allowed to this branch.
3. After a rule in the middle of the list is deleted, the remaining rules keep their order.
4. If the same branch is renamed a second time from an old, not yet refreshed Branches page, an error says the branch no longer exists.
5. After a change was proposed on the new branch `<user>-patch-1`, opening the editor again proposes `<user>-patch-2`.
6. Typing the name of an existing branch as the new branch for a commit shows an error naming that branch, and nothing is committed.
7. A rule named `DEV-*` next to the branch `dev-two` is handled on the Branches page as agreed for the open question in follow-up 1.
8. Adding a rule `MAIN` while `main` and `Main` already exist ends up in the list as agreed for the open question in follow-up 1.
9. Creating a new file with a name that already exists in the branch replaces the old content with the new content.
