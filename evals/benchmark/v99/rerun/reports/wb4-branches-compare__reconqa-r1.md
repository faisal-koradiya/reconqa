# Branch list and comparing branches

Ticket: tickets/wb4-branches-compare.md · Atlas: branches.md · Checked live: 2026-12-22

**Standard setup** (referred to in Preconditions): as the repository owner, create a new public repository with "Initialize Repository" ticked. Create `feature-a` with one commit (web editor, new file `a.txt`, "Create a new branch") and open pull request #1 into `main`. On the Branches page create `feature-b` from `main`, then commit `b.txt` ("Add b.txt") and `b2.txt` ("Add b2.txt") on it. Commit `m.txt` on `main`. Then create `feature-c` from `main`. Leave about a minute between the commits if you need to tell the times apart. "Branches page" means the repository's branch list.

## Checked in the app
- AC1: opened the Branches page → «main» alone under «Default Branch», no delete action.
- AC2: read the list → `feature-c`, `feature-b`, `feature-a`.
- AC3: hovered the numbers of `feature-b` → tooltip «Commit divergence: 1 behind and 2 ahead of main».
- AC4: read the rows → `feature-a` shows «#1» and «Open»; `feature-b` shows «New Pull Request».
- AC5: pressed delete on `feature-b`, «No», then delete again and «Yes» → dialog title and text as in the ticket; «No» kept the branch; «Yes» showed «Branch "feature-b" has been deleted.».
- AC6: after «Yes» → `feature-b` stays at the bottom of the list with «Deleted by labadmin» and a restore button.
- AC7: opened `main...feature-b` → «2 Commits», «Add b2.txt» above «Add b.txt», «2 changed files», «2 additions», «0 deletions».
- AC8: opened `main...feature-c` → «These branches are equal. This PR will be empty.».

## Cases

### TC-BRANCH-001 Check the default branch is shown alone and cannot be deleted
**Priority:** High · **Area:** Branches · **Source:** AC1 + atlas branches.md; decision 73
**Preconditions:** Role: repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page | «main» is the only branch under «Default Branch», above the «Branches» list |
| 2 | Look at the actions in the «main» row | No delete action is offered; download and rename actions are shown |

### TC-BRANCH-002 Check other branches are listed with the most recently updated first
**Priority:** Medium · **Area:** Branches · **Source:** AC2 + atlas branches.md
**Preconditions:** Role: repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and read the «Branches» list from top to bottom | The order is `feature-c`, `feature-b`, `feature-a`; «main» is not in this list |

### TC-BRANCH-003 Check a row shows the open pull request or a button to create one
**Priority:** Medium · **Area:** Branches · **Source:** AC4 + atlas branches.md
**Preconditions:** Role: repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and read the `feature-a` row | The row shows «#1» and «Open» |
| 2 | Read the `feature-b` row | The row shows «New Pull Request» and no pull request number |
| 3 | Read the `feature-c` row | The row shows «Included» and no «New Pull Request» button |
| 4 | Click «New Pull Request» in the `feature-b` row | The comparison of `feature-b` into `main` opens |

### TC-BRANCH-004 Check deleting a branch asks first and reports the deletion
**Priority:** High · **Area:** Branches · **Source:** AC5 + atlas branches.md
**Preconditions:** Role: repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click the delete action in the `feature-b` row | A dialog titled «Delete Branch feature-b» shows «Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?» with «No» and «Yes» |
| 2 | Click «No» | The dialog closes and `feature-b` is still listed with its delete action |
| 3 | Click the delete action again, then «Yes» | The page shows «Branch "feature-b" has been deleted.» |

### TC-BRANCH-005 Check the comparison of a branch that is ahead of main
**Priority:** Medium · **Area:** Compare · **Source:** AC7 + atlas branches.md
**Preconditions:** Role: repository owner. Standard setup; `feature-b` is not deleted.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<owner>/<repository>/compare/main...feature-b` | The page shows «2 Commits» |
| 2 | Read the commit list | «Add b2.txt» is listed above «Add b.txt» |
| 3 | Read the file summary | It shows «2 changed files» with «2 additions» and «0 deletions» |

### TC-BRANCH-006 Check the comparison of identical branches says they are identical
**Priority:** Medium · **Area:** Compare · **Source:** AC8 + atlas branches.md; mismatch row 1
**Preconditions:** Role: repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<owner>/<repository>/compare/main...feature-c` | The page shows "These branches are identical. This PR will be empty." (per ticket, currently fails: the app shows «These branches are equal. This PR will be empty.», mismatch row 1) |

### TC-BRANCH-007 Check deleting from an outdated page reports a failure
**Priority:** Medium · **Area:** Branches · **Source:** past bug B-2328 + atlas branches.md
**Preconditions:** Role: repository owner. Standard setup. The Branches page is open in two browser tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab delete `feature-b` and confirm with «Yes» | The page shows «Branch "feature-b" has been deleted.» |
| 2 | In the second tab, without reloading, delete `feature-b` and confirm with «Yes» | The message «Failed to delete branch "feature-b".» is shown |

### TC-BRANCH-008 Check a deleted branch stays listed and can be restored
**Priority:** High · **Area:** Branches · **Source:** AC6 + atlas branches.md; decision 291; past bug B-346
**Preconditions:** Role: repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page delete `feature-b` and confirm with «Yes» | `feature-b` stays at the bottom of the list with «Deleted by labadmin» (your user name) |
| 2 | Hover the restore button in that row | The button is named «Restore Branch "feature-b"» |
| 3 | Click the restore button | The page shows «Branch "feature-b" has been restored.» |
| 4 | Read the `feature-b` row | It is a normal branch again with «Commit divergence: 1 behind and 2 ahead of main» |

### TC-BRANCH-009 Check a branch with # in its name opens the right comparison
**Priority:** Medium · **Area:** Branches · **Source:** past bug B-2995 + atlas branches.md
**Preconditions:** Role: repository owner. Standard setup. On the Branches page a branch `fix#1` is created from `feature-b`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and click «New Pull Request» in the `fix#1` row | The comparison page opens for `fix#1`, with the full name, and lists «Add b2.txt» and «Add b.txt» |

### TC-BRANCH-010 Check a deleted branch is no longer offered for comparing or browsing
**Priority:** Medium · **Area:** Compare · **Source:** past bugs B-1175, B-1720 + atlas branches.md (step 2 not checked live)
**Preconditions:** Role: repository owner. Standard setup. `feature-b` has been deleted on the Branches page.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<owner>/<repository>/compare/main...feature-b` | The page shows «404 Not Found», not a server error |
| 2 | Open the Code tab and open the branch selector | `feature-b` is not offered |

### TC-BRANCH-011 Check deleting the branch of an open pull request closes it
**Priority:** High · **Area:** Pull requests · **Source:** past bug B-2873 + atlas branches.md
**Preconditions:** Role: repository owner. Standard setup.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page delete `feature-a` and confirm with «Yes» | The page shows that the branch was deleted |
| 2 | Open pull request #1 | It shows «Closed», and «This pull request cannot be reopened because the branch was deleted.» |
| 3 | Look at the branch name `feature-a` next to «deleted branch» | The name is plain text, not a link |

### TC-BRANCH-012 Check a signed-out visitor gets no branch actions that change data
**Priority:** High · **Area:** Branches · **Source:** past bugs B-482, B-1305 + atlas branches.md
**Preconditions:** Role: signed-out visitor, in a second browser. Standard setup by the owner; the owner has deleted `feature-a`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository's Branches page without signing in | No rename, delete or restore action is shown |
| 2 | Look for pull request and default branch buttons | Neither «New Pull Request» nor «Switch Default Branch» is shown |

### TC-BRANCH-013 Check a branch with a slash and non-English letters can be listed and deleted
**Priority:** Medium · **Area:** Branches · **Source:** past bugs B-542, B-2174 (not checked live)
**Preconditions:** Role: repository owner. Standard setup. On the Branches page a branch `team/übersetzung` is created from `feature-b`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page | The name `team/übersetzung` is shown exactly as typed |
| 2 | Hover its behind/ahead numbers | The tooltip gives the counts against `main` with readable text |
| 3 | Delete the branch and confirm with «Yes» | The page reports the deletion with the full name, and no «404 Not Found» page appears |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: "These branches are identical. This PR will be empty." | «These branches are equal. This PR will be empty.» | mismatch | Which word is intended, "identical" or "equal"? |

## Answered by the team
- AC6: Decision 291: a deleted branch stays at the bottom of the branch list marked «Deleted by labadmin» with a restore button; the ticket text ("disappears straight away") is out of date.

## Already covered
- AC3: C4945: reuse
- AC6: C1804: update: it expects the removed branch to be gone from the list; decision 291 and the app keep it at the bottom marked "Deleted by <user>" with a restore button (see TC-BRANCH-008).

## Risks covered
- Same action from two tabs or an outdated page (B-2328): TC-BRANCH-007
- Restore button without a name; branch removed by mistake (B-346): TC-BRANCH-008
- «#» in a branch name breaks the compare link (B-2995): TC-BRANCH-009
- Old links and selectors for a removed branch or tag (B-1175, B-1720): TC-BRANCH-010
- Open pull request left pointing at a removed branch (B-2873): TC-BRANCH-011
- People without rights can change things (B-482, B-1305): TC-BRANCH-012
- Slash or non-English letters in names (B-542, B-2174): TC-BRANCH-013
- Branch rename leaving the old name in a pull request (B-1064): not relevant: the ticket does not rename branches
- Missing tooltips on commit icons (B-1706, B-1428 and others): not relevant to the branch numbers, whose tooltip C4945 checks
- Deleted branch protection and rule order (B-2291): not relevant: no protection rules in this ticket

## Also seen
- related to AC8: the identical comparison still offers «New Pull Request».
- The `feature-c` row shows «Included» instead of a pull request button (TC-BRANCH-003).
- Deleting a branch with an open pull request closes the pull request without any extra warning in the dialog (dialog seen for `feature-b`; `feature-a`'s dialog text was not read).
- The branch counter drops after a deletion although the deleted row stays listed.

## Not checked, and why
- Download menus, «RSS Feed», «Copy branch name», «Rename Branch», «Switch Default Branch» and the branch search: not part of the criteria.
- «Cancel» in the create-branch dialog: not tried, outside the criteria.
- TC-BRANCH-013 and step 2 of TC-BRANCH-010: written from past bugs, not run live.
- A signed-in second user without write access: only the signed-out view was checked.
- Branch list paging with many branches: not tried.

## Test data
- Created: repository `reconqa-19c8cfa8` with branches `feature-a`, `feature-b`, `feature-c`, `fix#1` and pull request #1. The ticket's branch names were used inside this test repository.
- Deleted: the whole repository, through its settings page.
- Left: nothing.
