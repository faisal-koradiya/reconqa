# WB2: Pull requests (open, work in progress, close and reopen)

Run on 2026-12-22 against http://127.0.0.1:3001 (Gitea 28.4.0), signed in as `labadmin`.

## Mismatches

| # | Criterion | Ticket says | App does | Assessment |
|---|---|---|---|---|
| M1 | AC1 | Title is pre-filled with the branch name `feature-a` | Title is pre-filled with the commit message `Add feature-a.txt` | The branch has exactly one commit, as the ticket requires. No decision on this found in `history/`. Product owner to confirm which is intended. |
| M2 | AC6 | Only `WIP:` marks work in progress; `[WIP]` stays "Open" | `[WIP] Add feature-a.txt` (#2) is "Draft", with button "Remove [WIP] prefix". `wip: lower case` (#3) is also "Draft" | The form declares both `WIP:` and `[WIP]` as prefixes, so this looks like configuration. No decision found. Either the configuration or the ticket needs changing. The ticket does not say whether lower-case `wip:` should count. |
| M3 | AC8 | On a closed PR the merge box is hidden, with no merge message | Box stays, with "Pull request closed", "Please reopen this pull request to perform a merge." and "Delete Branch" | **The ticket is out of date, not an app bug.** This is exactly what Decision 182 requires. Update AC8. |
| M4 | AC2 (wording) | "...prevent the Pull Request from being merged..." | "...prevent the pull request from being merged..." | Capitalisation only. Fix the ticket text. |

## Setup

Repository `wb-pulls`, initialised with a README on `main`. Branch `feature-a` with one commit "Add feature-a.txt", made in the web editor with "Create a new branch for this commit and start a pull request."

## Test cases

Result: Pass / Fail / Not run. Expected results follow the ticket, except TC10, which follows Decision 182.

| ID | AC | Steps | Expected | Result |
|---|---|---|---|---|
| TC01 | 1 | Open `compare/main...feature-a`, press "New Pull Request" | Form opens, title is `feature-a` | **Fail** (M1) |
| TC02 | 2 | Look under the title field | Hint "Start the title with WIP: to prevent the Pull Request from being merged accidentally." | Pass except capitalisation (M4) |
| TC03 | 3 | With title `Custom title`, click "Start the title with WIP:" | `WIP: Custom title` | Pass |
| TC04 | 3 | Click the hint twice | Prefix is added once | Pass |
| TC05 | 3 | Empty the title, click the hint | `WIP: ` | Pass |
| TC06 | 4 | Create a PR titled `WIP: Add feature-a.txt` | Label "Draft"; box says "This pull request is marked as a work in progress." with "Remove WIP: prefix" | Pass |
| TC07 | 5 | Press "Remove WIP: prefix" | Label "Open", prefix gone from title, timeline "labadmin marked the pull request as ready for review" | Pass |
| TC08 | 6 | Create a PR titled `[WIP] Add feature-a.txt` | Label "Open" | **Fail** (M2) |
| TC09 | 7 | On an open PR press "Close Pull Request" | Label "Closed", timeline "closed this pull request", button "Reopen Pull Request" | Pass |
| TC10 | 8 | Look at the merge box on a closed PR | Box visible with "Pull request closed" and the reopen message, plus delete branch (Decision 182) | Pass (ticket's AC8 fails, M3) |
| TC11 | 7 | Type a comment on an open PR, then clear it | "Close with Comment", then back to "Close Pull Request" | Pass |
| TC12 | 7 | Type a comment on a closed PR | "Reopen with Comment" | Pass |
| TC13 | 7 | Press "Reopen Pull Request" | Label "Open", timeline "reopened this pull request" | Pass |

### Edge cases and past bugs

| ID | Source | Steps | Expected | Result |
|---|---|---|---|---|
| TC14 | AC6 | Create a PR titled `wip: lower case` | Not stated in the ticket | Observed "Draft" (see M2) |
| TC15 | AC6 | Create a PR titled `WIPAdd no colon` | Label "Open" | Pass |
| TC16 | AC4 | Create a PR titled `WIP:no space` | Label "Draft" | Pass |
| TC17 | Exploratory | With another PR open for the same branches, reopen a closed one | Refused with an explanation | Pass: stays "Closed", "there is a pending pull request (#6) with identical properties" |
| TC18 | B-2328 | Open a PR in two tabs, close in tab A, then "Close with Comment" in tab B | No error page, comment kept, one "closed" event | Pass |
| TC19 | B-702 | Reopen a closed PR from two tabs at once | One "reopened" event, list counts correct | Pass (one attempt only) |
| TC20 | Permissions | Open a closed PR signed out | No close or reopen button | Pass |
| TC21 | B-1305 | As a signed-in user with no rights on the repo, open someone else's WIP PR | No "Remove WIP: prefix" button, and a direct request is refused | **Not run** (needs a second account) |

## Notes on old cases

- **C2030** (WIP shown as draft) matches the app. TC06 covers it.
- **C3932** (close and reopen) expects "Comment and Close" and "Comment and Reopen". The app and this ticket use "Close with Comment" and "Reopen with Comment". The old case needs updating.
