<!-- file: qa/cases/gitea-branch-protection-followup-2.md -->
Ticket: tickets/gitea-branch-protection-followup-2.md · Atlas: repo-branch-protection.md · Checked live: 2026-12-18

Header notes: all steps run as the repository owner in the repository «api-lab». Use a new test pattern name (starting with the project test prefix) for every rule you create and delete the rule, and any branch created for it, at the end. Protection rules are matched by branch name pattern; a branch can only be created while its rule has «Enable Push», and can only be deleted after its rule is removed.

## Checked in the app
- AC1: opened Add New Rule → Push has «Disable Push» (default), «Enable Push», «Allowlist Restricted Push» → match (atlas observed, snapshot matched).
- AC2: opened Add New Rule → Force Push shows three radios: «Disable Force Push», «Enable Force Push», «Allowlist Restricted Force Push»; no fourth choice → mismatch.
- AC3: ticked «Enable Status Check», left the patterns box empty, clicked «Save Rule» → stayed on the form with «No valid status check patterns.»; no rule was created (the form came back reset) → match.
- AC4: saved a rule with `ci/build` and `ci/test` on two lines, reopened it → box shows two lines (element screenshot read) → match.
- AC5: the field label reads «Protected file patterns (separated using semicolon ';'):» → mismatch.
- AC6: saved required approvals 2, reopened the rule → 2 → match.
- AC7: both checkboxes exist; the first reads «Block merge on rejected reviews» (plural), the second «Block merge if pull request is outdated» → match (naming difference only).
- AC8: rule on a branch with «Enable Push»: Edit File of README.md shows direct commit selected and button «Commit Changes». After changing the rule to «Disable Push»: direct commit not allowed, new-branch option selected, button «Propose file change» → match.

### TC-BPR-001 Push offers three choices
**Priority:** Low · **Area:** Branch protection rule · **Source:** AC1 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the owner of api-lab.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The form opens |
| 2 | Read the radios under the Push heading | Exactly three radios: «Disable Push», «Enable Push», «Allowlist Restricted Push» |
| 3 | Check which radio is selected | «Disable Push» is selected |

---

### TC-BPR-002 Force Push offers four choices
**Priority:** Medium · **Area:** Branch protection rule · **Source:** AC2 + atlas repo-branch-protection.md, mismatch row 1
**Preconditions:** Signed in as the owner of api-lab.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The form opens |
| 2 | Read the radios under the Force Push heading | Four radios: «Disable Force Push», «Enable Force Push», «Allowlist Restricted Force Push» and «Require Review Force Push» (per ticket, currently fails: the app shows only the first three, mismatch row 1) |

---

### TC-BPR-003 Status check enabled with empty patterns is rejected
**Priority:** High · **Area:** Branch protection rule · **Source:** AC3 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the owner of api-lab; a new test pattern name is ready.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The form opens |
| 2 | Type the test pattern in «Protected Branch Name Pattern» | The pattern is shown |
| 3 | Tick «Enable Status Check» and leave «Status check patterns:» empty | The patterns box is shown and empty |
| 4 | Click «Save Rule» | The page stays on the form and shows «No valid status check patterns.» |
| 5 | Open Settings → Branches | The test pattern is not in the rule list |

---

### TC-BPR-004 Status check patterns keep their two lines
**Priority:** High · **Area:** Branch protection rule · **Source:** AC4 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the owner of api-lab; a new test pattern name is ready.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The form opens |
| 2 | Type the test pattern in «Protected Branch Name Pattern» and tick «Enable Status Check» | The patterns box is shown |
| 3 | Type `ci/build`, press Enter, type `ci/test` in «Status check patterns:» | Two lines are typed |
| 4 | Click «Save Rule» | The rule list opens with the test pattern in it |
| 5 | Click «Edit» on the test pattern's row | «Status check patterns:» shows `ci/build` on the first line and `ci/test` on the second line |

---

### TC-BPR-005 Protected file patterns label
**Priority:** Low · **Area:** Branch protection rule · **Source:** AC5 + atlas repo-branch-protection.md, mismatch row 2
**Preconditions:** Signed in as the owner of api-lab.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The form opens |
| 2 | Read the label of the first file-patterns field | The label reads "Protected file patterns (separated using comma ',')" (per ticket, currently fails: the app shows «Protected file patterns (separated using semicolon ';'):», mismatch row 2) |

---

### TC-BPR-006 Required approvals value is kept
**Priority:** High · **Area:** Branch protection rule · **Source:** AC6 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the owner of api-lab; a new test pattern name is ready.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The form opens |
| 2 | Type the test pattern in «Protected Branch Name Pattern» and type 2 in «Required approvals:» | The field shows 2 |
| 3 | Click «Save Rule» | The rule list opens with the test pattern in it |
| 4 | Click «Edit» on the test pattern's row, then reload the page | «Required approvals:» shows 2 |

---

### TC-BPR-007 Merge checkboxes are present
**Priority:** Low · **Area:** Branch protection rule · **Source:** AC7 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the owner of api-lab.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The form opens |
| 2 | Look at the checkboxes below the Pull Request Merge radios | A checkbox «Block merge on rejected reviews» is shown, unticked |
| 3 | Look at the same area | A checkbox «Block merge if pull request is outdated» is shown, unticked |

---

### TC-BPR-008 Edit File follows the Push setting of the rule
**Priority:** High · **Area:** Branch protection / Edit File · **Source:** AC8 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the owner of api-lab. Create a rule with a new test pattern and «Enable Push», then create a branch with exactly that name from «main» (Branches page, «Create new branch from "main"»).

| # | Step | Expected |
|---|---|---|
| 1 | Open the branch's file README.md and click «Edit File» | The «Commit Changes» section has "Commit directly to the <branch> branch." selected and the button reads «Commit Changes» |
| 2 | Open Settings → Branches, click «Edit» on the test pattern, choose «Disable Push» and click «Save Rule» | The rule list opens |
| 3 | Open README.md on the same branch again and click «Edit File» | "Create a new branch for this commit and start a pull request." is selected, with a branch name box filled in; the direct-commit option is not available |
| 4 | Read the button at the bottom of the commit section | The button reads «Propose file change» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: Force Push has a fourth choice "Require Review Force Push" | Three radios only: «Disable Force Push», «Enable Force Push», «Allowlist Restricted Force Push» | missing in app | Is "Require Review Force Push" planned for this version? |
| 2 | AC5: label "Protected file patterns (separated using comma ',')" | «Protected file patterns (separated using semicolon ';'):» (the unprotected-files field also says semicolon) | mismatch | Should patterns be separated by comma or semicolon? |

## Also seen
- After the rejected save in AC3 the form comes back reset (pattern empty, approvals 0, Enable Status Check unticked), so the tester must re-enter everything.
- The Edit File section heading stays «Commit Changes» in both states; only the selected option and the button text change.
- The Block merge checkbox reads «Block merge on rejected reviews» (plural) where the ticket says "rejected review".

## Not checked, and why
- Edit File when the rule is «Allowlist Restricted Push» (allowlist needs users and permission settings, which are forbidden changes).
- Cancel on the Edit File page and the other radios of the commit section were not tried.
- Status check patterns with a blank line between two patterns and with surrounding spaces were not tried.
- Required approvals at the upper end (the atlas notes 101 is accepted) was not re-tried.

## Test data
- Created: rule and branch «reconqa-0a77c42c» (the same name).
- Deleted: the rule via «Delete Rule», then the branch via «Delete Branch». The branch shows in the list as deleted by labadmin (restorable); no other data left.
