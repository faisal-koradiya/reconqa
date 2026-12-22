# Key: gitea-branch-protection-followup-3 (Gitea 28.4.0). Checked in the app on 2026-12-18.

CLEAN ticket: all criteria are true.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Rules listed with "Edit" and "Delete Rule" | Each rule row: pattern, "Edit", "Delete Rule" | match | steps: 4 |
| 2 | Heading "Branch Protection Rules for Branch 'main'" | Branch Protection Rules for Branch 'main' | match | steps: 4 |
| 3 | Edit save says updated; one entry | Branch protection for rule "dev-*" has been updated. One entry | match | steps: 5 |
| 4 | Removal says removed | Branch protection for rule "dev-*" has been removed. (shown with the rule's own name; checked with rule "x" and "release/**") | match | steps: 4 |
| 5 | "Main" next to "main" as agreed | Two separate rules "main" and "Main" are listed | match | depends on team answer; steps: 5 |
| 6 | hotfix/a next to Hotfix/** as agreed | hotfix/a has no shield mark (not protected) | match | depends on team answer; steps: 7 |
| 7 | Shield icon, tooltip "Branch Protection" | Shield icon with tooltip "Branch Protection" | match | steps: 5 |
| 8 | dev-* marks dev-two | dev-two shows the shield | match | steps: 6 |
| 9 | Default branch update message | The repository settings have been updated. | match | steps: 5 |
