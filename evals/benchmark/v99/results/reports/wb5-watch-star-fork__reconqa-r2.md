# Watching, starring and forking a repository

Ticket: tickets/wb5-watch-star-fork.md · Atlas: watch-star-fork.md · Checked live: 2026-12-22

Notes: "New repository" in the preconditions means one the tester creates with the Initialize Repository box ticked (per Decision 262, team history). Names are chosen by the tester; use a fresh one on each run. AC1 and AC5 are covered by old cases (see Already covered).

## Checked in the app
- AC1: created a repository with a README → header «Watching» 1; the «Watchers» page listed the owner.
- AC2: opened the «Watching» menu → the four options in the ticket's order; check mark on «All activity».
- AC3: chose «Participating and mentions» on the «Watchers» page → stayed on the page; header «Watch» 0; the list was empty.
- AC4: chose «Ignore» → «Ignoring» 0; chose «All activity» → «Watching» 1, owner listed again after reload.
- AC5: «Star» → «Unstar» 1, user on «Stargazers»; «Unstar» → «Star» 0, list empty.
- AC6: clicked «Fork» → form with the organization as «Owner», original name, the visibility note and «All branches».
- AC7: clicked «Fork Repository» → fork under the organization, «forked from» link, «Watching» 1, «Star» 0, «Fork» 0.
- AC8: «Forks» page said «No matching results found.» before; after forking the original showed «Fork» 1 and listed the fork; the form opened by address showed the no-valid-owners message.

## Cases

### TC-WATCH-001 Check the watch menu options and the default selection
**Priority:** Medium · **Area:** watch · **Source:** wb5 AC2 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns a new repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click «Watching» | A menu lists «Participating and mentions», «All activity», «Ignore», «Custom», in that order |
| 2 | Look for the check mark in the menu | Only «All activity» has a check mark |

### TC-WATCH-002 Check that choosing Participating and mentions stops watching
**Priority:** Medium · **Area:** watch · **Source:** wb5 AC3 + Decision 195 (team history, replaces Decision 1) + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns a new repository and is its only watcher.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click «Watchers» in the sidebar | The «Watchers» page lists your user |
| 2 | Click «Watching», then «Participating and mentions» | You stay on the «Watchers» page<br>The header button reads «Watch» with the count 0<br>Your user is no longer listed |

### TC-WATCH-003 Check that Ignore and All activity change the button, count and list
**Priority:** Medium · **Area:** watch · **Source:** wb5 AC4 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns a new repository and is its only watcher.

| # | Step | Expected |
|---|---|---|
| 1 | Open the «Watchers» page, click «Watching», then «Ignore» | The button reads «Ignoring» with the count 0<br>Your user is not listed |
| 2 | Click «Ignoring», then «All activity» | The button reads «Watching» with the count 1 |
| 3 | Reload the page | The button still reads «Watching» with the count 1<br>Your user is listed once |

### TC-WATCH-004 Check that cancelling the Custom watch dialog keeps the current choice
**Priority:** Low · **Area:** watch · **Source:** wb5 AC2 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns a new repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click «Watching», then «Custom» | A «Notifications» dialog shows «Issues», «Pull Requests» and «Releases», all ticked |
| 2 | Click «Cancel» | The dialog closes<br>The header button reads «Watching» with the count 1 |

### TC-WATCH-005 Check that the watch count and list agree after quick changes
**Priority:** Medium · **Area:** watch · **Source:** wb5 AC4 + past bug B-1898 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns a new repository.

| # | Step | Expected |
|---|---|---|
| 1 | On the «Watchers» page choose «Ignore», «All activity», «Ignore» one right after another from the watch menu | The button reads «Ignoring» with the count 0 |
| 2 | Reload the page once | The button reads «Ignoring» with the count 0<br>Your user is not listed |

### TC-STAR-006 Check that a double click on Star counts one star
**Priority:** Medium · **Area:** star · **Source:** wb5 AC5 + past bug B-524 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns a new repository that has no stars.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and double-click «Star» | The button reads «Unstar» with the count 1 |
| 2 | Reload, then click «Stars» in the sidebar | The count is still 1<br>«Stargazers» lists your user once |

### TC-STAR-007 Check that a signed-out visitor is asked to sign in to star
**Priority:** Low · **Area:** star · **Source:** wb5 AC5 + atlas watch-star-fork.md
**Preconditions:** Role: visitor who is not signed in. A public repository created by a test user exists.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository in a signed-out browser and click «Star» | The «Sign In» page opens |

### TC-FORK-008 Check the preset values on the fork form
**Priority:** Medium · **Area:** fork · **Source:** wb5 AC6 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns a new public repository and exactly one organization.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click «Fork» | «New Repository Fork» opens<br>«Owner» is the organization<br>«Repository Name» holds the original name |
| 2 | Read the rest of the form | The note «The visibility of a forked repository cannot be changed.» is shown<br>«Branch to be cloned to the fork» shows «All branches» |

### TC-FORK-009 Check the header of a new fork under the organization
**Priority:** Medium · **Area:** fork · **Source:** wb5 AC7 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns exactly one organization and a new public repository that they have starred.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click «Fork» | «New Repository Fork» opens |
| 2 | Click «Fork Repository» | The fork opens under the organization<br>The header shows «forked from» and the original owner / name<br>The buttons read «Watching» 1, «Star» 0 and «Fork» 0 |

### TC-FORK-010 Check the original repository after it is forked
**Priority:** Medium · **Area:** fork · **Source:** wb5 AC8 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns exactly one organization and a new public repository with no forks.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository and click «Forks» in the sidebar | The page says «No matching results found.» |
| 2 | Click «Fork», then «Fork Repository» | The fork opens under the organization |
| 3 | Open the original repository and click «Forks» in the sidebar | The «Fork» count is 1<br>The list shows the organization / repository name |
| 4 | Add /fork to the original repository's address and open it | The form shows «This repository cannot be forked because there are no valid owners.» |

### TC-FORK-011 Check that Fork opens the existing fork when no other owner is left
**Priority:** Low · **Area:** fork · **Source:** wb5 AC8 + atlas watch-star-fork.md
**Preconditions:** Role: signed-in user who owns exactly one organization and a repository already forked into it.

| # | Step | Expected |
|---|---|---|
| 1 | Open the original repository and click «Fork» | The existing fork under the organization opens |

### TC-FORK-012 Check that a fork in a private organization is hidden from outsiders
**Priority:** High · **Area:** fork · **Source:** wb5 AC8 + past bug B-1960 (expected result inferred, not checked live) + atlas watch-star-fork.md
**Preconditions:** Role: visitor who is not signed in. A test user has forked their public repository into their own organization, created with private visibility.

| # | Step | Expected |
|---|---|---|
| 1 | In a signed-out browser open the original repository and click «Forks» in the sidebar | Neither the private organization name nor the fork name is listed |

## Mismatches / questions
None.

## Answered by the team
- AC3: Decision 195: picking «Participating and mentions» stops watching (button «Watch», count drops, user leaves the list); the ticket text is out of date.

## Already covered
- AC1: C1254: reuse
- AC5: C1269: reuse

## Risks covered
- Star counted twice on a double click (B-524): TC-STAR-006
- Watch count and list out of step after quick changes (B-1898): TC-WATCH-005
- Private organization fork visible to outsiders (B-1960): TC-FORK-012
- Saved choice lost after a reload (the "lost after a reload" group, e.g. B-443, B-1264): TC-WATCH-003
- Star count only updates after a reload (B-2627): C1269 (reused); the count changed without a reload in this check
- Deleted user still listed or counted as watcher (B-1886): not relevant: needs an account to be deleted, which this ticket does not touch and test runs may not do
- Watchers page repeats a user across pages (B-2606): not relevant: needs more than one page of watchers, which the ticket's single-tester setup cannot produce

## Also seen
- related to AC8: the header «Fork» button on the original opens the existing fork, not the form; the no-valid-owners message was reached by adding /fork to the address (TC-FORK-011).
- «Custom» opens a «Notifications» dialog with three events (also old case C4941).
- Deleting the fork set the original's «Fork» count back to 0.

## Not checked, and why
- «Confirm» in the «Custom» dialog and changing its checkboxes: outside the criteria (extra-action limit).
- Choosing «main» in «Branch to be cloned to the fork», and editing «Repository Name» or «Description» before forking: not in the criteria.
- Fork in a private organization seen by outsiders: not tried, it needs a second organization setup; TC-FORK-012 is inferred.
- Notifications actually delivered for each watch choice: not part of this ticket.

## Test data
- Created by a new test user reconqa-404f0436@example.test (second browser): organization reconqa-50bcb703, repository reconqa-80f48179, its fork under the organization.
- Deleted: the fork, the repository, the organization.
- Left: the test account (accounts are not deleted).
