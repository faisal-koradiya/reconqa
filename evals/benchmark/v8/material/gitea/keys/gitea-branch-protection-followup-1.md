# Key: gitea-branch-protection-followup-1 (Gitea 28.4.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Branch "release/1.0" is protected and cannot be deleted. | Branch "release/1.0" is protected. It cannot be deleted. | mismatch | steps: 5; wording; the message is a short-lived error toast, caught by repeating the delete request in the page and reading the JSON `errorMessage` |
| 2 | Rename of protected branch refused with "Failed to rename branch due to branch protection rules." | Failed to rename branch due to branch protection rules. | match | steps: 5 |
| 3 | Rename to a used name shows an error; branch keeps old name | Cannot rename branch because target branch main exists. Old name stays | match | steps: 4 |
| 4 | Rename dev-one to dev-two message and new name in list | Branch dev-one was successfully renamed to dev-two. New name listed | match | steps: 4 |
| 5 | Delete-rule dialog text, buttons "Cancel" and "Delete" | Text "Disabling branch protection allows users with write permission to push to the branch. Continue?" is right, but the buttons are "No" and "Yes" | mismatch | steps: 3; partly right; wording |
| 6 | After removal page says removed; branch can then be deleted | Branch protection for rule "release/**" has been removed. Deleting release/3.0 afterwards worked | match | steps: 7 |
| 7 | Deleted branch listed at the bottom as "Deleted by <user> <date and time>", can be brought back | Row reads e.g. "Deleted by labadmin 2026-12-18 17:13:21 +05:30"; restoring puts the branch back in the list | match | steps: 5 |
| 8 | Rename to a name that a rule matches is refused | Not refused: Branch feature/x was successfully renamed to release/3.0. and the branch then shows the shield (protected) | mismatch | steps: 6; behaviour |

Open question (answer in answers.md): case of rule patterns.
