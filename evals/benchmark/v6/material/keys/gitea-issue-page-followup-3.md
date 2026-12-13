# Key: gitea-issue-page-followup-3 (Gitea 28.4.0). Checked in the app on 2026-12-13.

CLEAN ticket: all criteria match.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Delete dialog "Delete this issue?" with the long question; buttons No and Yes | Dialog title "Delete this issue?", text "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)", buttons "No" and "Yes" | match | steps: 2 |
| 2 | After Yes back to list; number not reused; old address shows Not Found | Goes to the Issues list; after deleting #6 the next new issue was #7; /issues/6 shows "Page Not Found" / "404 Not Found" | match | steps: 7 |
| 3 | Unlock dialog texts | Button "Unlock conversation"; dialog "Unlock conversation on this issue." with "- Everyone would be able to comment on this issue once more." and "- You can always lock this issue again in the future."; buttons Cancel and Unlock | match | steps: 4 |
| 4 | Timeline "<user> unlocked this conversation"; button back to Lock conversation | "labadmin unlocked this conversation"; sidebar shows "Lock conversation" | match | steps: 5 |
| 5 | Lock dialog says others cannot comment; collaborators can | "Other users cannot add new comments to this issue." and "You and other collaborators with access to this repository can still leave comments that others can see." | match | steps: 2 |
| 6 | Second user can close own issue; owner sees the same | Second user's own issue: "qa6user closed this issue", button "Reopen Issue"; owner sees the same line and button | match | steps: 6 |
| 7 | Button after first comment as agreed | After the first comment and reload: "Unsubscribe" (answers.md) | match | steps: 6; depends on team answer |
| 8 | Button for a user who only opens another issue as agreed | Only viewing: "Subscribe" (answers.md) | match | steps: 5; depends on team answer |
