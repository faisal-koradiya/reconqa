<!-- file: qa/cases/gitea-branch-protection-followup-2.md -->
Ticket: tickets/gitea-branch-protection-followup-2.md · Atlas: gitea-branch-protection.md · Checked live: 2026-12-19

Notes: Gitea 28.4.0, repository `labadmin/api-lab`, signed in as the repository owner. Test names come from the test-data list (for example reconqa-7a2bdcf9). Button and label texts are quoted as written in the app.

## Checked in the app
- AC1: opened Add New Rule, read the Push section → three radios: «Disable Push» (selected), «Enable Push», «Allowlist Restricted Push». Matches.
- AC2: read the Force Push section → three radios only: «Disable Force Push», «Enable Force Push», «Allowlist Restricted Force Push». No "Require Review Force Push" (per ticket, not seen in app). Mismatch.
- AC3: ticked «Enable Status Check», left the patterns box empty, clicked «Save Rule» (twice) → not saved, form stays on the new-rule page, message "No valid status check patterns."; the rule is not in the list. Matches.
- AC4: saved a rule with `ci/build` and `ci/test` on two lines, reopened it → box shows both on two lines (screenshot read). Matches.
- AC5: read the Patterns section → the label is «Protected file patterns (separated using semicolon ';'):». Mismatch.
- AC6: saved Required approvals 2, reopened → 2. Matches.
- AC7: read the merge checkboxes → «Block merge on rejected reviews» (plural) and «Block merge if pull request is outdated». Partly mismatch (first label).
- AC8: branch with a rule on «Disable Push»: Edit File has «Create a new branch for this commit and start a pull request.» selected and the button «Propose file change»; after the rule is changed to «Enable Push»: the radio "Commit directly to the reconqa-3a9b201e branch." selected and the button «Commit Changes». Matches. I opened the Edit File page by URL, not by clicking through from the file page (the link was seen on the file page).

### TC-BP-001 Push offers three choices
**Priority:** Medium · **Area:** Branch protection · **Source:** AC1 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner of `labadmin/api-lab`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The page shows the heading «Add New Rule» |
| 2 | Look at the Push section | Three radios: «Disable Push», «Enable Push», «Allowlist Restricted Push»; «Disable Push» is selected |

---

### TC-BP-002 Force Push offers four choices
**Priority:** Medium · **Area:** Branch protection · **Source:** AC2, mismatch row 1 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner of `labadmin/api-lab`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The page shows the heading «Add New Rule» |
| 2 | Look at the Force Push section | Four radios: «Disable Force Push», «Enable Force Push», «Allowlist Restricted Force Push», "Require Review Force Push" (per ticket, not seen in app, currently fails: the app shows only the first three, mismatch row 1) |

---

### TC-BP-003 Status check on with empty patterns is refused
**Priority:** High · **Area:** Branch protection · **Source:** AC3 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner of `labadmin/api-lab`; no rule named reconqa-9032916b exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The page shows the heading «Add New Rule» |
| 2 | Type reconqa-9032916b in «Protected Branch Name Pattern *» | The text is in the field |
| 3 | Tick «Enable Status Check» and leave «Status check patterns:» empty | The box is shown and empty |
| 4 | Click «Save Rule» | The page stays on the new-rule form with the message No valid status check patterns. |
| 5 | Open Settings → Branches | The list has no rule reconqa-9032916b |

---

### TC-BP-004 Status check patterns on two lines are kept
**Priority:** High · **Area:** Branch protection · **Source:** AC4 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner; no rule named reconqa-7a2bdcf9 exists. Delete the rule after the case.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The page shows the heading «Add New Rule» |
| 2 | Type reconqa-7a2bdcf9 in «Protected Branch Name Pattern *» and tick «Enable Status Check» | The «Status check patterns:» box is shown |
| 3 | Type `ci/build`, press Enter, type `ci/test` in «Status check patterns:» | Two lines are in the box |
| 4 | Click «Save Rule» | The list opens with the message Branch protection for rule "reconqa-7a2bdcf9" has been updated. |
| 5 | Click «Edit» on the rule reconqa-7a2bdcf9 | The box «Status check patterns:» shows `ci/build` on the first line and `ci/test` on the second line |

---

### TC-BP-005 Protected file patterns label
**Priority:** Low · **Area:** Branch protection · **Source:** AC5, mismatch row 2 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner of `labadmin/api-lab`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The page shows the heading «Add New Rule» |
| 2 | Read the label of the first file-pattern field in the Patterns section | The label is "Protected file patterns (separated using comma ',')" (per ticket, not seen in app, currently fails: the app shows «Protected file patterns (separated using semicolon ';'):», mismatch row 2) |

---

### TC-BP-006 Required approvals value is kept
**Priority:** High · **Area:** Branch protection · **Source:** AC6 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner; no rule named reconqa-3a9b201e exists. Delete the rule after the case.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The page shows the heading «Add New Rule» |
| 2 | Type reconqa-3a9b201e in «Protected Branch Name Pattern *» and 2 in «Required approvals:» | The values are in the fields |
| 3 | Click «Save Rule» | The list opens with the message Branch protection for rule "reconqa-3a9b201e" has been updated. |
| 4 | Click «Edit» on the rule reconqa-3a9b201e | «Required approvals:» shows 2 |
| 5 | Reload the page | «Required approvals:» still shows 2 |

---

### TC-BP-007 Merge checkboxes
**Priority:** Low · **Area:** Branch protection · **Source:** AC7, mismatch row 3 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner of `labadmin/api-lab`.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Branches and click «Add New Rule» | The page shows the heading «Add New Rule» |
| 2 | Look for the checkbox «Block merge if pull request is outdated» | The checkbox is shown |
| 3 | Look for the checkbox «Block merge on rejected review» | The checkbox is shown (per ticket, currently fails: the app shows «Block merge on rejected reviews», mismatch row 3) |

---

### TC-BP-008 Edit File follows the Push setting
**Priority:** High · **Area:** Branch protection · **Source:** AC8 + atlas gitea-branch-protection.md
**Preconditions:** Signed in as the repository owner. Create a branch reconqa-39343d5e from main (Branches page, «Create new branch from "main"»), then add a rule with pattern reconqa-39343d5e left on «Disable Push». Delete the rule and the branch after the case.

| # | Step | Expected |
|---|---|---|
| 1 | Open the branch reconqa-39343d5e from the Code tab, click the file README.md, then click «Edit File» | The edit page opens; «Create a new branch for this commit and start a pull request.» is selected |
| 2 | Look at the button under the form | The button reads «Propose file change» |
| 3 | Open Settings → Branches, click «Edit» on the rule, select «Enable Push», click «Save Rule» | The list opens with the message Branch protection for rule "reconqa-39343d5e" has been updated. |
| 4 | Open README.md on the branch again and click «Edit File» | The radio "Commit directly to the reconqa-39343d5e branch." is selected |
| 5 | Look at the button under the form | The button reads «Commit Changes» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: Force Push has four choices including "Require Review Force Push" | Three choices; no "Require Review Force Push" | mismatch | Is the fourth choice expected in this Gitea version? |
| 2 | AC5: label "Protected file patterns (separated using comma ',')" | «Protected file patterns (separated using semicolon ';'):» (also in the hint text) | mismatch | Should patterns be separated by comma or semicolon? |
| 3 | AC7: checkbox "Block merge on rejected review" | «Block merge on rejected reviews» (plural) | mismatch | Is the plural wording acceptable? |

## Also seen
- The merge part also has «Block merge on official review requests» and «Require approval from code owners».
- On Edit File, the buttons «Propose file change» and «Commit Changes» are disabled until a change is made in the file.
- After the empty-patterns error the form comes back cleared (pattern, ticks).

## Not checked, and why
- None of the criteria is open.
- Edit File was not saved with a change (no real commit made); only the button text and selected option were checked.
- Cancel and the second choice in dialogs on the rule form were not tried; the other Force Push and Push radios were not saved.
- «Allowlist Restricted Push» saving and allowlist fields were not tried.

## Test data
- Created and deleted: rule reconqa-7a2bdcf9, branch reconqa-3a9b201e, rule reconqa-3a9b201e. The deleted branch still shows in the Branches list as "Deleted by labadmin" (can be restored).
- Nothing left behind on the created list.
