# Pull requests: open, work in progress, close and reopen

Ticket: tickets/wb2-pull-requests.md · Atlas: pull-requests.md · Checked live: 2026-12-22

Notes: "Test repository" below means a new repository with a README on `main`, created by the tester, whose name starts with reconqa. "Feature branch" means `feature-a` with one commit "Add feature-a.txt", made in the web editor with «Create a new branch for this commit and start a pull request.» and «Propose file change». AC4 and AC7 have old cases (see "Already covered").

## Checked in the app
- AC1: opened `main...feature-a` (one commit), clicked New Pull Request → title pre-filled «Add feature-a.txt», not the branch name.
- AC2: read the hint under the title → it says "pull request" in lower case.
- AC3: clicked the hint link → «WIP: » added in front; a second click added nothing.
- AC4: created the pull request with the «WIP:» title → label «Draft», draft message and «Remove WIP: prefix» button.
- AC5: pressed «Remove WIP: prefix» → label «Open», timeline «marked the pull request as ready for review».
- AC6: edited the title to start with «[WIP]» → label «Draft», button «Remove [WIP] prefix».
- AC7: typed a comment (open and closed), closed and reopened → labels, button names and timeline entries as the ticket says.
- AC8: closed the pull request → the box stays visible with «Pull request closed».

### TC-PR-001 Check the title pre-filled on a new pull request from a one-commit branch
**Priority:** Medium · **Area:** Pull requests · **Source:** AC1, mismatch row 1 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with the feature branch, no pull request yet.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/<owner>/<repo>/compare/main...feature-a` and click «New Pull Request» | The form opens and the «Title» field reads "feature-a" (per ticket, currently fails: the app shows «Add feature-a.txt», mismatch row 1) |

---

### TC-PR-002 Check the wording of the work in progress hint
**Priority:** Low · **Area:** Pull requests · **Source:** AC2, mismatch row 2 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with the feature branch, no pull request yet.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new pull request form with «New Pull Request» and read the line under «Title» | The line reads "Start the title with WIP: to prevent the Pull Request from being merged accidentally." (per ticket, currently fails: the app shows "pull request" in lower case, mismatch row 2) |

---

### TC-PR-003 Check that the hint link adds the WIP prefix only once
**Priority:** Medium · **Area:** Pull requests · **Source:** AC3 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with the feature branch; the new pull request form is open.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Start the title with WIP:» under the title field | «WIP: » stands in front of the title that was already there |
| 2 | Click the same link again | The title has one prefix only |

---

### TC-PR-004 Check marking a draft as ready and back to work in progress
**Priority:** Medium · **Area:** Pull requests · **Source:** AC5 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with an open pull request from the feature branch whose title starts with «WIP:».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Remove WIP: prefix» in the merge box | The label reads «Open» and the title has no prefix<br>The timeline shows your user name and «marked the pull request as ready for review» |
| 2 | Click «Still in progress? Add WIP: prefix» in the side bar | The label reads «Draft»<br>The timeline shows «marked the pull request as work in progress» |

---

### TC-PR-005 Check that a title starting with [WIP] keeps the pull request open
**Priority:** Medium · **Area:** Pull requests · **Source:** AC6, mismatch row 3 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with an open pull request from the feature branch with no prefix in its title.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit» next to the title, put "[WIP] " in front of the title and click «Save» | The label stays «Open» (per ticket, currently fails: the app shows «Draft» and «Remove [WIP] prefix», mismatch row 3) |

---

### TC-PR-006 Check the merge box on a closed pull request
**Priority:** Medium · **Area:** Pull requests · **Source:** AC8, decision 182 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with an open pull request from the feature branch.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Close Pull Request» | The box stays visible with «Pull request closed» and «Please reopen this pull request to perform a merge.»<br>The box has a «Delete Branch» button |
| 2 | Click «Reopen Pull Request» | The label reads «Open» and the «Pull request closed» box is gone |

---

### TC-PR-007 Check that a draft pull request cannot be merged
**Priority:** Medium · **Area:** Pull requests · **Source:** ticket user story + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with an open pull request from the feature branch whose title starts with «WIP:».

| # | Step | Expected |
|---|---|---|
| 1 | Click «Create merge commit» in the merge box | A merge message form opens |
| 2 | Click «Create merge commit» in the form | A message shows «This pull request cannot be merged because it is marked as being a work in progress.»<br>The label stays «Draft» |

---

### TC-PR-008 Check that an outsider cannot remove the WIP mark or close the pull request
**Priority:** High · **Area:** Pull requests · **Source:** risk B-482, B-1305 + atlas pull-requests.md
**Preconditions:** Role: signed-in user with no rights on the repository. The owner has a public test repository with a «WIP:» pull request. Register the second user at `/user/sign_up` in a second browser, with a new test email.

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request URL (second user) | The draft message «This pull request is marked as a work in progress.» is shown<br>There is no «Remove WIP: prefix», «Close Pull Request» or «Edit» button |

---

### TC-PR-009 Check that removing the prefix from an old page keeps a newer title
**Priority:** High · **Area:** Pull requests · **Source:** risk concurrent edit (B-2037), Also seen item 1 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with a «WIP:» pull request from the feature branch, open in tab A and tab B.

| # | Step | Expected |
|---|---|---|
| 1 | In tab A click «Edit», change the title to "WIP: new title" and click «Save» | The title reads "WIP: new title" |
| 2 | In tab B, without reloading, click «Remove WIP: prefix» | The title reads "new title" (currently fails: the app puts the old title back, see Also seen) |

---

### TC-PR-010 Check closing and reopening from a page that is out of date
**Priority:** Medium · **Area:** Pull requests · **Source:** risk B-702, B-2328 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with an open pull request, open in tab A and tab B.

| # | Step | Expected |
|---|---|---|
| 1 | In tab A click «Close Pull Request» | The label reads «Closed» |
| 2 | In tab B, without reloading, click «Close Pull Request» | No error page; the timeline has one «closed this pull request» entry |
| 3 | In tab A reload, then click «Reopen Pull Request» in tab A | The label reads «Open» |
| 4 | In tab B click «Reopen Pull Request» | No error page; the timeline has one «reopened this pull request» entry |

---

### TC-PR-011 Check that a closing comment is kept after reload
**Priority:** High · **Area:** Pull requests · **Source:** risk comment lost after reload (B-134, B-1010, B-2328) + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with an open pull request.

| # | Step | Expected |
|---|---|---|
| 1 | Type a comment and click «Close with Comment» | The label reads «Closed» |
| 2 | Reload the page | The comment text is shown once in the timeline<br>The label reads «Closed» |

---

### TC-PR-012 Check a closed pull request after its branch is deleted
**Priority:** Medium · **Area:** Pull requests · **Source:** risk B-2873 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with a closed pull request from the feature branch.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Delete Branch» in the box | A banner says the branch has been deleted |
| 2 | Read the box and the header | The box shows «This pull request cannot be reopened because the branch was deleted.»<br>There is no «Reopen Pull Request» button<br>The branch name in the header is plain text, not a link |

---

### TC-PR-013 Check a pull request from a branch with a hash in its name
**Priority:** Medium · **Area:** Pull requests · **Source:** risk B-2995 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository; a branch named "fix#1" with one commit, made in the web editor.

| # | Step | Expected |
|---|---|---|
| 1 | On the comparison page of the new branch click «New Pull Request» | The form opens and «pull from:» shows the full branch name, including "#1" |
| 2 | Click «Create Pull Request» | The pull request page opens |

---

### TC-PR-014 Check the pull request header after renaming its branch
**Priority:** Low · **Area:** Pull requests · **Source:** risk B-1064 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with an open pull request from a branch.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page click the rename button of that branch, type a new name and click «Confirm» | The branch list shows the new name |
| 2 | Open the pull request | The header shows the new branch name |

---

### TC-PR-015 Check the draft message and button on a phone width
**Priority:** Low · **Area:** Pull requests · **Source:** risk B-1292, B-307 + atlas pull-requests.md
**Preconditions:** Role: repository owner. Test repository with a «WIP:» pull request.

| # | Step | Expected |
|---|---|---|
| 1 | Set the browser width to 375 pixels and scroll to the merge box | The «Remove WIP: prefix» button label is fully visible, not cut off |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: the title is pre-filled with the branch name "feature-a" | With one commit the title is «Add feature-a.txt» (the commit message) | mismatch | Is the commit message the intended default for a one-commit branch? |
| 2 | AC2: "…to prevent the Pull Request from being merged accidentally." | «Start the title with WIP: to prevent the pull request from being merged accidentally.» (lower case) | mismatch | Which capitalisation is intended? |
| 3 | AC6: a title starting "[WIP]" keeps the label "Open" | Label «Draft», button «Remove [WIP] prefix», timeline «marked the pull request as work in progress» | mismatch | Is "[WIP]" meant to count as work in progress? |

## Answered by the team
- AC8: Decision 182: a closed pull request keeps the box visible with «Pull request closed», «Please reopen this pull request to perform a merge.» and the delete-branch button; the ticket text is out of date. The app does this.

## Already covered
- AC4: C2030: reuse
- AC7: C3932: update: the buttons with text typed are now «Close with Comment» and «Reopen with Comment» (the case says "Comment and Close" / "Comment and Reopen"); add that the button reads «Reopen Pull Request» after closing.

## Risks covered
- Outsider or reader can close or unmark a pull request (B-482, B-1305): TC-PR-008 (buttons only; posting directly to the address was not tried)
- Double events or errors from a second tab (B-702, B-2328): TC-PR-010, TC-PR-011
- A newer edit overwritten without warning (B-2037, B-2110): TC-PR-009
- Comment or change lost after reload (B-134, B-1010, B-2162, B-2431): TC-PR-011
- Deleted head branch leaves a broken pull request (B-2873): TC-PR-012
- Special character in a branch name breaks the compare page (B-2995): TC-PR-013
- Branch rename keeps the old name in the header (B-1064): TC-PR-014
- Button text cut off on narrow screens (B-1292, B-307): TC-PR-015
- Default merge style no longer allowed (B-2300): not relevant: the ticket changes no merge settings
- Activity page counts twice (B-378): not relevant: the Activity page is not one of the ticket's screens
- Slow pages with many entries (B-3025, B-2201): not relevant: the ticket changes nothing about list volume

## Also seen
1. Likely defect, severity high (related to AC5): a page opened before a title edit still offers «Remove WIP: prefix»; pressing it put the old title back, and the timeline showed the title changed from the new one to the old one. The newer title is lost without warning (TC-PR-009).
2. A draft still shows «This pull request can be merged automatically.» and an active «Create merge commit» button; the merge is only refused after confirming (TC-PR-007).
3. The refusal message is shown with an empty "()" in front of it.
4. The side bar of an open pull request has «Still in progress? Add WIP: prefix» (TC-PR-004).

## Not checked, and why
- «Cancel» on the title edit and on the merge form: extra control, not part of a criterion.
- «Cancel» in the rename-branch dialog, «Preview», attachments and side bar fields (reviewers, labels, milestone): outside the ticket.
- Lower-case "wip:" prefix: not tried.
- A reader posting a close request directly to the server (B-482): only the UI was checked.
- A «[WIP]» title typed on the new pull request form: only the title edit was tried.

## Test data
- Created and deleted: repository reconqa-fa2bd934 (with branches, pull requests #1 and #2 and comment reconqa-c0f7e3c7).
- Left: account reconqa-0a3637c6@example.test (accounts are not deleted).
