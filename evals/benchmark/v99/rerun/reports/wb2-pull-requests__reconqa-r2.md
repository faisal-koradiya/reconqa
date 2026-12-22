# Test cases: Pull requests, work in progress, close and reopen

Ticket: tickets/wb2-pull-requests.md · Atlas: pull-requests.md · Checked live: 2026-12-22

Setup used by the preconditions ("standard repository"): create a new repository with "Initialize Repository"; add the file feature-a.txt in the web editor with «Create a new branch for this commit and start a pull request.», branch name feature-a, then «Propose file change».

AC4 and AC7 are covered by old cases (see "Already covered").

## Checked in the app
- AC1: opened main...feature-a and pressed «New Pull Request» → title pre-filled with «Add feature-a.txt», not the branch name.
- AC2: read the hint under the title → «Start the title with WIP: to prevent the pull request from being merged accidentally.»
- AC3: clicked the hint link → title became "WIP: Add feature-a.txt"; a second click changed nothing.
- AC4: created the pull request with that title → label «Draft», «This pull request is marked as a work in progress.», button «Remove WIP: prefix».
- AC5: pressed «Remove WIP: prefix» → label «Open», timeline "labadmin marked the pull request as ready for review".
- AC6: renamed the pull request to "[WIP] Add feature-a.txt" → label «Draft», button «Remove [WIP] prefix».
- AC7: closed, typed text on open and closed, reopened → labels «Closed» and «Open», both timeline lines, buttons «Reopen Pull Request», «Close with Comment», «Reopen with Comment».
- AC8: looked at the closed pull request → box with «Pull request closed» and «Please reopen this pull request to perform a merge.».

## Cases

### TC-PR-001 Check the title pre-filled on the new pull request form
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC1 + atlas pull-requests.md, mismatch row 1
**Preconditions:** Role: repository owner. Standard repository; branch feature-a has one commit "Add feature-a.txt" on top of main.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison page main...feature-a and press «New Pull Request» | The form opens. The field «Title» contains "feature-a" (per ticket, currently fails: the app shows «Add feature-a.txt», mismatch row 1) |

### TC-PR-002 Check the work-in-progress hint under the title field
**Priority:** Low · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC2 + atlas pull-requests.md, mismatch row 2
**Preconditions:** Role: repository owner. Standard repository with branch feature-a.

| # | Step | Expected |
|---|---|---|
| 1 | Open main...feature-a, press «New Pull Request» and read the hint under «Title» | The hint reads "Start the title with WIP: to prevent the Pull Request from being merged accidentally." (per ticket, currently fails: the app shows «Start the title with WIP: to prevent the pull request from being merged accidentally.», mismatch row 2) |

### TC-PR-003 Check that the hint link adds the WIP prefix once
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC3 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Standard repository with branch feature-a.

| # | Step | Expected |
|---|---|---|
| 1 | Open main...feature-a and press «New Pull Request» | The form opens with a title already filled in |
| 2 | Click «Start the title with WIP:» in the hint | The title is the earlier text with "WIP: " in front |
| 3 | Click «Start the title with WIP:» again | The title is unchanged, with one "WIP: " only |

### TC-PR-004 Check that removing the WIP prefix marks the pull request ready
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC5 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Standard repository; a pull request from feature-a to main titled "WIP: Add feature-a.txt" is open on screen.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Remove WIP: prefix» in the merge box | The state label reads «Open» and the title has no "WIP: " |
| 2 | Read the last timeline line | Your user name followed by «marked the pull request as ready for review» |

### TC-PR-005 Check that a title starting with [WIP] keeps the pull request open
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC6 + atlas pull-requests.md, mismatch row 3
**Preconditions:** Role: repository owner. Standard repository with branch feature-a.

| # | Step | Expected |
|---|---|---|
| 1 | Open main...feature-a, press «New Pull Request», set «Title» to "[WIP] Add feature-a.txt" and press «Create Pull Request» | The state label reads «Open» (per ticket, currently fails: the app shows «Draft», mismatch row 3) |
| 2 | Read the merge box | No work-in-progress message (per ticket, currently fails: the app shows «This pull request is marked as a work in progress.» with «Remove [WIP] prefix», mismatch row 3) |

### TC-PR-006 Check the bottom box on a closed pull request
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC8 + atlas pull-requests.md, decision Decision 182
**Preconditions:** Role: repository owner. Standard repository; an open pull request from feature-a to main.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Close Pull Request» and look above the comment box | A box shows «Pull request closed» and «Please reopen this pull request to perform a merge.» |
| 2 | Look at the buttons in that box | «Delete Branch» is shown |
| 3 | Press «Reopen Pull Request» | The «Pull request closed» box is gone |

### TC-PR-007 Check the side bar link that adds the WIP prefix
**Priority:** Low · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC5 (related) + atlas pull-requests.md
**Preconditions:** Role: repository owner. Standard repository; an open pull request from feature-a to main without a prefix in the title.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Still in progress? Add WIP: prefix» in the side bar | The title starts with "WIP: " and the state label reads «Draft» |
| 2 | Read the last timeline line | Your user name followed by «marked the pull request as work in progress» |

### TC-PR-008 Check that a non-collaborator cannot close or un-draft a pull request
**Priority:** High · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md + atlas pull-requests.md, past bugs B-482, B-1305, B-2152
**Preconditions:** Roles: repository owner, and a second user who is not a collaborator (register one with a new test email in a second browser). Public standard repository; a pull request titled "WIP: Add feature-a.txt" created by the owner.

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open the pull request | The merge box shows «You are not authorized to merge this pull request.» and «This pull request is marked as a work in progress.» |
| 2 | (second user) Look at the merge box, side bar and comment area for controls | No «Remove WIP: prefix», «Still in progress? Add WIP: prefix», «Close Pull Request» or «Edit» control for the title |

### TC-PR-009 Check closing with a comment from a page opened before the close
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC7 + atlas pull-requests.md, past bugs B-2328, B-1010
**Preconditions:** Role: repository owner. Standard repository; an open pull request from feature-a to main, open in two browser tabs (A and B).

| # | Step | Expected |
|---|---|---|
| 1 | In tab B type a comment, without sending it | The button reads «Close with Comment» |
| 2 | In tab A press «Close Pull Request» | The state label reads «Closed» |
| 3 | In tab B press «Close with Comment» | The comment is listed and the timeline has one «closed this pull request» line |
| 4 | Reload the page | The comment is still listed and the label reads «Closed» |

### TC-PR-010 Check reopening with a comment from a page opened before the reopen
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC7 + atlas pull-requests.md, past bug B-702
**Preconditions:** Role: repository owner. Standard repository; a closed pull request from feature-a to main, open in two browser tabs (A and B).

| # | Step | Expected |
|---|---|---|
| 1 | In tab B type a comment, without sending it | The button reads «Reopen with Comment» |
| 2 | In tab A press «Reopen Pull Request» | The state label reads «Open» |
| 3 | In tab B press «Reopen with Comment» | The comment is listed and the timeline has one «reopened this pull request» line |

### TC-PR-011 Check that a title edit from an old page does not silently undo a newer title
**Priority:** High · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md + atlas pull-requests.md, past bugs B-2337, B-2110 (not run live)
**Preconditions:** Role: repository owner. Standard repository; an open pull request from feature-a to main, open in two browser tabs (A and B), both with the title field opened with «Edit».

| # | Step | Expected |
|---|---|---|
| 1 | In tab A change the title and press «Save» | The new title is shown |
| 2 | In tab B type a different title and press «Save» | A warning is shown, or the timeline records both «changed title from» changes so the first title can be recovered |

### TC-PR-012 Check the new pull request form for a branch with # in its name
**Priority:** Medium · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC1 + atlas pull-requests.md, past bug B-2995 (not run live)
**Preconditions:** Role: repository owner. New initialized repository with a branch fix#12 that has one commit on top of main.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison of main with fix#12 and press «New Pull Request» | The form opens and the comparison still names the full branch fix#12 |
| 2 | Press «Create Pull Request» | The pull request page names fix#12 as the source branch |

### TC-PR-013 Check the remove-prefix button on a phone-width screen
**Priority:** Low · **Area:** Pull requests · **Source:** tickets/wb2-pull-requests.md AC5 + atlas pull-requests.md, past bug B-1292 (not run live)
**Preconditions:** Role: repository owner. Standard repository; a pull request titled "WIP: Add feature-a.txt"; browser window 375 pixels wide.

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request and scroll to the merge box | The whole label of «Remove WIP: prefix» is readable and the button is inside the screen |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: the title is pre-filled with the branch name "feature-a" | The title is «Add feature-a.txt», the message of the single commit | mismatch | Is the commit message intended when the branch has exactly one commit? If so, update the ticket. |
| 2 | AC2: "…to prevent the Pull Request from being merged accidentally." | «Start the title with WIP: to prevent the pull request from being merged accidentally.» (lower-case "pull request") | mismatch | Which capitalisation is correct? |
| 3 | AC6: only "WIP:" marks work in progress; "[WIP]" keeps the label «Open» | A "[WIP]" title gives «Draft», the work-in-progress message and «Remove [WIP] prefix» | mismatch | Should "[WIP]" be a work-in-progress prefix? |

## Answered by the team
AC8: Decision 182: a closed pull request keeps the bottom box with «Pull request closed», «Please reopen this pull request to perform a merge.» and the delete-branch button; the ticket text ("merge box is hidden completely") is out of date. The app does this.

## Already covered
- AC4: C2030: reuse
- AC7: C3932: update: with text typed the buttons read «Close with Comment» and «Reopen with Comment», not "Comment and Close" and "Comment and Reopen"

## Risks covered
- Someone without rights changes or closes a pull request: B-482, B-1305, B-2152: TC-PR-008
- Acting from an out-of-date page or two people at once: B-2328, B-702: TC-PR-009, TC-PR-010
- A newer value silently overwritten: B-2337, B-2110: TC-PR-011
- A saved value lost after reload: B-1010: TC-PR-009
- Special characters in a branch name break the comparison: B-2995: TC-PR-012
- Button text cut off on narrow screens: B-1292: TC-PR-013
- Branch rename leaves the old name in the header: B-1064: not relevant: nothing in this ticket renames a branch
- Merge behaviour or merged counts: B-2300, B-378: not relevant: the ticket does not merge
- Slow page with many review entries: B-3025: not relevant: needs a large history, which this ticket does not create

## Also seen
- Related to AC4: the owner's merge box still shows a «Create merge commit» button while the pull request is «Draft»; it was not clicked, so whether the merge is refused is unknown.
- Clicking the hint link a second time does not add a second "WIP: " (TC-PR-003).
- The side bar offers «Still in progress? Add WIP: prefix» on a non-WIP pull request (TC-PR-007).

## Not checked, and why
- TC-PR-011, TC-PR-012, TC-PR-013: written from past bugs, not run live.
- «Create merge commit» and its menu: merging is outside this ticket.
- «Delete Branch» on the closed pull request: it would have removed the branch needed for reopening.
- «Cancel» on the title edit, and the «Preview» tab: outside the criteria.
- Lower-case "wip:" prefix: the ticket does not say whether letter case matters.

## Test data
- Created and deleted: repository reconqa-4afbbc30 (with branch feature-a, pull request #1 and the comments reconqa-f1922310, reconqa-a3151cbb).
- Left: account reconqa-80b76a11@example.test (second user), because accounts are not deleted.
