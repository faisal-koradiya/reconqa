# Pull requests: open, work in progress, close and reopen

Ticket: tickets/wb2-pull-requests.md · Atlas: pull-requests.md · Checked live: 2026-12-22

Setup used by the cases ("the test repository"): create a new repository with "Initialize Repository" ticked; in the web editor add `feature-a.txt` with commit message "Add feature-a.txt", choose «Create a new branch for this commit and start a pull request.», name the branch `feature-a`, click «Propose file change». "The pull request" is created from the page that opens.

## Checked in the app
- AC1: clicked «New Pull Request» on `main...feature-a` → form opens, «Title» holds «Add feature-a.txt», not "feature-a".
- AC2: read the hint under the title → «Start the title with WIP: to prevent the pull request from being merged accidentally.» (lower-case "pull request").
- AC3: clicked «Start the title with WIP:» → title reads "WIP: Add feature-a.txt".
- AC4: created the pull request with that title → «Draft», «This pull request is marked as a work in progress.», button «Remove WIP: prefix».
- AC5: pressed «Remove WIP: prefix» → «Open», timeline "labadmin" «marked the pull request as ready for review».
- AC6: saved the title "[WIP] Add feature-a.txt" and reloaded → «Draft», button «Remove [WIP] prefix».
- AC7: typed a comment (not posted), closed, typed again, reopened → labels, button texts and timeline lines as the ticket says.
- AC8: looked at the closed pull request → the bottom box is shown with «Pull request closed».

### TC-PR-001 Check the new pull request form title and WIP hint
**Priority:** Medium · **Area:** PR · **Source:** wb2-pull-requests AC1, AC2 + atlas pull-requests.md; mismatch rows 1, 2
**Preconditions:** Tester has the repository owner role; the test repository exists with branch `feature-a`; no pull request yet.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison page `main...feature-a` and click «New Pull Request» | The form opens; «Title» holds "feature-a" (per ticket, currently fails: the app shows «Add feature-a.txt», mismatch row 1) |
| 2 | Read the hint under the title field | It reads "Start the title with WIP: to prevent the Pull Request from being merged accidentally." (per ticket, currently fails: the app shows «pull request» in lower case, mismatch row 2) |

---

### TC-PR-002 Check that the hint link creates a draft pull request
**Priority:** Medium · **Area:** PR · **Source:** wb2-pull-requests AC3, AC4 + atlas pull-requests.md; reuses C2030
**Preconditions:** Tester has the repository owner role; the test repository exists with branch `feature-a`; no pull request yet.

| # | Step | Expected |
|---|---|---|
| 1 | Open `main...feature-a`, click «New Pull Request», then click «Start the title with WIP:» under the title | "WIP: " stands in front of the title already in «Title» |
| 2 | Click «Create Pull Request» | The label by the title reads «Draft» |
| 3 | Scroll to the merge box | It says «This pull request is marked as a work in progress.» with a button «Remove WIP: prefix» |
| 4 | Set the browser window to 375 px wide and look at that button | The whole button label is readable |

---

### TC-PR-003 Check that removing the WIP prefix marks the pull request ready
**Priority:** Medium · **Area:** PR · **Source:** wb2-pull-requests AC5 + atlas pull-requests.md
**Preconditions:** Tester has the repository owner role; a pull request titled "WIP: Add feature-a.txt" is open in the test repository.

| # | Step | Expected |
|---|---|---|
| 1 | On the pull request, press «Remove WIP: prefix» | The label reads «Open» and the title has no "WIP:" |
| 2 | Read the last timeline line | It shows your user name and «marked the pull request as ready for review» |
| 3 | Reload the page | The label still reads «Open» and the title still has no "WIP:" |

---

### TC-PR-004 Check which title prefixes mark a pull request as work in progress
**Priority:** Medium · **Area:** PR · **Source:** wb2-pull-requests AC6 + atlas pull-requests.md; mismatch row 3
**Preconditions:** Tester has the repository owner role; an «Open» pull request without a prefix exists in the test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Edit» by the title, put "[WIP] " in front, click «Save», reload | The label reads «Open» (per ticket, currently fails: the app shows «Draft», mismatch row 3) |
| 2 | Click «Edit», change the title to start with "WIP: ", click «Save», reload | The label reads «Draft» and the new title is kept |
| 3 | Click «Edit», type another title, click «Cancel» | The title starting with "WIP: " is still shown |

---

### TC-PR-005 Check closing and reopening a pull request
**Priority:** Medium · **Area:** PR · **Source:** wb2-pull-requests AC7 + atlas pull-requests.md; updates C3932
**Preconditions:** Tester has the repository owner role; an «Open» pull request exists in the test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Type text in «Leave a comment», read the buttons, then empty the box | With text the button reads «Close with Comment» |
| 2 | Click «Close Pull Request» | Label «Closed», timeline line «closed this pull request», button «Reopen Pull Request» |
| 3 | Type text in «Leave a comment», read the buttons, then empty the box | With text the button reads «Reopen with Comment» |
| 4 | Click «Reopen Pull Request» | Label «Open», timeline line «reopened this pull request» |

---

### TC-PR-006 Check the merge box on a closed pull request
**Priority:** Medium · **Area:** PR · **Source:** wb2-pull-requests AC8 + atlas pull-requests.md; decision _history/Decision 182
**Preconditions:** Tester has the repository owner role; an «Open» pull request exists in the test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Close Pull Request» and look above the comment box | A box shows «Pull request closed» and «Please reopen this pull request to perform a merge.» |
| 2 | Look at the buttons in that box | A «Delete Branch» button is shown and there is no «Create merge commit» button |
| 3 | Click «Reopen Pull Request» | The «Pull request closed» box is gone and «Create merge commit» is shown |

---

### TC-PR-007 Check that a draft pull request cannot be merged
**Priority:** Medium · **Area:** PR · **Source:** wb2-pull-requests AC4 + atlas pull-requests.md (related to AC4, see Also seen)
**Preconditions:** Tester has the repository owner role; a pull request titled "WIP: Add feature-a.txt" is open in the test repository.

| # | Step | Expected |
|---|---|---|
| 1 | In the merge box click «Create merge commit» | A confirm form opens |
| 2 | Click «Create merge commit» in the form | A message says «This pull request cannot be merged because it is marked as being a work in progress.» |
| 3 | Read the start of that message | No empty brackets or other stray characters stand before the sentence |
| 4 | Reload the page | The label still reads «Draft» |

---

### TC-PR-008 Check that a non-member cannot change another user's draft
**Priority:** High · **Area:** PR · **Source:** risk from B-1305, B-482 + atlas pull-requests.md
**Preconditions:** Tester has the repository owner role and a public test repository with a «Draft» pull request; a second, non-member user is registered in a second browser.

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open the pull request | «Draft» and «This pull request is marked as a work in progress.» are shown |
| 2 | (second user) Look for buttons that change the pull request | None of «Remove WIP: prefix», «Edit», «Close Pull Request» or «Create merge commit» is shown |

---

### TC-PR-009 Check closing from a page that is out of date
**Priority:** Medium · **Area:** PR · **Source:** risk from B-702, B-2328 + atlas pull-requests.md
**Preconditions:** Tester has the repository owner role; an «Open» pull request exists and is open in two browser tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab click «Close Pull Request» | The label reads «Closed» |
| 2 | In the second tab, not reloaded, click «Close Pull Request» | The page shows «Closed» and no error page |
| 3 | Count the timeline lines for this close | Only one new «closed this pull request» line was added |
| 4 | Double-click «Reopen Pull Request», then reload | Only one new «reopened this pull request» line was added |

---

### TC-PR-010 Check the pull request flow with unusual and renamed branch names
**Priority:** Low · **Area:** PR · **Source:** risk from B-2995, B-1064 (not checked live)
**Preconditions:** Tester has the repository owner role; the test repository has a branch `fix#12` with one commit on top of `main`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison of `main` with `fix#12` and click «New Pull Request» | The form opens and the page names the whole branch `fix#12` |
| 2 | Click «Create Pull Request» | The pull request header names `fix#12` |
| 3 | On the Branches page rename `fix#12` to `fix-13`, then open the pull request again | The header names `fix-13` |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: the title is pre-filled with the branch name "feature-a" | «Title» holds «Add feature-a.txt», the message of the branch's only commit | mismatch | Is the commit message intended for a one-commit branch? |
| 2 | AC2: "…to prevent the Pull Request from being merged accidentally." | «Start the title with WIP: to prevent the pull request from being merged accidentally.» | mismatch | Which capitals are correct? |
| 3 | AC6: a title starting with "[WIP]" keeps «Open» | «Draft», with a button «Remove [WIP] prefix» | mismatch | Is "[WIP]" meant to be a work-in-progress prefix on this server? |

## Answered by the team
- AC8: Decision 182: on a closed pull request the box stays visible with «Pull request closed», «Please reopen this pull request to perform a merge.» and «Delete Branch»; the ticket text is out of date. The app does this.

## Already covered
- AC4: C2030: reuse
- AC7: C3932: update: it expects "Comment and Close" and "Comment and Reopen"; the app and ticket say «Close with Comment» and «Reopen with Comment» (TC-PR-005).

## Risks covered
- Non-member removes the draft mark or closes the pull request: B-1305, B-482: TC-PR-008 (buttons only; a direct request to the server was not tried).
- Close or reopen from an old page or twice adds a second event: B-702, B-2328, B-524: TC-PR-009.
- A saved value is lost after a reload: B-134, B-2923: TC-PR-003 step 3, TC-PR-004 step 2.
- Cancel does not keep the old value: B-1916: TC-PR-004 step 3.
- Branch name with '#' breaks the compare page; renamed branch stays in the header: B-2995, B-1064: TC-PR-010.
- Button text cut off on a narrow screen: B-1292: TC-PR-002 step 4.
- A colleague's edit overwritten in the web editor: B-2110: not relevant: the ticket only uses the editor to create a new branch.
- Default merge style no longer allowed: B-2300: not relevant: the ticket changes no merge settings.
- Activity counts merged pull requests twice: B-378: not relevant: nothing on this ticket merges or shows the Activity page.

## Also seen
- related to AC6: a lower-case "wip:" title is also «Draft».
- related to AC4: the draft merge box still offers «Create merge commit» to the owner; the server refuses the merge (TC-PR-007).
- related to AC4: likely defect (low): the refusal reads «() This pull request cannot be merged because it is marked as being a work in progress.», with empty brackets in front.
- An «Open» pull request has a side bar link «Still in progress? Add WIP: prefix».

## Not checked, and why
- The side bar link «Still in progress? Add WIP: prefix»: not on the ticket.
- «Delete Branch» on a closed pull request and the other merge styles in the merge menu: not on the ticket.
- Posting a comment with «Close with Comment» / «Reopen with Comment»: only the button texts are in the ticket.
- Title «Cancel», double-click on reopen, 375 px width, branch `fix#12` and branch rename: not run; they come from past bugs.

## Test data
- Created and deleted: repository `reconqa-8424ced2` (with branch `feature-a` and pull request #1).
- Left: account `reconqa-749b4b9d@example.test` (second user; accounts are not deleted).
- The comment text typed for the button checks was never posted.
