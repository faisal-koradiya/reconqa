# Key: gitea-branch-protection-followup-4 (Gitea 28.4.0). Checked in the app on 2026-12-18.

Exactly one planted mistake (AC 6, subtle behaviour).

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Branch "feature/x" already exists in this repository. | Branch "feature/x" already exists in this repository. | match | steps: 4 |
| 2 | Branch "dev-one" has been created. | Branch "dev-one" has been created. | match | steps: 3 |
| 3 | Note "Not allowed to commit directly to branch because: Branch is protected" | Same text shown in the commit area of Edit File | match | steps: 6 |
| 4 | New-branch choice preselected; name <user>-patch-1 | Preselected; name field holds labadmin-patch-1 | match | steps: 6 |
| 5 | Button "Propose file change" | Propose file change | match | steps: 6 |
| 6 | Lands on the file on the new branch | Lands on a compare page (address ends with compare/scratch...labadmin-patch-1) comparing the new branch with the starting branch | mismatch | steps: 8; behaviour (what happens next) |
| 7 | Delete rule "main", "Main" stays, as agreed | "Main" remains in the list | match | depends on team answer; steps: 6 |
| 8 | Approvals of "Main" independent of "main", as agreed | Separate rules; each keeps its own value | match | depends on team answer; steps: 8 |
| 9 | Edit opens the form with saved values | Form filled with the saved values (checked with rule release/**: pattern, Enable Push, approvals 1, status patterns) | match | steps: 4 |
