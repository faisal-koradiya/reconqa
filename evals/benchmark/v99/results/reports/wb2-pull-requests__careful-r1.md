# Test cases: Pull requests (open, work in progress, close and reopen)

Ticket: `tickets/wb2-pull-requests.md`. Checked against http://127.0.0.1:3001 (page footer: Gitea lab, Version 28.4.0).
Expected results use the text seen in the app. `labadmin` is the account used for checking; use your own user name where it appears.

## Ticket and app disagree

| AC | Ticket says | App does | What to do |
|----|-------------|----------|------------|
| 1 | The title is pre-filled with the branch name "feature-a". | The title is pre-filled with the commit message "Add feature-a.txt" (the branch has one commit). | Product to confirm. TC-01 follows the app. |
| 2 | "…to prevent the **Pull Request** from being merged accidentally." | "Start the title with WIP: to prevent the **pull request** from being merged accidentally." (lower case) | Correct the ticket. |
| 6 | Only "WIP:" marks work in progress; "[WIP]" stays "Open". | "[WIP] qa-pr" and "[wip] qa-pr" show "Draft". The merge box button names the prefix ("Remove [WIP] prefix" seen). "wip: qa-pr" and "WIP:qa-pr" also show "Draft". | Likely a ticket error or a defect. Product to decide. TC-06 follows the app. |
| 8 | The merge box is hidden on a closed pull request; no merge message. | The box stays, with "Pull request closed", "Please reopen this pull request to perform a merge." and a "Delete Branch" button. | **Ticket is outdated.** Decision 182 keeps the box. TC-09 follows the decision. |

AC 3, 4, 5 and 7 matched what I saw.

## Existing team cases (not rewritten)

| ID | Covers | Action |
|----|--------|--------|
| C2030 "PR opened as WIP is shown as a draft" | AC 4 | **Reuse the steps and expected result** (they match the app). Update: title to "Check that a pull request opened as WIP is shown as a draft"; priority High to Medium (no data loss or access issue); add role "repository owner" to preconditions. |
| C3932 "Shut and re-open a merge request" | AC 7 | **Update, the button texts are wrong.** Replace "Comment and Close" with "Close with Comment" and "Comment and Reopen" with "Reopen with Comment". Rename to "Check closing and reopening a pull request"; add role "repository owner". In the preconditions, create the open pull request with Setup A and Setup B. The other expected texts match. |

## Setups

**Setup A (branch).** Create a repository with the name given in the case, initialized with a README on `main`. On `main`, add a new file `feature-a.txt` with the text `feature a` in the web editor. Choose "Create a new branch for this commit and start a pull request.", name the branch `feature-a`, and press "Propose file change". The comparison page `main...feature-a` opens (Decision 265).

**Setup B (pull request).** After Setup A, press "New Pull Request", replace the title with the title given in the case, and press "Create Pull Request".

## New cases

### TC-01 Check the pre-filled title of a new pull request (AC 1)
Priority: Medium
Preconditions: Role: repository owner. Setup A, repository `qa-tc01`.
1. On the comparison page `main...feature-a`, press "New Pull Request".

Expected: The pull request form is shown. The title field contains "Add feature-a.txt".

### TC-02 Check the WIP hint and that clicking it adds the prefix once (AC 2, 3)
Priority: Low
Preconditions: Role: repository owner. Setup A, repository `qa-tc02`. Press "New Pull Request".
1. Read the text under the title field.
2. Click "Start the title with WIP:".
3. Click "Start the title with WIP:" again.
4. Clear the title, then click "Start the title with WIP:".

Expected:
- Step 1: "Start the title with WIP: to prevent the pull request from being merged accidentally." is shown.
- Step 2: The title is "WIP: Add feature-a.txt".
- Step 3: The title is still "WIP: Add feature-a.txt".
- Step 4: The title is "WIP: ".

### TC-03 Check that the hint cannot push a title past 255 characters unnoticed (AC 3)
Priority: Medium
Preconditions: Role: repository owner. Setup A, repository `qa-tc03`. Press "New Pull Request".
1. Paste 255 letters "a" into the title.
2. Click "Start the title with WIP:".
3. Press "Create Pull Request".

Expected: After step 2 the title has 260 characters. After step 3 "Title must contain at most 255 characters." is shown and no pull request is created.

### TC-04 Check that an empty or blank title is refused on a new pull request
Priority: Medium
Preconditions: Role: repository owner. Setup A, repository `qa-tc04`. Press "New Pull Request".
1. Clear the title and press "Create Pull Request".
2. Enter four spaces and press "Create Pull Request".

Expected: Step 1: the browser's required-field message is shown ("Please fill out this field." in the browser used). Step 2: "Title cannot be empty." is shown. No pull request is created.

### TC-05 Check that "Remove WIP: prefix" makes the pull request ready (AC 5)
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc05`, title `WIP: qa-pr`.
1. Press "Remove WIP: prefix" in the merge box.

Expected: The title is "qa-pr" and the label is "Open". The timeline shows "labadmin marked the pull request as ready for review". The work in progress message is no longer shown.

### TC-06 Check which title prefixes mark a pull request as work in progress (AC 6)
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc06`, title `qa-pr`. To change the title, press "Edit" next to it, type, and press "Save".
1. Change the title to `[WIP] qa-pr`.
2. Change the title to `wip: qa-pr`.
3. Change the title to `WIP:qa-pr`.
4. Change the title to `WIP qa-pr`.
5. Change the title to `Draft: qa-pr`.

Expected: Steps 1 to 3: the label is "Draft". Steps 4 and 5: the label is "Open". (Steps 1 to 3 differ from AC 6 as written.)

### TC-07 Check that adding "WIP:" to an open pull request turns it into a draft (AC 4)
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc07`, title `qa-pr`.
1. Press "Edit" next to the title.
2. Enter `WIP: qa-pr` and press "Save".

Expected: The label is "Draft". The timeline shows "labadmin marked the pull request as work in progress". The merge box shows "This pull request is marked as a work in progress." and "Remove WIP: prefix".

### TC-08 Check that an empty or blank title is not saved when editing
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc08`, title `qa-pr`.
1. Press "Edit", clear the title and press "Save".
2. Press "Edit", enter three spaces and press "Save".

Expected: After each step the title is still "qa-pr", the editor closes and no message is shown.

### TC-09 Check the merge box of a closed pull request (AC 8, Decision 182)
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc09`, title `qa-pr`.
1. Press "Close Pull Request".

Expected: The label is "Closed". "Pull request closed", "Please reopen this pull request to perform a merge." and a "Delete Branch" button are shown.

### TC-10 Check a closed work in progress pull request
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc10`, title `WIP: qa-pr`.
1. Press "Close Pull Request".

Expected: The label is "Closed" (not "Draft"). The merge box shows "Pull request closed", "Please reopen this pull request to perform a merge.", "This pull request is marked as a work in progress." and "Remove WIP: prefix".

### TC-11 Check that a user without write access cannot close, edit or un-draft a pull request (B-482, B-1305)
Priority: High
Preconditions: Role: signed-in user who is not the author and has no access to the repository beyond reading (public). As an administrator create user `qa-reader`. As the owner run Setup A and B, repository `qa-tc11`, title `WIP: qa-pr`.
1. Sign in as `qa-reader` and open the pull request.

Expected: The label is "Draft". "You are not authorized to merge this pull request." is shown. There is no "Edit", "Remove WIP: prefix" or "Close Pull Request". The "Comment" button is shown.

### TC-12 Check that direct requests from a reader do not change the pull request (B-482, B-1305)
Priority: High
Preconditions: Role: signed-in reader, as in TC-11. Create `qa-reader`; as the owner run Setup A and B, repository `qa-tc12`, title `WIP: qa-pr`. Sign in as `qa-reader`.
1. From the reader's browser session, POST `status=close` to `/<owner>/qa-tc12/issues/1/comments`.
2. POST `title=qa-pr` to `/<owner>/qa-tc12/issues/1/title`.
3. Reload the pull request.

Expected: Step 1 returns 200 with a redirect to the pull request. Step 2 returns "403 Forbidden". After step 3 the title is "WIP: qa-pr" and the label is "Draft".

### TC-13 Check reopening from an out-of-date tab (B-702)
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc13`, title `qa-pr`. Press "Close Pull Request", then open the pull request in two tabs.
1. In tab 1 press "Reopen Pull Request".
2. In tab 2 press "Reopen Pull Request".
3. Reload tab 1.

Expected: Tab 2 shows "You cannot perform a reopen operation because there is a pending pull request (#1) with identical properties." The timeline has one "reopened this pull request" entry.

### TC-14 Check "Close with Comment" from an out-of-date tab (B-2328)
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc14`, title `qa-pr`. Open the pull request in two tabs.
1. In tab 1 press "Close Pull Request".
2. In tab 2 type `qa stale comment` and press "Close with Comment".
3. Reload tab 1.

Expected: The label is "Closed". The comment is shown. The timeline has one "closed this pull request" entry. No error page is shown.

### TC-15 Check a pull request after its head branch is deleted (B-2873)
Priority: Medium
Preconditions: Role: repository owner. Setup A and B, repository `qa-tc15`, title `qa-pr`.
1. Open the Branches page of the repository.
2. Delete `feature-a` and answer "Yes".
3. Open the pull request.

Expected: Step 2 shows 'Branch "feature-a" has been deleted.' Step 3: the label is "Closed", the timeline shows "labadmin deleted branch feature-a", "This pull request cannot be reopened because the branch was deleted." is shown, there is no "Reopen Pull Request" button, and `feature-a` in the header is not a link.

## Observations to raise

- A "Draft" pull request still shows a "Create merge commit" button, and it is not disabled in the page. I did not press it, so I don't know whether the merge is refused. This matters because the hint promises protection against accidental merging.
- A closed work in progress pull request still offers "Remove WIP: prefix". I did not press it there.

## Not checked

| What | Reason |
|------|--------|
| Whether a "Draft" pull request can really be merged | Not part of the acceptance criteria; I did not press the merge button. |
| Two people reopening or closing within the same second (B-702, B-2328) | I only tried one tab after the other. |
| Pre-filled title when the branch has two or more commits | The ticket's branch has exactly one commit. |
| Collaborator with write access, pull request author who is not the owner, signed-out visitor | Only the owner/administrator and a signed-in reader were tried. |
| A reader trying to reopen a closed pull request, including by direct request | Only close and title change were tried, on an open pull request. |
| Other languages and narrow windows | Outside this ticket. |

## Test data and cleanup

Created: repository `qa-wb-pulls` (branch `feature-a`, pull requests #1 and #2, comments) and user `qa-reader`.
Both were deleted, and both addresses returned 404 afterwards. Nothing I know of is left to remove. I did not change or delete anything I had not created.
The cases were checked in that one repository; the `qa-tcNN` names are for whoever runs them.
