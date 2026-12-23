# Pull requests: open, work in progress, close and reopen

Ticket: tickets/wb2-pull-requests.md · Atlas: pull-requests.md · Checked live: 2026-12-22

Notes: the branch and file names "feature-a" and "feature-a.txt" are the ticket's own; each case uses them inside its own new repository.

## Checked in the app
- AC1: committed feature-a.txt to a new branch `feature-a`, pressed «New Pull Request» on `main...feature-a` → title field pre-filled with «Add feature-a.txt».
- AC2: read the form → hint «Start the title with WIP:» «to prevent the pull request from being merged accidentally.».
- AC3: clicked the hint link twice → title became "WIP: Add feature-a.txt", with one prefix.
- AC4: pressed «Create Pull Request» → «Draft», «This pull request is marked as a work in progress.», button «Remove WIP: prefix».
- AC5: pressed «Remove WIP: prefix» → «Open», timeline «marked the pull request as ready for review» by labadmin.
- AC6: renamed an open pull request to "[WIP] Add feature-a.txt" and saved → «Draft», work-in-progress box, button «Remove [WIP] prefix».
- AC7: typed a comment (open) → «Close with Comment»; emptied it, pressed «Close Pull Request» → «Closed», «closed this pull request», «Reopen Pull Request»; typed a comment → «Reopen with Comment»; emptied it, reopened → «Open», «reopened this pull request».
- AC8: looked at the closed pull request → box «Pull request closed», «Please reopen this pull request to perform a merge.», button «Delete Branch».

## Cases

### TC-PR-001 Check the title pre-fill on the new pull request form
**Priority:** Medium · **Area:** Pull requests · **Source:** wb2 AC1 + atlas pull-requests.md, mismatch row 1
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README; in the web editor commit feature-a.txt (message left empty) with «Create a new branch for this commit and start a pull request.», branch name feature-a.

| # | Step | Expected |
|---|---|---|
| 1 | On the comparison page main...feature-a press «New Pull Request» | The title field reads "feature-a" (per ticket, currently fails: the app shows «Add feature-a.txt», mismatch row 1) |

---

### TC-PR-002 Check the wording of the work-in-progress hint
**Priority:** Low · **Area:** Pull requests · **Source:** wb2 AC2 + atlas pull-requests.md, mismatch row 2
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README and a branch feature-a with one commit (web editor, «Create a new branch for this commit and start a pull request.»).

| # | Step | Expected |
|---|---|---|
| 1 | On the comparison page main...feature-a press «New Pull Request» | A hint is shown under the title field |
| 2 | Read the hint letter by letter | It reads "Start the title with WIP: to prevent the Pull Request from being merged accidentally." (per ticket, currently fails: the app shows «to prevent the pull request from being merged accidentally.» after the link, mismatch row 2) |

---

### TC-PR-003 Check that the hint link adds the WIP prefix once
**Priority:** Medium · **Area:** Pull requests · **Source:** wb2 AC3 + atlas pull-requests.md
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README and a branch feature-a with one commit "Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | On the comparison page main...feature-a press «New Pull Request» | The title field is filled |
| 2 | Click the «Start the title with WIP:» link under the field | The title reads "WIP: " followed by the text that was there before |
| 3 | Click the same link again | The title is unchanged, with one "WIP:" prefix |

---

### TC-PR-004 Check that removing the WIP prefix marks the pull request ready
**Priority:** Medium · **Area:** Pull requests · **Source:** wb2 AC5 + atlas pull-requests.md
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README, a branch feature-a with one commit, and a pull request into main with the title "WIP: Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request and press «Remove WIP: prefix» | The state label reads «Open» |
| 2 | Read the title and the timeline | The title no longer starts with "WIP:"; the timeline shows your user name and «marked the pull request as ready for review» |

---

### TC-PR-005 Check that a [WIP] title does not mark a pull request as a draft
**Priority:** Medium · **Area:** Pull requests · **Source:** wb2 AC6 + atlas pull-requests.md, mismatch row 3
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README, a branch feature-a with one commit, and an open pull request into main.

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request, press «Edit», put "[WIP] " before the title and press «Save» | The state label stays «Open» (per ticket, currently fails: the app shows «Draft», mismatch row 3) |
| 2 | Scroll to the box at the bottom of the conversation | No work-in-progress message is shown (per ticket, currently fails: the app shows «This pull request is marked as a work in progress.» and «Remove [WIP] prefix», mismatch row 3) |

---

### TC-PR-006 Check the merge box on a closed pull request
**Priority:** Medium · **Area:** Pull requests · **Source:** wb2 AC8, Decision 182 + atlas pull-requests.md
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README, a branch feature-a with one commit, and an open pull request into main.

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request and press «Close Pull Request» | The bottom box stays visible with «Pull request closed» and «Please reopen this pull request to perform a merge.» |
| 2 | Look at the buttons in that box | The button «Delete Branch» is shown |

---

### TC-PR-007 Check close and reopen from a tab that is out of date
**Priority:** Medium · **Area:** Pull requests · **Source:** risk from past bugs B-2328, B-702 + atlas pull-requests.md
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README, a branch feature-a with one commit, and an open pull request into main. Open the pull request in two tabs (A and B).

| # | Step | Expected |
|---|---|---|
| 1 | In tab A press «Close Pull Request» | Tab A shows «Closed» |
| 2 | In tab B press «Close Pull Request» | Tab B shows «Closed»; the timeline has one «closed this pull request» line |
| 3 | Reload tab B, then in tab A press «Reopen Pull Request» | Tab A shows «Open» |
| 4 | In tab B press «Reopen Pull Request» | The timeline has one «reopened this pull request» line and the label reads «Open» |

---

### TC-PR-008 Check that a read-only user cannot close a pull request or remove its WIP mark
**Priority:** High · **Area:** Pull requests · **Source:** risk from past bugs B-482, B-1305 + atlas pull-requests.md
**Preconditions:** Tester has two roles: repository owner, and a second user without write access (register one in a second browser). The owner creates a public repository with a branch feature-a and a pull request titled "WIP: Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open the pull request | The label «Draft» and «This pull request is marked as a work in progress.» are shown |
| 2 | Look for controls to change the pull request | There is no «Edit», «Remove WIP: prefix» or «Close Pull Request» button |

---

### TC-PR-009 Check that the title and state are kept after a reload
**Priority:** High · **Area:** Pull requests · **Source:** risk from past bugs about values lost after reload + atlas pull-requests.md
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README, a branch feature-a with one commit, and an open pull request into main.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Edit», put "WIP: " before the title, press «Save», then reload the page | The new title and the label «Draft» are shown |
| 2 | Press «Close Pull Request», then reload the page | The label reads «Closed» |

---

### TC-PR-010 Check the new pull request page for a branch with # in its name
**Priority:** Medium · **Area:** Pull requests · **Source:** risk from past bug B-2995 + atlas pull-requests.md (inferred, not tried live)
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README and a branch fix#12 with one commit.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison of main with fix#12 and press «New Pull Request» | The form is shown for the branch with the full name "fix#12" |
| 2 | Press «Create Pull Request» | The pull request page names "fix#12" as the source branch |

---

### TC-PR-011 Check the branch name on an open pull request after a branch rename
**Priority:** Low · **Area:** Pull requests · **Source:** risk from past bug B-1064 + atlas pull-requests.md (inferred, not tried live)
**Preconditions:** Tester is signed in as the repository owner. Create a repository with a README, a branch feature-a with one commit, and an open pull request into main.

| # | Step | Expected |
|---|---|---|
| 1 | On the Branches page rename feature-a to feature-b | The branch is listed as feature-b |
| 2 | Open the pull request | The line under the title names feature-b as the source branch without a second reload |

## Mismatches / questions

| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: title pre-filled with the branch name "feature-a" | «Add feature-a.txt» (the only commit's subject) | mismatch | Is the commit subject intended for one-commit branches? |
| 2 | AC2: "…to prevent the Pull Request from being merged accidentally." | «to prevent the pull request from being merged accidentally.» (lower case "pull request") | mismatch | Which capitals are wanted? |
| 3 | AC6: only "WIP:" marks work in progress; "[WIP]" keeps «Open» | «Draft», work-in-progress box, «Remove [WIP] prefix» | mismatch | Is "[WIP]" meant to be a second prefix, or is the setting wrong? |

## Answered by the team
AC8: Decision 182: on a closed pull request the bottom box stays visible with «Pull request closed», «Please reopen this pull request to perform a merge.» and the delete-branch button; the app does this, so the ticket text is out of date.

## Already covered
- AC4: C2030: reuse
- AC7: C3932: update: the buttons with text typed read «Close with Comment» and «Reopen with Comment», not "Comment and Close" / "Comment and Reopen"; add that the closed page's button reads «Reopen Pull Request».

## Risks covered
- Close or reopen from two places (double event, comment on a closed pull request): B-702, B-2328: TC-PR-007 (tabs one after the other; no duplicate seen)
- Someone without rights closes or un-drafts: B-482, B-1305: TC-PR-008 (controls hidden; direct address posting not tried)
- Branch name with # breaks the compare page: B-2995: TC-PR-010
- Old branch name in the pull request header after rename: B-1064: TC-PR-011
- Saved value lost after reload (many label, release and comment bugs, one kind): B-1010, B-299, B-1963: TC-PR-009
- List counter off after reopen: B-702: not seen (the «Pull Requests» tab showed 1 after close and reopen); TC-PR-007 covers the events
- Activity counts merged pull requests twice: B-378: not relevant: nothing on this ticket merges

## Also seen
- related to AC7: a tab that still showed «Closed» after a reopen elsewhere answered «Reopen Pull Request» with «You cannot perform a reopen operation because there is a pending pull request (#1) with identical properties.» The message names the pull request itself, which may confuse users.
- related to AC4: the repository owner still sees «Create merge commit» in the work-in-progress box (not clicked).
- A second click on the hint link adds no second prefix.

## Not checked, and why
- Posting a close or remove-prefix request directly by address as a read-only user (B-482): only the UI was tried.
- Two presses within the same second (B-702): the tabs were used one after the other.
- Branch with # and branch rename (TC-PR-010, TC-PR-011): outside the ticket's flow.
- «Cancel» on the title editor, lower-case "wip:", a branch with several commits, typing a title that starts "[WIP]" on the new form (checked by renaming only): not tried.
- «Create merge commit», «Delete Branch», «Comment», «Close with Comment», «Reopen with Comment» not pressed; side bar controls and the Commits and Files Changed tabs not part of the ticket.

## Test data
- Created and deleted: repository reconqa-a83416ca (with branch feature-a and pull request #1).
- Left: second user reconqa-d209995e@example.test (accounts are not deleted).
