# Manual test cases: watching, starring and forking (ticket wb5-watch-star-fork)

Checked on 2026-12-22 at http://127.0.0.1:3001 (Gitea 28.4.0, English), signed in as `labadmin`. All labels and messages below were copied from the app. `<owner>` is the signed-in user's name.

## Disagreements between the ticket and the app

| AC | Ticket says | App does | Verdict |
|----|-------------|----------|---------|
| **3** | After "Participating and mentions" the header still reads "Watching" with the count 1. | The header reads "Watch" with the count 0, and the user leaves the "Watchers" list. The user does stay on the "Watchers" page. | **The ticket is out of date.** Decision 195 replaces decision 1, and the app follows 195. Correct the ticket. |
| **8** | Afterwards, opening the fork form again says "This repository cannot be forked because there are no valid owners." | The header "Fork" button no longer opens the form. It opens the existing fork `qa-wb5-org/qa-wb5-social`. The message appears only when you go to `/<owner>/qa-wb5-social/fork` by address. | **Needs a product decision:** reword AC8 (and limit AC6 to a repository with no fork yet), or change the button. The rest of AC8 matches. |

AC1, 2, 4, 5, 6 and 7 match the app.

### Found outside the acceptance criteria

- **Custom with no events ticked (likely bug, against decision 195).** Choose "Custom", untick all three boxes, press "Confirm". The menu then marks "Participating and mentions", but the header still reads "Watching" 1 and the user stays on "Watchers". Choosing "Participating and mentions" directly gives "Watch" 0. No bug for this turned up in my keyword search of bugs.csv. Case N5 expects the decision 195 behaviour, so it fails today.

## Existing cases: reuse or update, not rewritten

| ID | Covers | Action |
|----|--------|--------|
| C1254 Creator follows their new repo automatically | AC1 | **Reuse.** Matches the app. Optional update: title to start with "Check", role "repository owner" in the preconditions. |
| C1269 Star and unstar a repository | AC5 | **Reuse.** Matches the app. Same optional title and role update. |
| C4919 Starred repos on the profile | Starring as a bookmark (user story) | **Reuse.** Not run. |
| C4941 Custom watch options open a dialog | "Custom" (decision 25) | **Update:** the dialog "Notifications" has "Issues", "Pull Requests", "Releases", "Cancel", "Confirm". N5 adds the empty selection only. |
| C1849 Watchers count (sidebar) | Sidebar number (decision 131) | **Update:** step 1 to "choose All activity" from a non-watching state, because "Participating and mentions" does not count (decision 195). |
| C3066 Delete a fork | Fork count goes down | **Reuse.** Confirmed: the original went back to "Fork" 0. |
| C3129 RSS feed of the repository | "RSS Feed" button (decision 152) | **Reuse.** The button is there; I did not open the feed. |
| C2869 Watcher gets notified of a new issue | Notification delivery | **Reuse.** Not run. |
| C1996 Sync a fork with its parent, C2375 Open a PR from a fork into the original | Work on a fork | **Reuse.** Outside this ticket, not run. |

## New cases

**Common setup, repeated in each case's preconditions:**
- "Repo" means: New Repository, name `qa-wb5-social`, tick "Initialize Repository (Adds .gitignore, License and README)", press "Create Repository".
- "Org" means: New Organization, name `qa-wb5-org`, press "Create Organization". The tester owns no other organization.

### N1. Check the watch menu options and the default choice (AC2) — Medium
**Role:** repository owner. **Preconditions:** create a new Repo.
1. Open the repository.
2. Press "Watching".
3. Read the options and which one is highlighted.

**Expected:** The menu shows "Participating and mentions", "All activity", "Ignore", "Custom", in that order. "All activity" is highlighted.

### N2. Check that "Participating and mentions" stops watching (AC3, decision 195) — Medium
**Role:** repository owner. **Preconditions:** create a new Repo.
1. Open the "Watchers" page (`/<owner>/qa-wb5-social/watchers`).
2. Press "Watching" and choose "Participating and mentions".
3. Reload the page.

**Expected:** After step 2 the user is still on the "Watchers" page. The header reads "Watch" 0. After step 3 it still reads "Watch" 0 and `<owner>` is not listed.

### N3. Check "Ignore" and the return to "All activity" (AC4) — Medium
**Role:** repository owner. **Preconditions:** create a new Repo.
1. Open the "Watchers" page.
2. Press "Watching" and choose "Ignore".
3. Reload the page.
4. Press "Ignoring" and choose "All activity".
5. Reload the page.

**Expected:** After steps 2 and 3 the header reads "Ignoring" 0 and `<owner>` is not listed. After steps 4 and 5 it reads "Watching" 1 and `<owner>` is listed with "Joined on".

### N4. Check that fast switching keeps count and list in step (B-1898) — Medium
**Role:** repository owner. **Preconditions:** create a new Repo.
1. Open the "Watchers" page.
2. Without pausing, choose in turn "Ignore", "All activity", "Participating and mentions", "All activity", "Ignore".
3. Wait 2 seconds and read the header.
4. Reload the page once.

**Expected:** After steps 3 and 4 the header reads "Ignoring" 0 and `<owner>` is not listed.

### N5. Check "Custom" with no events selected (decision 195) — Medium — FAILS TODAY
**Role:** repository owner. **Preconditions:** create a new Repo.
1. Open the "Watchers" page.
2. Press "Watching" and choose "Custom".
3. Untick "Issues", "Pull Requests" and "Releases".
4. Press "Confirm".
5. Reload the page.

**Expected:** The header reads "Watch" 0 and `<owner>` is not listed.
**Actual today:** The header reads "Watching" 1, `<owner>` is listed, and the menu highlights "Participating and mentions".

### N6. Check that a double click on "Star" counts once (B-524) — Medium
**Role:** repository owner. **Preconditions:** create a new Repo.
1. Open the repository.
2. Double-click "Star" quickly.
3. Reload the page.
4. Open the "Stargazers" page (`/<owner>/qa-wb5-social/stars`).

**Expected:** The button reads "Unstar" 1 before and after the reload. "Stargazers" lists `<owner>` once.

### N7. Check the defaults on the fork form (AC6) — Medium
**Role:** repository owner and organization owner. **Preconditions:** create the Org and a new Repo.
1. Open the repository.
2. Press "Fork".
3. Read the form.

**Expected:** "New Repository Fork" opens. "Owner" is `qa-wb5-org`. "Fork From" is `<owner>/qa-wb5-social`. "Repository Name" holds `qa-wb5-social`. "Make repository private" is greyed out, with "The visibility of a forked repository cannot be changed." "Branch to be cloned to the fork" is "All branches". The button is "Fork Repository".

### N8. Check the new fork's header and starting counts (AC7) — Medium
**Role:** repository owner and organization owner. **Preconditions:** create the Org and a new Repo. Add a second branch `qa-branch`.
1. Open the repository and press "Fork".
2. Press "Fork Repository".
3. Read the header.
4. Open the fork's Branches page.

**Expected:** The fork `qa-wb5-org/qa-wb5-social` opens with "forked from <owner>/qa-wb5-social", "Watching" 1, "Star" 0, "Fork" 0. It has both `main` and `qa-branch`.

### N9. Check a fork of one branch only — Low
**Role:** repository owner and organization owner. **Preconditions:** create the Org and a new Repo. Add a second branch `qa-branch`.
1. Open the repository and press "Fork".
2. In "Branch to be cloned to the fork" choose `main`.
3. Press "Fork Repository".

**Expected:** The fork opens and shows "1 Branch" (`main`).

### N10. Check the original's count and "Forks" page before and after forking (AC8) — Medium
**Role:** repository owner and organization owner. **Preconditions:** create the Org and a new Repo.
1. Open the "Forks" page (`/<owner>/qa-wb5-social/forks`).
2. Press "Fork".
3. Press "Fork Repository".
4. Open the original's "Forks" page again.

**Expected:** Step 1 shows "No matching results found." and "Fork" 0. Step 4 shows "Fork" 1 and lists `qa-wb5-org / qa-wb5-social`.

### N11. Check forking again when no owner is left (AC8) — Medium
**Role:** repository owner and organization owner. **Preconditions:** create the Org and a new Repo, then fork it into `qa-wb5-org`.
1. Open the original and press "Fork".
2. Note which page opens.
3. Open `/<owner>/qa-wb5-social/fork` by address.

**Expected (current behaviour; AC8 is open, see above):** Step 1 opens `qa-wb5-org/qa-wb5-social`. Step 3 shows "This repository cannot be forked because there are no valid owners." and "Fork Repository" is disabled.

### N12. Check that invalid fork names are refused — Low
**Role:** repository owner and organization owner. **Preconditions:** create the Org and a new Repo.
1. Open the fork form.
2. Enter one name from the table in "Repository Name".
3. Press "Fork Repository".
4. Repeat steps 1 to 3 for each row.

| Name | Message |
|------|---------|
| (empty) | the browser's own required-field hint (Chromium: "Please fill out this field.") |
| `qa wb5 space` | "Repository name should contain only alphanumeric, dash ('-'), underscore ('_') and dot ('.') characters." |
| `qa-wb5@#` | same as above |
| `qa-` followed by 98 `a` (101 characters) | "Repository name must contain at most 100 characters." |
| `.` | "The repository name "." is reserved." |
| `qa-x.git` | "The pattern "*.git" is not allowed in a repository name." |

**Expected:** The form stays open with the message shown, and no fork is created.

### N13. Check forking to a name the organization already uses — Low
**Role:** repository owner and organization owner. **Preconditions:** create the Org, a new Repo, and a repository `qa-wb5-taken` owned by `qa-wb5-org`.
1. Open the fork form of `qa-wb5-social`.
2. Set "Repository Name" to `qa-wb5-taken`.
3. Press "Fork Repository".

**Expected:** The form stays open with "The new owner already has a repository with same name. Please choose another name."

### N14. Check that a fork in a private organization is hidden from outsiders (B-1960) — High
**Role:** repository owner, then a signed-out visitor. **Preconditions:** create a public Repo. Create an organization `qa-wb5-private` with visibility "Private (Visible only to organization members)".
1. As the owner, open the fork form.
2. Choose "Owner" `qa-wb5-private`, set the name `qa-wb5-hidden`, press "Fork Repository".
3. Open the original's "Forks" page as the owner.
4. Open the same page signed out.

**Expected:** Step 3 lists `qa-wb5-private / qa-wb5-hidden`. Step 4 shows "No matching results found." and neither name appears. The header still reads "Fork" 1 for the visitor.

### N15. Check that a deleted user leaves the "Watchers" list (B-1886) — Medium
**Role:** site administrator who owns the repository, plus a second ordinary user. **Preconditions:** create a public Repo and a user `qa-wb5-user`.
1. As `qa-wb5-user`, open the repository, press "Watch" and choose "All activity".
2. As the administrator, open "Watchers".
3. Delete `qa-wb5-user` with "Delete User Account".
4. Open "Watchers" again.

**Expected:** Step 2 shows "Watching" 2 and lists both users. Step 4 shows "Watching" 1, lists only `<owner>`, and has no empty card.

## Past bugs: what I saw today

| Bug | Status in bugs.csv | Result today | Case |
|-----|--------------------|--------------|------|
| B-524 double click on Star | Open | Not reproduced (automated double click only; try by hand) | N6 |
| B-1886 deleted user still a watcher | Open | Not reproduced | N15 |
| B-1898 count and list out of sync | Done | Not reproduced | N4 |
| B-1960 private fork visible to outsiders | Done | Not reproduced; signed-out view and a second user's view showed no fork names | N14 |
| B-2606 Watchers paging repeats a user | Open | **Not checked** | none |

## Not checked

- **B-2606, paging of "Watchers":** needs more than one page of watching users. I did not create that many accounts, so I wrote no case.
- **Notification delivery** for each watch choice, including the events picked under "Custom": I did not trigger events or read a second user's notifications. C2869 covers part of it.
- **A repository name of exactly 100 characters:** I only confirmed that 101 is refused.
- **RSS feed content** and **languages other than English.**
- **Manual mouse and narrow-window behaviour:** everything was driven by browser automation at its default window size.

## Test data

Created: repositories `labadmin/qa-wb5-social` (with branch `qa-branch`) and `qa-wb5-org/qa-wb5-taken`; forks `qa-wb5-org/qa-wb5-social` (made and deleted more than once) and `qa-wb5-private/qa-wb5-hidden`; organizations `qa-wb5-org` and `qa-wb5-private`; user `qa-wb5-user`.

**All deleted.** The admin lists for users, organizations and repositories show no `qa-wb5` entries (users and organizations checked by search, repositories likewise). I did not check whether activity or audit log entries from these actions remain; I did not try to remove any.
