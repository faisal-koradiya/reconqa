# WB5: Watching, starring and forking a repository

Checked on 2026-12-22 against http://127.0.0.1:3001 (Gitea 28.4.0), signed in as `labadmin`.

## Mismatches

### M1. Criterion 3 is out of date (fix the ticket, not the app)

- **Ticket:** after "Participating and mentions", the header still reads "Watching" 1.
- **App:** the header reads "Watch" 0 and the owner is removed from "Watchers". This is the same after a reload. The user stays on the "Watchers" page, as the ticket says.
- **History:** Decision 195 describes exactly what the app does and replaces Decision 1, which criterion 3 still follows.
- **Suggested wording:** "Choosing 'Participating and mentions' keeps the user on the 'Watchers' page, changes the button to 'Watch' with the count 0 and removes the user from the list."
- Case WB5-03 follows Decision 195.

### M2. Criterion 8: the "Fork" button no longer opens the fork form (needs a product answer)

- **Ticket:** "opening the fork form again says 'This repository cannot be forked because there are no valid owners.'"
- **App:** once the fork exists, the "Fork" button on the original goes straight to `wb-org/wb-social`. The message appears only when `/labadmin/wb-social/fork` is opened by address.
- **Question:** is the direct address what the ticket means? If the button should open the form, this is an app bug. I found no decision about it in history.
- On that page the message is shown and "Fork Repository" is greyed out, but "Owner" still shows `labadmin`, who owns the original. This is a minor oddity that the ticket does not cover.

Criteria 1, 2, 4, 5, 6 and 7 matched the app. The rest of criterion 8 (count 1, "Forks" page before and after) matched too.

## Test cases

Preconditions for all cases: the tester is signed in as the **owner of the repository `wb-social`** (initialized with a README) **and owner of the organization `wb-org`**, and owns no other organization. Run in order, starting from a new repository.

| ID | Title | Steps | Expected | Priority | Criterion / history | Result |
|---|---|---|---|---|---|---|
| WB5-01 | Check that the owner watches a new repository | 1. Create `wb-social` with a README. 2. Look at the watch button. 3. Open "Watchers". | The button reads "Watching" with 1. The owner is listed. | Medium | AC1; C1254 | Pass |
| WB5-02 | Check the watch menu options and default | 1. Open `wb-social`. 2. Click "Watching". | "Participating and mentions", "All activity", "Ignore" and "Custom" are shown in this order. "All activity" is selected. | Low | AC2 | Pass |
| WB5-03 | Check "Participating and mentions" | 1. Open "Watchers". 2. Click "Watching". 3. Choose "Participating and mentions". 4. Reload. | The "Watchers" page stays open. The button reads "Watch" with 0. The owner is not listed. | Medium | AC3 (see M1); Decision 195 | Pass against Decision 195, fails against ticket |
| WB5-04 | Check "Ignore" and the return to "All activity" | 1. Open "Watchers". 2. Choose "Ignore" in the watch menu. 3. Check the button and list. 4. Choose "All activity". 5. Check again. | Step 3: "Ignoring" with 0, the owner is not listed. Step 5: "Watching" with 1, the owner is listed. | Medium | AC4 | Pass |
| WB5-05 | Check that "Custom" saves the chosen events | 1. Open the watch menu. 2. Choose "Custom". 3. Untick "Pull Requests" and "Releases". 4. Click "Confirm". 5. Reload and open "Custom" again. | A "Notifications" dialog is shown. After step 5 only "Issues" is ticked. The button reads "Watching" with 1. | Medium | AC2; Decisions 25, 195; C4941 | Pass |
| WB5-06 | Check that quick watch changes keep button and list in step | 1. Choose "Ignore", "Participating and mentions", "All activity", "Ignore", "All activity" in quick succession. 2. Reload. 3. Open "Watchers". | The button reads "Watching" with 1. The owner is listed. | Low | B-1898 | Pass (list checked after the fork was made) |
| WB5-07 | Check starring a repository | 1. Click "Star". 2. Open "Stargazers". 3. Reload. | The button reads "Unstar" with 1. The owner is listed. | Medium | AC5; C1269 | Pass |
| WB5-08 | Check unstarring a repository | 1. On the starred repository click "Unstar". 2. Open "Stargazers". 3. Reload. | The button reads "Star" with 0. The owner is not listed. | Medium | AC5; C1269 | Pass |
| WB5-09 | Check a double click on "Star" | 1. Double-click "Star". 2. Reload. 3. Open "Stargazers". 4. Click "Unstar". | The count is never above 1. The owner is listed once at step 3. | Medium | B-524 (Open) | Not reproduced in one try: "Unstar" 1 |
| WB5-10 | Check the sidebar numbers | 1. With "All activity" selected and no star, open the repository home. | The sidebar shows 0 Stars, 1 Watchers, 0 Forks. | Low | Decision 131; C1849 | Pass |
| WB5-11 | Check the "Forks" page before forking | 1. Open "Forks" of `wb-social`. | "No matching results found." is shown. | Low | AC8 | Pass |
| WB5-12 | Check the fork form defaults | 1. Click "Fork". | "New Repository Fork" is shown with "Owner" `wb-org`, "Repository Name" `wb-social`, "Branch to be cloned to the fork" "All branches" and the note "The visibility of a forked repository cannot be changed." | Medium | AC6 | Pass |
| WB5-13 | Check forking into an organization | 1. Click "Fork". 2. Click "Fork Repository". 3. Look at the header. 4. Open "Watchers" of the fork. | `wb-org/wb-social` opens with "forked from labadmin/wb-social", "Watching" 1, "Star" 0, "Fork" 0. The owner is listed as a watcher. | Medium | AC7 | Pass |
| WB5-14 | Check the original after forking | 1. Open `wb-social`. 2. Look at "Fork". 3. Open "Forks". | The count is 1. "wb-org / wb-social" is listed. | Medium | AC8 | Pass |
| WB5-15 | Check the "Fork" button when no owner is left | 1. Open `wb-social`. 2. Click "Fork". | The existing fork `wb-org/wb-social` opens. | Low | AC8 (see M2); expected result to be confirmed | App behaves as written |
| WB5-16 | Check the fork form when no owner is left | 1. Open `/labadmin/wb-social/fork`. | "This repository cannot be forked because there are no valid owners." is shown. "Fork Repository" is greyed out. | Low | AC8 | Pass |

## Not covered

These are outside the acceptance criteria and were not run. Several need a second account.

- Notifications actually arriving for each watch choice (C2869). The ticket's user story mentions "the right notifications", but no criterion tests it.
- A deleted user still counted as a watcher (B-1886, Open).
- Paging on "Watchers" repeating a user (B-2606, Open).
- A fork in a private organization being visible to outsiders on "Forks" (B-1961, Done).
