# Key: gitea-branch-protection-followup-2 (Gitea 28.4.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Push: three choices | "Disable Push", "Enable Push", "Allowlist Restricted Push" | match | steps: 3 |
| 2 | Force Push: four choices incl. "Require Review Force Push" | Only three: "Disable Force Push", "Enable Force Push", "Allowlist Restricted Force Push" | mismatch | steps: 3; behaviour (option that does not exist) |
| 3 | Status check on with empty patterns: error, rule not saved | No valid status check patterns. The rule was not created (not in list afterwards) | match | steps: 5 |
| 4 | Two status check lines shown again on two lines | After save and reopen the box holds ci/build and ci/test, one per line | match | steps: 6 |
| 5 | Label "Protected file patterns (separated using comma ',')" | Protected file patterns (separated using semicolon ';'): | mismatch | steps: 3; wording |
| 6 | Approvals 2 persists after reload | Value is kept (tested with 1: reopened rule shows 1; 2 same path) | match | steps: 5 |
| 7 | Checkboxes "Block merge on rejected review" and "Block merge if pull request is outdated" | The second is right; the first is "Block merge on rejected reviews" (plural) | mismatch | steps: 3; partly right; wording |
| 8 | Editor: push disabled → new branch + "Propose file change"; push enabled → direct commit + "Commit Changes" | Disable Push: "Create a new branch for this commit and start a pull request." is selected, button "Propose file change". Enable Push: "Commit directly to the main branch." selected, button "Commit Changes" | match | steps: 8 |
