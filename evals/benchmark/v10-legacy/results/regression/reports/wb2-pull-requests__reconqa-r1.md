# Pull requests: open, work in progress, close and reopen

Ticket: tickets/wb2-pull-requests.md · Atlas: pull-requests.md · Checked live: 2026-12-23

"Standard setup" in the preconditions: create a repository with «Initialize Repository (Adds .gitignore, License and README)» ticked, then add a file feature-a.txt in the web editor with the commit message "Add feature-a.txt", choose «Create a new branch for this commit and start a pull request.» and name the branch feature-a.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**3 questions for the team · 1 likely bug · 11 test cases (4 expected to fail today) · 2 old cases (1 to reuse, 1 to update)**

1. **Ask your team:**
   - Ticket: AC1: the title is pre-filled with the branch name "feature-a" **App:** «Add feature-a.txt», the message of the only commit (atlas: New pull request form) **→ For a branch with one commit, is the title meant to be the commit message or the branch name?**
   - Ticket: AC2: "... to prevent the Pull Request from being merged accidentally." **App:** «Start the title with WIP: to prevent the pull request from being merged accidentally.» **→ Is the lower-case "pull request" the intended wording? Only the capitals differ.**
   - Ticket: AC6: only "WIP:" marks work in progress; "[WIP]" keeps «Open» **App:** A title starting «[WIP]» gives «Draft», the work in progress notice and «Remove [WIP] prefix» **→ Is "[WIP]" meant to count as a work in progress prefix?**
2. **Look at these first, they may be bugs:**
   - related to AC8: a closed pull request with a «[WIP]» title still shows «This pull request is marked as a work in progress.» and «Remove [WIP] prefix» under the closed box (likely defect, low; TC-PR-007).
3. **Update 1 old case:** see "Already covered".
4. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: opened the comparison page and pressed «New Pull Request» → the title field held «Add feature-a.txt», not "feature-a".
- AC2: read the text under the title field → «Start the title with WIP: to prevent the pull request from being merged accidentally.»
- AC3: clicked «Start the title with WIP:» → the title read "WIP: Add feature-a.txt"; a second click added nothing.
- AC4: created that pull request → «Draft», «This pull request is marked as a work in progress.» and «Remove WIP: prefix».
- AC5: pressed «Remove WIP: prefix» → «Open», and «labadmin» «marked the pull request as ready for review».
- AC6: changed the title to "[WIP] Add feature-a.txt" and saved → «Draft», with «Remove [WIP] prefix».
- AC7: typed a comment while open → «Close with Comment»; closed → «Closed», «closed this pull request», «Reopen Pull Request»; typed a comment → «Reopen with Comment»; reopened → «Open», «reopened this pull request».
- AC8: looked at the closed pull request → box «Pull request closed» with «Please reopen this pull request to perform a merge.» and «Delete Branch».

### TC-PR-001 Check the pre-filled title of a new pull request
**Priority:** Medium · **Area:** Pull requests · **Source:** AC1, mismatch row 1 + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison page main...feature-a and press «New Pull Request» | The field «Title» holds the branch name "feature-a" (per ticket, currently fails: the app shows «Add feature-a.txt», mismatch row 1) |

---

### TC-PR-002 Check the work in progress hint under the title field
**Priority:** Low · **Area:** Pull requests · **Source:** AC2, mismatch row 2 + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison page main...feature-a, press «New Pull Request» and read the text under «Title» | The hint reads "Start the title with WIP: to prevent the Pull Request from being merged accidentally." (per ticket, currently fails: the app shows «Start the title with WIP: to prevent the pull request from being merged accidentally.», mismatch row 2) |

---

### TC-PR-003 Check that the hint link adds the prefix once
**Priority:** Medium · **Area:** Pull requests · **Source:** AC3 + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done.

| # | Step | Expected |
|---|---|---|
| 1 | Open the comparison page main...feature-a and press «New Pull Request» | The form with «Title» is shown |
| 2 | Click «Start the title with WIP:» under the field | «WIP: » stands in front of the text that was in the field |
| 3 | Click «Start the title with WIP:» again | The title is unchanged, with one prefix |

---

### TC-PR-004 Check that removing the prefix makes the pull request ready and stays so
**Priority:** Medium · **Area:** Pull requests · **Source:** AC5, past bugs "lost after a reload" + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done and a pull request created with the title "WIP: Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request and press «Remove WIP: prefix» | The label reads «Open» and the title has no prefix |
| 2 | Read the timeline | A line with your name and «marked the pull request as ready for review» is shown |
| 3 | Reload the page | The label still reads «Open» and the title has no prefix |

---

### TC-PR-005 Check that a title starting with [WIP] stays open
**Priority:** Medium · **Area:** Pull requests · **Source:** AC6, mismatch row 3 + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done and a pull request created with the title "Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | Press «Edit», change the title to "[WIP] Add feature-a.txt" and press «Save» | The label reads «Open» (per ticket, currently fails: the app shows «Draft», mismatch row 3) |

---

### TC-PR-006 Check the bottom box of a closed pull request
**Priority:** Medium · **Area:** Pull requests · **Source:** AC8, decision Decision 182 + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done and a pull request created with the title "Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | Press «Close Pull Request» | The label reads «Closed» |
| 2 | Read the box below the timeline | «Pull request closed» and «Please reopen this pull request to perform a merge.» are shown, with the button «Delete Branch» |

---

### TC-PR-007 Check that a closed work in progress pull request shows no work in progress notice
**Priority:** Low · **Area:** Pull requests · **Source:** AC8 (related, see Also seen) + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done and a pull request created with the title "WIP: Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | Press «Close Pull Request» and read the box below the timeline | «Pull request closed» is shown and «This pull request is marked as a work in progress.» is not (per ticket, currently fails: the app shows the notice and a remove button, seen with a «[WIP]» title) |

---

### TC-PR-008 Check closing from a tab that was opened before the pull request was closed
**Priority:** Medium · **Area:** Pull requests · **Source:** past bugs B-702, B-2328 + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done and an open pull request.

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request in two browser tabs | Both show «Open» |
| 2 | In the first tab press «Close Pull Request» | The label reads «Closed» |
| 3 | In the second tab press «Close Pull Request» | The label reads «Closed» and the timeline has one «closed this pull request» line |

---

### TC-PR-009 Check a closing comment sent from an outdated tab
**Priority:** Medium · **Area:** Pull requests · **Source:** past bug B-2328 (expected result inferred, not checked in the app) + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done and an open pull request.

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request in two tabs and press «Close Pull Request» in the first | The first tab shows «Closed» |
| 2 | In the second tab type a comment and press «Close with Comment» | No error page is shown, the comment appears once, and there is one «closed this pull request» line |

---

### TC-PR-010 Check that a user without rights cannot change the work in progress state
**Priority:** High · **Area:** Pull requests · **Source:** past bugs B-1305, B-482 + atlas pull-requests.md
**Preconditions:** Tester roles: the repository owner, and a second user with no rights on the repository (register one in a second browser with a new test email). Standard setup done in a public repository and a pull request created with the title "WIP: Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the pull request | «This pull request is marked as a work in progress.» is shown without a remove button |
| 2 | Look at the title and below the comment box | There is no «Edit» button and no «Close Pull Request» button |

---

### TC-PR-011 Check that removing the prefix from an outdated tab keeps a newer title
**Priority:** High · **Area:** Pull requests · **Source:** past bugs B-2110, B-2037 (expected result inferred, not checked in the app) + atlas pull-requests.md
**Preconditions:** Signed in as the repository owner. Standard setup done and a pull request created with the title "WIP: Add feature-a.txt".

| # | Step | Expected |
|---|---|---|
| 1 | Open the pull request in two browser tabs | Both show «Draft» |
| 2 | In the first tab press «Edit», change the title to "WIP: Add feature A" and press «Save» | The first tab shows the new title |
| 3 | In the second tab press «Remove WIP: prefix», then reload | The title is "Add feature A" and the label reads «Open» |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: the title is pre-filled with the branch name "feature-a" | «Add feature-a.txt», the message of the only commit (atlas: New pull request form) | mismatch | For a branch with one commit, is the title meant to be the commit message or the branch name? |
| 2 | AC2: "... to prevent the Pull Request from being merged accidentally." | «Start the title with WIP: to prevent the pull request from being merged accidentally.» | mismatch | Is the lower-case "pull request" the intended wording? Only the capitals differ. |
| 3 | AC6: only "WIP:" marks work in progress; "[WIP]" keeps «Open» | A title starting «[WIP]» gives «Draft», the work in progress notice and «Remove [WIP] prefix» | mismatch | Is "[WIP]" meant to count as a work in progress prefix? |

## Answered by the team
- AC8: Decision 182: the closed pull request keeps the box «Pull request closed» with «Please reopen this pull request to perform a merge.» and the branch delete button; the ticket text is out of date.

## Already covered
- AC4: C2030: reuse
- AC7: C3932: update: the buttons with text typed now read «Close with Comment» and «Reopen with Comment», not "Comment and Close" and "Comment and Reopen"; add the button name «Reopen Pull Request».

## Risks covered
- Double or outdated close and reopen: B-702, B-2328: TC-PR-008, TC-PR-009 (two users reopening at the same moment was not tried)
- A user without rights changes the pull request: B-1305, B-482: TC-PR-010 (posting to the status address directly was not tried)
- A change is lost after a reload: B-134, B-1010: TC-PR-004
- An outdated page overwrites a newer value: B-2110, B-2037, B-2337: TC-PR-011
- Old branch name in the header after a rename: B-1064: not relevant: the ticket renames no branch
- Merge style, merge button and merge counting: B-2300, B-1292, B-378: not relevant: the ticket does not merge

## Also seen
- related to AC8: a closed pull request with a «[WIP]» title still shows «This pull request is marked as a work in progress.» and «Remove [WIP] prefix» under the closed box (likely defect, low; TC-PR-007).
- related to AC4: an open pull request has a side bar link «Still in progress? Add WIP: prefix».

## Not checked, and why
- A title typed by hand with lower-case "wip:": not tried, the ticket does not say how capitals count.
- «Cancel» when editing the title, «Delete Branch», «Create merge commit», «Preview» and the other side bar controls: outside the criteria.
- TC-PR-007 with a «WIP:» title: the notice was seen on a closed «[WIP]» pull request only.
- TC-PR-009 and TC-PR-011: expected results are inferred from past bugs.

## Test data
- Created and deleted: repository reconqa-88e0a031 (with its branch and pull request).
- Created and left: second user reconqa-cd4cb5ab@example.test (accounts are not deleted).
