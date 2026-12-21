<!-- file: qa/cases/gitea-branch-protection-followup-5.md -->
# Test cases: help texts, second tries and the file editor
Ticket: tickets/gitea-branch-protection-followup-5.md · Atlas: repo-branch-protection.md · Checked live: 2026-12-18

Header notes: `<b>` means a branch you create with a name from the team's test-data list (for example reconqa-xxxxxxxx), created from «main» with «Create new branch from "main"» on the Branches page. `<B>` is `<b>` written in capital letters. Help texts are quoted as the app shows them. Section "Mismatches / questions" rows are cited as "mismatch row n".

## Checked in the app
- AC1: opened Add New Rule; the text under «Enable Push» ends "(but not force push)" → differs from the ticket (mismatch row 1).
- AC2: same form; text under «Disable Force Push» → matches.
- AC3: created three rules (RECONQA-B9BB*, RECONQA-B9BB2E4F, reconqa-b9bb2e4f), deleted the middle one → the other two stayed in their order.
- AC4: two tabs on the Branches page; renamed labadmin-patch-1 in tab 2, then again in the stale tab 1 → error says the branch does not exist.
- AC5: proposed a change on «labadmin-patch-1», opened Edit File again → box prefilled «labadmin-patch-2».
- AC6: typed «main» as the new branch name and pressed «Propose file change» → error naming main, page stayed on the editor, no new branch listed afterwards (only the branches I had created).
- AC7: used the same shape with a test name: wildcard rule RECONQA-B9BB* next to branch reconqa-b9bb2e4f (not literally DEV-* / dev-two) → no shield, branch deletable. An exact-name rule in capitals for that branch → shield shown (mismatch row 2).
- AC8: lower-case and capitals rules for the same name (reconqa-b9bb2e4f, RECONQA-B9BB2E4F) → two rows, each with «Delete Rule». Not tried literally with `main`/`Main`, to avoid touching the real default branch.
- AC9: opened the new-file form on a protected branch with the name «README.md» (exists) → error, nothing replaced (mismatch row 3).

### TC-BP-001 Enable Push help text
**Priority:** Low · **Area:** BP · **Source:** AC1, mismatch row 1 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the repository owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings > Branches and click «Add New Rule» | The form «Add New Rule» opens |
| 2 | Read the help text under the radio «Enable Push» | The text is "Anyone with write access will be allowed to push to this branch (and force push)." (per ticket, currently fails: the app shows "Anyone with write access will be allowed to push to this branch (but not force push).", mismatch row 1) |

---

### TC-BP-002 Disable Force Push help text
**Priority:** Low · **Area:** BP · **Source:** AC2 + atlas repo-branch-protection.md
**Preconditions:** Signed in as the repository owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings > Branches and click «Add New Rule» | The form opens |
| 2 | Read the help text under the radio «Disable Force Push» | The text is "No force pushing will be allowed to this branch." |

---

### TC-BP-003 Deleting a middle rule keeps the order of the others
**Priority:** Medium · **Area:** BP · **Source:** AC3 + atlas repo-branch-protection.md
**Preconditions:** Three rules exist, created in this order: `RECONQA-<b>*`, `<B>`, `<b>` (create them with «Add New Rule» and «Save Rule»).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings > Branches and note the order of the three rows | Rows are listed in creation order |
| 2 | Click «Delete Rule» on the middle row (`<B>`) and click «Yes» | The message Branch protection for rule "<B>" has been removed. shows, with the pattern in place of `<B>` |
| 3 | Read the list | Two rows remain: the first rule, then `<b>`, in the same relative order as before |

---

### TC-BP-004 Second rename from a stale Branches page
**Priority:** Medium · **Area:** BP · **Source:** AC4 + atlas repo-branch-protection.md
**Preconditions:** An unprotected branch `<b>` exists. Two browser tabs are open on the Branches page, both loaded before any rename.

| # | Step | Expected |
|---|---|---|
| 1 | In tab 2, click the rename button of `<b>` (Rename Branch "<b>"), type a new test-data name, click «Confirm» | The branch is renamed |
| 2 | In tab 1 (not refreshed), click the same rename button, type another test-data name, click «Confirm» | An error says the branch no longer exists: the app shows Cannot rename branch <b> because it does not exist. with the old name in place of `<b>` |
| 3 | Read the branch list | The branch appears only under the name typed in tab 2 |

---

### TC-BP-005 Editor proposes the next patch branch name
**Priority:** Medium · **Area:** BP · **Source:** AC5 + atlas repo-branch-protection.md
**Preconditions:** Branch `<b>` exists with a rule whose «Disable Push» is selected. It has the file README.md. Branch `labadmin-patch-1` does not exist.

| # | Step | Expected |
|---|---|---|
| 1 | Open `<b>`, open README.md and click «Edit File» | The new branch box holds «labadmin-patch-1» |
| 2 | Change the file text and click «Propose file change» | The page «Comparing changes» opens for `<b>...labadmin-patch-1` |
| 3 | Open README.md on `<b>` again and click «Edit File» | The new branch box holds «labadmin-patch-2» |

---

### TC-BP-006 Existing branch name as the new commit branch
**Priority:** High · **Area:** BP · **Source:** AC6 + atlas repo-branch-protection.md
**Preconditions:** Branch `<b>` has a rule with «Disable Push». Branch «main» exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open Edit File for README.md on `<b>` and change the text | «Propose file change» is enabled |
| 2 | Replace the new branch name with «main» and click «Propose file change» | An error shows: Branch "main" already exists in this repository. The page stays on the editor |
| 3 | Open the Branches page | No new branch was added and no commit was made to «main» («main» still shows 1 Commit) |

---

### TC-BP-007 Capital-letter wildcard rule does not protect a lower-case branch
**Priority:** High · **Area:** BP · **Source:** AC7, team file answers.md + atlas repo-branch-protection.md
**Preconditions:** Branch `<b>` exists. A rule with the pattern `RECONQA-<B without the last characters>*` (the same name in capitals, shortened and ending with «*») exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page | The row of `<b>` has no «Branch Protection» icon |
| 2 | Look at the buttons of that row | The delete button (Delete Branch "<b>") is present |

---

### TC-BP-008 Exact capital-letter rule does not protect a lower-case branch
**Priority:** High · **Area:** BP · **Source:** AC7, team file answers.md, mismatch row 2 + atlas repo-branch-protection.md
**Preconditions:** Branch `<b>` exists. A rule with the exact pattern `<B>` exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page | The row of `<b>` has no «Branch Protection» icon (per team file, currently fails: the app shows the icon, mismatch row 2) |
| 2 | Look at the buttons of that row | The delete button (Delete Branch "<b>") is present (per team file, currently fails: the app shows no such button, mismatch row 2) |

---

### TC-BP-009 Rules that differ only in capitals are separate
**Priority:** High · **Area:** BP · **Source:** AC8, team file answers.md + atlas repo-branch-protection.md
**Preconditions:** None; the case creates its rules.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add New Rule», type `<b>` in «Protected Branch Name Pattern», type 1 in «Required approvals:», click «Save Rule» | The message Branch protection for rule "<b>" has been updated. shows with the pattern in place of `<b>` |
| 2 | Click «Add New Rule», type `<B>`, type 2 in «Required approvals:», click «Save Rule» | The list has two rows, `<b>` and `<B>`, each with «Delete Rule» |
| 3 | Click «Edit» on each row | `<b>` reopens with Required approvals 1 and `<B>` with 2 |

---

### TC-BP-010 New file with an existing name
**Priority:** High · **Area:** BP · **Source:** AC9, mismatch row 3 + atlas repo-branch-protection.md
**Preconditions:** Branch `<b>` exists and holds README.md. Its rule has «Disable Push».

| # | Step | Expected |
|---|---|---|
| 1 | Open the new-file form on `<b>` (route /labadmin/api-lab/_new/`<b>`/) | The new-file form with the file name box shows |
| 2 | Type README.md as the name and some text as content, click «Propose file change» | The old content of README.md is replaced by the new content (per ticket, currently fails: the app shows A file named "README.md" already exists in this repository. and keeps the form, mismatch row 3) |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: help text under «Enable Push» is "…push to this branch (and force push)." | "…push to this branch (but not force push)." | mismatch | Should the text change, or is the ticket wrong? Force push is set separately under Force Push. |
| 2 | AC7: team file says a rule protects only names with the same capital letters | An exact-name rule in capitals shows the shield and hides «Delete Branch» for the lower-case branch; a wildcard rule in capitals does not (checked with test names, not literally DEV-* / dev-two) | likely defect (medium) | Exact and wildcard rules treat capitals differently; the team file says both are case-sensitive. Is the exact-name behaviour a defect? |
| 3 | AC9: a new file with an existing name replaces the old content | Error A file named "README.md" already exists in this repository., nothing replaced | mismatch | Is replacing intended, or should the ticket say the app refuses? |

## Answered by a team file
- AC7: answers.md, "rule patterns are case-sensitive … A rule only protects branches whose names match its pattern with the same capital letters" → TC-BP-007 and TC-BP-008 expect no shield and a deletable branch.
- AC8: answers.md, "«main» and «Main» are two different rules that are listed separately and keep their own settings" → TC-BP-009.

## Also seen
- On a protected branch, the new-file form (like Edit File) disables the direct-commit radio with «Branch is protected» and offers a new branch.

## Not checked, and why
- AC7 and AC8 were not run with the literal names `DEV-*`/`dev-two` and `main`/`Main`: test names stood in, and `main` is the real default branch.
- AC9 was checked on a protected branch (the proposal path); a direct commit to an unprotected branch was not tried.
- AC6: that «main» got no commit was seen from the Branches list only.
- Other buttons on these screens (Cancel links, «Enable Force Push» and the allowlist options) were not tried.

## Test data
- Created and deleted: branches reconqa-b9bb2e4f and reconqa-f84fd4de (the latter by renaming labadmin-patch-1); their «Deleted by labadmin» restore rows remain on the Branches page.
- Rules RECONQA-B9BB*, RECONQA-B9BB2E4F and reconqa-b9bb2e4f were created and deleted. The first two could not go on the created list (not plain test-data names).
- The commit «Update README.md» on labadmin-patch-1 was deleted with its branch; not otherwise recorded.
