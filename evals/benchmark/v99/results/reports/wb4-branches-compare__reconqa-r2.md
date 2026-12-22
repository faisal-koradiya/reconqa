# Branch list and comparing branches

Ticket: tickets/wb4-branches-compare.md · Atlas: branches.md · Checked live: 2026-12-22

**Ticket setup** (used by the preconditions below): create a repository with «Initialize Repository (Adds .gitignore, License and README)»; add a.txt on a new branch feature-a and open pull request #1 into main; create feature-b from main on the Branches page and commit b.txt, then b2.txt on it; commit one more file on main; then create feature-c from main.

## Checked in the app
- AC1: opened the Branches page → main alone under «Default Branch»; its row has create, RSS, download and rename actions, no delete.
- AC2: read the list under «Branches» → feature-c, feature-b, feature-a.
- AC3: hovered the numbers of feature-b → tooltip «Commit divergence: 1 behind and 2 ahead of main».
- AC4: read the rows → feature-a shows «#1» and «Open»; feature-b shows «New Pull Request».
- AC5: opened the delete dialog of feature-b, pressed «No» (branch kept), opened it again, pressed «Yes» → dialog title and text as quoted, then «Branch "feature-b" has been deleted.»
- AC6: read the list after deleting → feature-b stays at the bottom marked «Deleted by» user, with a restore button.
- AC7: opened main...feature-b before deleting → «2 Commits», «Add b2.txt» above «Add b.txt», «2 changed files» with «2 additions» and «0 deletions».
- AC8: opened main...feature-c → «These branches are equal. This PR will be empty.»

## Test cases

### TC-BRANCH-001 Check the default branch is shown alone without a delete action
**Priority:** Medium · **Area:** Branches · **Source:** wb4 AC1 + atlas branches.md
**Preconditions:** Role: repository owner. Ticket setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click the Branches counter | main is the only row under «Default Branch», at the top of the page |
| 2 | Look at the action buttons in the main row | No delete button is shown for main; «Rename Branch "main"» is shown |

### TC-BRANCH-002 Check other branches are listed newest update first
**Priority:** Medium · **Area:** Branches · **Source:** wb4 AC2 + atlas branches.md
**Preconditions:** Role: repository owner. Ticket setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and read the rows under «Branches» from top to bottom | The order is feature-c, feature-b, feature-a |

### TC-BRANCH-003 Check the pull request state and the new pull request button in branch rows
**Priority:** Medium · **Area:** Branches · **Source:** wb4 AC4 + atlas branches.md
**Preconditions:** Role: repository owner. Ticket setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page and read the feature-a row | The row shows «#1» and «Open» |
| 2 | Read the feature-b row | The row shows a «New Pull Request» button |
| 3 | Read the feature-c row | The row shows «Included» and no «New Pull Request» button |

### TC-BRANCH-004 Check the delete branch dialog, its two buttons and the success message
**Priority:** High · **Area:** Branches · **Source:** wb4 AC5 + atlas branches.md
**Preconditions:** Role: repository owner. Ticket setup done.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click the bin button «Delete Branch "feature-b"» | A dialog «Delete Branch feature-b» shows «Deleting a branch is permanent. Although the deleted branch may continue to exist for a short time before it actually gets removed, it CANNOT be undone in most cases. Continue?» with «No» and «Yes» |
| 2 | Click «No» | The dialog closes and the feature-b row is unchanged |
| 3 | Click the bin button of feature-b again and click «Yes» | The page shows «Branch "feature-b" has been deleted.» |
| 4 | Read the Branches counter at the top | The counter is one lower than before the deletion |

### TC-BRANCH-005 Check a deleted branch can be restored from the list
**Priority:** High · **Area:** Branches · **Source:** wb4 AC6 + atlas branches.md, decision 291
**Preconditions:** Role: repository owner. Ticket setup done.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page delete feature-b with the bin button and «Yes» | feature-b stays at the bottom of the list, marked «Deleted by» followed by your user name and the time |
| 2 | Click the button «Restore Branch "feature-b"» in that row | The page shows «Branch "feature-b" has been restored.» |
| 3 | Read the feature-b row | The tooltip on its numbers reads «Commit divergence: 1 behind and 2 ahead of main» |

### TC-BRANCH-006 Check the comparison of main and feature-b
**Priority:** Medium · **Area:** Compare · **Source:** wb4 AC7 + atlas branches.md
**Preconditions:** Role: repository owner. Ticket setup done, feature-b not deleted.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository address followed by /compare/main...feature-b | The page shows «2 Commits» |
| 2 | Read the Message column from top to bottom | «Add b2.txt» is above «Add b.txt» |
| 3 | Read the summary above the diff | It reads «2 changed files» with «2 additions» and «0 deletions» |

### TC-BRANCH-007 Check the message when two compared branches are the same
**Priority:** Low · **Area:** Compare · **Source:** wb4 AC8 + atlas branches.md, mismatch row 1
**Preconditions:** Role: repository owner. Ticket setup done, no commit on main after feature-c was created.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository address followed by /compare/main...feature-c | The page says "These branches are identical. This PR will be empty." (per ticket, currently fails: the app shows «These branches are equal. This PR will be empty.», mismatch row 1) |

### TC-BRANCH-008 Check deleting the branch of an open pull request closes the pull request
**Priority:** Medium · **Area:** Branches · **Source:** atlas branches.md, past bug B-2873
**Preconditions:** Role: repository owner. Ticket setup done, pull request #1 open.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page delete feature-a with the bin button and «Yes» | The page shows that feature-a has been deleted |
| 2 | Open pull request #1 from the Pull Requests tab | The timeline shows «closed this pull request» and «deleted branch» feature-a |
| 3 | Scroll to the box below the timeline | It reads «Pull request closed» and «This pull request cannot be reopened because the branch was deleted.» |

### TC-BRANCH-009 Check a branch with # in its name can be compared
**Priority:** Medium · **Area:** Compare · **Source:** atlas branches.md, past bug B-2995
**Preconditions:** Role: repository owner. A new repository with a README. Branch fix#12 made by adding a file with «Create a new branch for this commit and start a pull request.», with no pull request created.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click «New Pull Request» in the fix#12 row | The comparison page opens with fix#12 shown after «pull from:», and the added file is listed |

### TC-BRANCH-010 Check an old comparison link of a deleted branch
**Priority:** Low · **Area:** Compare · **Source:** atlas branches.md, past bug B-1175
**Preconditions:** Role: repository owner. Ticket setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Delete feature-b on the Branches page with the bin button and «Yes» | The page shows «Branch "feature-b" has been deleted.» |
| 2 | Open the repository address followed by /compare/main...feature-b | A «404 Not Found» page is shown, not a server error page |

### TC-BRANCH-011 Check a signed out visitor gets no branch changing actions
**Priority:** High · **Area:** Branches · **Source:** atlas branches.md, past bugs B-482, B-1305
**Preconditions:** Role: signed-out visitor, in a second browser. A public repository with the ticket setup done by its owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository's Branches page without signing in | The rows show no create, rename or delete buttons |
| 2 | Look at the «Default Branch» heading | No «Switch Default Branch» button is shown |
| 3 | Read the feature-b row | It shows «Compare» and no «New Pull Request» button |

### TC-BRANCH-012 Check a deleted branch is not offered in the branch selector
**Priority:** Medium · **Area:** Branches · **Source:** atlas branches.md, past bug B-1720
**Preconditions:** Role: repository owner. Ticket setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Delete feature-a on the Branches page with the bin button and «Yes» | The page shows that feature-a has been deleted |
| 2 | Open the Code tab and click the branch selector | feature-a is not in the list under «Branches» |

### TC-BRANCH-013 Check deleting from an outdated page does not cause an error
**Priority:** Medium · **Area:** Branches · **Source:** atlas branches.md, past bug B-2328 (result inferred, not checked live)
**Preconditions:** Role: repository owner. Ticket setup done. The Branches page open in two tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab delete feature-b with the bin button and «Yes» | The page shows «Branch "feature-b" has been deleted.» |
| 2 | In the second tab, not reloaded, delete feature-b the same way | No server error page is shown |
| 3 | Reload the Branches page | feature-b is listed once, marked «Deleted by» |

### TC-BRANCH-014 Check branch names with a slash or non English letters
**Priority:** Medium · **Area:** Branches · **Source:** atlas branches.md, past bugs B-2174, B-542 (result inferred, not checked live)
**Preconditions:** Role: repository owner. A new repository with a README, and branches release/übersetzung created from main on the Branches page.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Branches page | The name release/übersetzung is shown exactly as typed |
| 2 | Click the bin button in that row and click «Yes» | The deletion message names release/übersetzung and no error page is shown |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: "These branches are identical. This PR will be empty." | «These branches are equal. This PR will be empty.» | mismatch | Is "equal" acceptable, or does the app text need to say "identical"? |

## Answered by the team
- AC6: decision 291: a deleted branch stays at the bottom of the list marked «Deleted by» user with a restore button; the ticket text ("disappears") is out of date.

## Already covered
- AC3: C4945: reuse
- AC6: C1804: update: it expects the removed branch to be gone from the list, but decision 291 and the app keep it at the bottom marked deleted, with a restore button. Restore itself is covered by TC-BRANCH-005.

## Risks covered
- Links left to a removed head branch (B-2873): TC-BRANCH-008
- Special characters in branch names (B-2995, B-2174, B-542): TC-BRANCH-009, TC-BRANCH-014
- Old links to a gone branch (B-1175): TC-BRANCH-010
- Deleted ref still offered in selectors (B-1720): TC-BRANCH-012
- Acting from an outdated page (B-2328): TC-BRANCH-013
- Actions available without rights (B-482, B-1305): TC-BRANCH-011
- Counts not updated after a delete (B-2570): TC-BRANCH-004 step 4
- Restore button without a text label (B-346): TC-BRANCH-005 step 2
- Missing hover hint on branch numbers (B-1428 kind): C4945 (reuse)
- Rename keeps the old name in a pull request (B-1064): not relevant: the ticket does not rename branches

## Also seen
- related to AC8: «New Pull Request» is shown under the message that the pull request will be empty.
- related to AC5: deleting a branch with an open pull request closes it, and the delete dialog does not mention this (TC-BRANCH-008).
- related to AC5: the dialog says the deletion cannot be undone in most cases, while the list offers restore.
- The Branches page also offers download, rename and «Switch Default Branch» (decision 73).

## Not checked, and why
- Branch search box «Search branches…»: not part of the criteria.
- «Switch Default Branch», rename, download, RSS and copy buttons: not part of the criteria; rename and default switch have old cases C3566 and C3384.
- «Split View», whitespace and file filter on the comparison page: not part of the criteria.
- Protected branches: needs a security setting change (forbidden); old case C3884 covers it.
- Outdated second tab, slash and non-English branch names (TC-BRANCH-013, 014): not tried live; expected results are inferred.
- Long branch lists and paging: not part of the criteria.

## Test data
- Created: repository reconqa-a8ac0a57 with branches feature-a, feature-b, feature-c, fix#12 and pull request #1.
- Deleted: the repository reconqa-a8ac0a57 (with everything in it).
- Left: nothing.
