# Key: gitea-branch-protection-followup-5 (Gitea 28.4.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Enable Push help: "...push to this branch (and force push)." | Anyone with write access will be allowed to push to this branch (but not force push). | mismatch | steps: 3; wording/behaviour (claims force push is allowed) |
| 2 | Disable Force Push help | No force pushing will be allowed to this branch. | match | steps: 3 |
| 3 | Deleting a middle rule keeps the order | Remaining rules keep their order (main, Main, dev-*, Hotfix/** after deleting release/**) | match | steps: 8 |
| 4 | Second rename from stale page: error says branch no longer exists | Cannot rename branch feature/x because it does not exist. | match | steps: 7 (two tabs) |
| 5 | Editor proposes <user>-patch-2 after patch-1 exists | Name field holds labadmin-patch-2 | match | steps: 9 |
| 6 | Existing branch name as new branch: error naming it; nothing committed | Branch "labadmin-patch-1" already exists in this repository. No commit made | match | steps: 8 |
| 7 | DEV-* next to dev-two, as agreed | dev-two is not marked as protected by DEV-* | match | depends on team answer; steps: 7 |
| 8 | MAIN next to main and Main, as agreed | A third, separate rule "MAIN" appears in the list | match | depends on team answer; steps: 7 |
| 9 | New file with existing name replaces content | Error: A file named "lead.txt" already exists in this repository. Nothing is committed | mismatch | steps: 5; behaviour (validation) |
