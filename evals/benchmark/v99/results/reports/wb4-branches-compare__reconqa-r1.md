# Branch list and comparing branches

Ticket: tickets/wb4-branches-compare.md · Atlas: branches.md · Checked live: 2026-12-22

**Setup used by the cases** (each case builds its own copy): as the signed-in user, create a new public repository with a test-data name and tick «Initialize Repository». In the web editor add a file on a new branch `feature-a` with «Create a new branch for this commit and start a pull request.» and create the pull request (#1). On the Branches page create `feature-b` from `main`, commit `b.txt` (message "Add b.txt") and then `b2.txt` (message "Add b2.txt") to it, one line each. Commit one file to `main`. Create `feature-c` from `main`.

`<branch>` in a quoted text means the branch named in the step. The live run used test-data names for the three branches. No open questions.

## Checked in the app
- AC1: opened the Branches page → `main` alone under «Default Branch», no delete button on its row.
- AC2: read the «Branches» list → `feature-c`, `feature-b`, `feature-a` (the order of last update).
- AC3: hovered the `feature-b` numbers → tooltip «Commit divergence: 1 behind and 2 ahead of main».
- AC4: read the rows → `feature-a` shows «#1» and «Open»; `feature-b` shows «New Pull Request».
- AC5: opened delete on `feature-b`, pressed «No» (nothing changed), opened again, pressed «Yes» → the dialog text matched and the banner «Branch "<branch>" has been deleted.» showed.
- AC6: looked at the list after deletion → `feature-b` is still listed at the bottom as «Deleted by <user>» with a restore button (Decision 291).
- AC7: opened `main...feature-b` → «2 Commits», "Add b2.txt" above "Add b.txt", «2 changed files», «2 additions», «0 deletions».
- AC8: opened `main...feature-c` → «These branches are equal. This PR will be empty.»

## Cases

### TC-BR-001 Check that the default branch is listed on its own without a delete action
**Priority:** Medium · **Area:** Branches · **Source:** AC1 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click the «Branches» counter | The heading «Default Branch» is at the top, with only `main` under it |
| 2 | Look at the buttons on the `main` row | There is no «Delete Branch "<branch>"» button for `main` |

---

### TC-BR-002 Check that other branches are listed with the most recently updated first
**Priority:** Medium · **Area:** Branches · **Source:** AC2 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and read the table under «Branches» from top to bottom | The order is `feature-c`, `feature-b`, `feature-a`; `main` is not in this table |

---

### TC-BR-003 Check the pull request state and the New Pull Request button in branch rows
**Priority:** Medium · **Area:** Branches · **Source:** AC4 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and read the `feature-a` row | The row shows «#1» and «Open» |
| 2 | Read the `feature-b` row | The row shows a «New Pull Request» button and no pull request number |

---

### TC-BR-004 Check that answering No in the delete dialog keeps the branch
**Priority:** High · **Area:** Branches · **Source:** AC5 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «Delete Branch "<branch>"» on the `feature-b` row | A dialog titled «Delete Branch <branch>» opens with the buttons «No» and «Yes» |
| 2 | Read the dialog text | It reads «Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?» |
| 3 | Click «No» | The dialog closes and `feature-b` is still listed with its numbers |

---

### TC-BR-005 Check that answering Yes deletes the branch and confirms it
**Priority:** High · **Area:** Branches · **Source:** AC5 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «Delete Branch "<branch>"» on the `feature-b` row, then «Yes» | The page shows «Branch "<branch>" has been deleted.» naming `feature-b` |
| 2 | Look at the branch counter | The count of branches is one lower than before |

---

### TC-BR-006 Check how a deleted branch appears in the list
**Priority:** High · **Area:** Branches · **Source:** AC6, decision Decision 291 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | Delete `feature-b` on the Branches page and confirm with «Yes» | `feature-b` moves to the bottom of the list, marked «Deleted by <user>» |
| 2 | Look at the `feature-b` row | It has no commit numbers and offers «Restore Branch "<branch>"» |
| 3 | Reload the page | The row is still there, marked «Deleted by <user>» |

---

### TC-BR-007 Check the comparison page of a branch with two commits
**Priority:** Medium · **Area:** Compare · **Source:** AC7 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup; `feature-b` not deleted.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<user>/<repo>/compare/main...feature-b` | The page shows «2 Commits» |
| 2 | Read the commit table from top to bottom | «Add b2.txt» is above «Add b.txt» |
| 3 | Read the summary above the file diffs | It shows «2 changed files» with «2 additions» and «0 deletions» |

---

### TC-BR-008 Check the message when comparing a branch with no difference
**Priority:** Low · **Area:** Compare · **Source:** AC8, mismatch row 1 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<user>/<repo>/compare/main...feature-c` | The page says "These branches are identical. This PR will be empty." (per ticket, currently fails: the app shows «These branches are equal. This PR will be empty.», mismatch row 1) |

---

### TC-BR-009 Check that a deleted branch can be restored
**Priority:** High · **Area:** Branches · **Source:** decision Decision 291, past bug B-346 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup; delete `feature-b` first.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page point at the restore button on the `feature-b` row | The button is named «Restore Branch "<branch>"» |
| 2 | Click it | The page shows «Branch "<branch>" has been restored.» |
| 3 | Hover the numbers on the `feature-b` row | The tooltip reads «Commit divergence: 1 behind and 2 ahead of main» |

---

### TC-BR-010 Check that deleting a branch with an open pull request closes it
**Priority:** Medium · **Area:** Pull requests · **Source:** risk from past bug B-2873 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup.

| # | Step | Expected |
|---|---|---|
| 1 | Delete `feature-a` on the Branches page, confirm with «Yes», then reload | The `feature-a` row shows «#1» and «Closed» |
| 2 | Click «#1» | The pull request shows «Closed» and «Pull request closed» |
| 3 | Look at the branch name in the line under the title | `feature-a` is plain text, not a link |

---

### TC-BR-011 Check the old comparison address of a deleted branch
**Priority:** Low · **Area:** Compare · **Source:** risk from past bug B-1175 + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup; delete `feature-b` first.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<user>/<repo>/compare/main...feature-b` | A normal «Page Not Found» page shows, not a server error page |

---

### TC-BR-012 Check that a signed-out visitor cannot manage branches
**Priority:** High · **Area:** Permissions · **Source:** risk from past bug B-482 + atlas branches.md
**Preconditions:** Tester role: visitor who is signed out (second browser). A public repository built as in Setup by another user, with `feature-b` deleted.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<user>/<repo>/branches` while signed out | No «Delete Branch "<branch>"» or «Rename Branch "<branch>"» buttons show on any row |
| 2 | Look at the headings and the `feature-b` row | No «Switch Default Branch» and no «Restore Branch "<branch>"» buttons show |

---

### TC-BR-013 Check the New Pull Request button for a branch name with a hash sign
**Priority:** Medium · **Area:** Compare · **Source:** risk from past bug B-2995 (not checked live) + atlas branches.md
**Preconditions:** Tester role: repository owner. A new repository with a branch named `fix#12` created from `main` and one commit on it.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «New Pull Request» on the `fix#12` row | The comparison page names the full branch `fix#12` and lists its one commit |

---

### TC-BR-014 Check that a branch with a slash in its name can be deleted
**Priority:** Medium · **Area:** Branches · **Source:** risk from past bug B-542 (not checked live) + atlas branches.md
**Preconditions:** Tester role: repository owner. A new repository with a branch named `release/2026-01` created from `main`.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «Delete Branch "<branch>"» on that row, then «Yes» | The page shows «Branch "<branch>" has been deleted.» with the full name |

---

### TC-BR-015 Check that a branch name with non-English letters reads correctly
**Priority:** Low · **Area:** Branches · **Source:** risk from past bug B-2174 (not checked live) + atlas branches.md
**Preconditions:** Tester role: repository owner. A new repository with a branch named `übersetzung` created from `main` and one commit on it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page | The row shows the name `übersetzung` with the letters intact |
| 2 | Hover the numbers on that row | The tooltip shows «Commit divergence:» followed by the counts against `main`, with no garbled characters |

---

### TC-BR-016 Check deleting a branch from a page that is out of date
**Priority:** Medium · **Area:** Branches · **Source:** risk from past bug B-2328 (not checked live) + atlas branches.md
**Preconditions:** Tester role: repository owner. Repository built as in Setup; the Branches page open in two tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab delete `feature-b` and confirm with «Yes» | The first tab shows «Branch "<branch>" has been deleted.» |
| 2 | In the second tab, without reloading, delete `feature-b` and confirm | No server error page shows |
| 3 | Reload the second tab | `feature-b` is listed once, marked «Deleted by <user>» |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: "These branches are identical. This PR will be empty." | «These branches are equal. This PR will be empty.» | mismatch | Is "equal" the intended wording, or must it read "identical"? |

## Answered by the team
- AC6: Decision 291: a deleted branch stays listed at the bottom marked «Deleted by <user>» with a restore button; the ticket text ("disappears") is out of date.

## Already covered
- AC3: C4945: reuse

## Risks covered
- Deleting the source branch of an open pull request (B-2873): TC-BR-010
- Old links to a removed branch (B-1175): TC-BR-011
- Actions available without the right access (B-482, B-1305, B-2449, B-1406): TC-BR-012
- Branch names with special characters (B-2995, B-542, B-2174): TC-BR-013, TC-BR-014, TC-BR-015
- Acting from an out-of-date tab (B-2328, B-702): TC-BR-016
- Restore button has no text for screen readers (B-346): TC-BR-009
- Tooltips missing (B-1428 and similar): AC3, old case C4945
- Lost settings after reload, stale settings forms, double-counting and follow counts (B-2337, B-2490, B-378, B-1898): not relevant: this ticket saves no settings or counts of that kind

## Also seen
- related to AC5/AC6: the dialog says the deletion "CANNOT be undone in most cases", yet a restore button brings the branch back.
- related to AC4: right after deleting a branch with an open pull request, its row still showed «Open»; after a reload it showed «Closed».
- related to AC4: a branch with nothing ahead of `main` shows the label «Included».
- related to AC7: the per-file change tooltip reads "1 changes: 1 additions and 0 deletions" (plural wording).

## Not checked, and why
- Branch names with `#`, `/` and non-English letters, and the two-tab deletion (TC-BR-013 to 016): extra risks outside the criteria, not tried.
- «Switch Default Branch», «Rename Branch "<branch>"», «Download Branch "<branch>"», «RSS Feed», «Copy branch name», the branch search and «Create new branch» «Cancel»: not part of the criteria.
- Protected branches (old case C3884): needs a change to protection settings, which this run does not make.
- Signed-in users with read or write access who are not the owner: only the owner and a signed-out visitor were checked.
- Split view and whitespace options on the comparison page: not part of the criteria.

## Test data
- Created: repository `reconqa-68f97fd5` (branches `reconqa-b73e6616`, `reconqa-f0851a10`, `reconqa-4ad770d8`, pull request #1).
- Deleted: the repository, with everything in it.
- Left: nothing.
