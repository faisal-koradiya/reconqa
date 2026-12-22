Ticket: tickets/wb5-watch-star-fork.md · Atlas: repo-social.md · Checked live: 2026-12-22

Header notes: "R" is a new repository initialized with a README, owned by the tester. "O" is an organization the tester creates and owns; the tester owns no other organization. A new user registered for the run meets both. AC1 and AC5 are covered by old cases (see Already covered).

## Checked in the app
- AC1: created R and opened its Watchers page from the sidebar → «Watching» 1, the owner listed.
- AC2: opened the watch menu → the four options in the ticket's order; «All activity» has the check mark.
- AC3: chose «Participating and mentions» on the Watchers page → same page, button «Watch» 0, owner no longer listed (Decision 195).
- AC4: chose «Ignore», then «All activity» → «Ignoring» 0 with an empty list, then «Watching» 1 with the owner listed.
- AC5: «Star», opened Stargazers, «Unstar» → «Unstar» 1 and listed, then «Star» 0 and not listed. A double click on «Star» ended at «Unstar» 1.
- AC6: created O, pressed «Fork» on R → form as the ticket describes, owner preset to O.
- AC7: pressed «Fork Repository» with R starred → fork under O, «forked from» link, «Watching» 1, «Star» 0, «Fork» 0.
- AC8: Forks page before and after; «Fork» 1 pressed; fork form opened by its address → count 1, fork listed, button led to the existing fork, form shows the refusal message.

## Cases

### TC-REPO-001 Check the watch menu options and the default choice
**Priority:** Medium · **Area:** Repository header · **Source:** wb5 AC2 + atlas repo-social.md
**Preconditions:** Role: repository owner. R has just been created and its watch choice was never changed.

| # | Step | Expected |
|---|---|---|
| 1 | Open R and press «Watching» in the header | The menu lists «Participating and mentions», «All activity», «Ignore», «Custom», in that order |
| 2 | Look at the marks beside the options | Only «All activity» has a check mark |

### TC-REPO-002 Check that "Participating and mentions" stops following the repository
**Priority:** Medium · **Area:** Watchers · **Source:** wb5 AC3, decision repo/Decision 195 (history) + atlas repo-social.md
**Preconditions:** Role: repository owner. R is new, so the header shows «Watching» 1.

| # | Step | Expected |
|---|---|---|
| 1 | In the R sidebar press «1 Watchers» | The «Watchers» page lists your user name |
| 2 | Press «Watching», then choose «Participating and mentions» | You stay on the «Watchers» page and the button reads «Watch» with 0. Your name is gone from the list |
| 3 | Reload the page | The button still reads «Watch» with 0 and the list does not show you |

### TC-REPO-003 Check that "Ignore" and "All activity" update the button, count and list
**Priority:** Medium · **Area:** Watchers · **Source:** wb5 AC4, past bug B-1898 + atlas repo-social.md
**Preconditions:** Role: repository owner. R is new, so the header shows «Watching» 1.

| # | Step | Expected |
|---|---|---|
| 1 | In the R sidebar press «1 Watchers» | Your user name is listed |
| 2 | Press «Watching», then choose «Ignore» | The button reads «Ignoring» with 0 and the list is empty |
| 3 | Press «Ignoring», then choose «All activity» | The button reads «Watching» with 1 and your name is listed |
| 4 | Choose «Ignore», «All activity», «Ignore» quickly in the same menu button, then reload once | The button reads «Ignoring» with 0 and the list is empty |

### TC-REPO-004 Check that a double click on Star counts the user once
**Priority:** Medium · **Area:** Stars · **Source:** wb5 AC5, past bugs B-524 and B-2627 + atlas repo-social.md
**Preconditions:** Role: repository owner. R is not starred («Star» 0).

| # | Step | Expected |
|---|---|---|
| 1 | Double-click «Star» in the header of R | Without a reload the button reads «Unstar» with 1 |
| 2 | Reload, then open the «Stargazers» page from the sidebar | The button still reads «Unstar» with 1 and your name is listed once |

### TC-REPO-005 Check the fork form defaults
**Priority:** Medium · **Area:** Fork · **Source:** wb5 AC6 + atlas repo-social.md
**Preconditions:** Role: repository owner and owner of O. R has no fork and the tester owns no other organization.

| # | Step | Expected |
|---|---|---|
| 1 | Open R and press «Fork» | The «New Repository Fork» form opens with O preset in «Owner *» |
| 2 | Read «Repository Name *» and the «Visibility» section | The name is R's name. «Make repository private» is disabled and the note reads «The visibility of a forked repository cannot be changed.» |
| 3 | Read «Branch to be cloned to the fork» | It is set to «All branches» |

### TC-REPO-006 Check that a new fork starts with its own counts
**Priority:** Medium · **Area:** Fork · **Source:** wb5 AC7 + atlas repo-social.md
**Preconditions:** Role: repository owner and owner of O. R is starred by the tester and has no fork.

| # | Step | Expected |
|---|---|---|
| 1 | Open R, press «Fork», then «Fork Repository» | The fork opens under O with R's name |
| 2 | Read the header of the fork | It shows «forked from» followed by R's owner and name |
| 3 | Read the header buttons | «Watching» 1, «Star» 0, «Fork» 0 |

### TC-REPO-007 Check the original after its only possible fork exists
**Priority:** Medium · **Area:** Forks · **Source:** wb5 AC8 + atlas repo-social.md (mismatch row 1)
**Preconditions:** Role: repository owner and owner of O. R has no fork yet.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Forks page of R from the sidebar | It shows «No matching results found.» |
| 2 | Press «Fork», then «Fork Repository», then open the Forks page of R again | «Fork» shows 1 and the list shows O and R's name |
| 3 | Press «Fork» on R | The existing fork under O opens |
| 4 | Add /fork to the address of R and open it | The page says «This repository cannot be forked because there are no valid owners.» and «Fork Repository» cannot be pressed |

### TC-REPO-008 Check that a fork in a private organization is hidden from outsiders
**Priority:** High · **Area:** Forks · **Source:** past bug B-1960 (not checked live) + atlas repo-social.md
**Preconditions:** Role: repository owner of public R and owner of a new organization with visibility «Private (Visible only to organization members)». A second browser that is signed out is available.

| # | Step | Expected |
|---|---|---|
| 1 | Press «Fork» on R, choose the private organization in «Owner *», press «Fork Repository» | The fork opens under the private organization |
| 2 | In the signed-out browser open the address of R followed by /forks | Neither the private organization's name nor the fork is listed |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: opening the fork form again shows the refusal message | The «Fork» button (count 1) goes straight to the existing fork; the form with the message appears only when its address is opened directly | missing in ticket | Is opening the existing fork from «Fork» intended, and should AC8 say how to reach the form? |

## Answered by the team
- AC3: Decision 195: choosing «Participating and mentions» means no longer following, so the button reads «Watch», the count drops and the user leaves the Watchers list. The ticket text ("still reads Watching with the count 1") is out of date. The "stays on the Watchers page" part holds.

## Already covered
- AC1: C1254: reuse
- AC5: C1269: reuse

## Risks covered
- Double click or lagging star count: B-524, B-2627: TC-REPO-004
- Header count and list out of step after switching choices: B-1898: TC-REPO-003
- Choice or count lost after a reload: the many "lost after a reload" bugs: TC-REPO-002, TC-REPO-004
- Fork in a private organization visible to outsiders: B-1960: TC-REPO-008
- Deleted user still listed as watcher: B-1886: not relevant: needs deleting an account, which is forbidden in this run
- Watchers paging repeats a user: B-2606: not relevant: needs more than one page of users, which this ticket's data does not create
- Stale or unauthorised settings saves: B-2337, B-2289, B-2152: not relevant: the ticket changes no settings form

## Also seen
- related to AC6 to AC8: before the tester owns an organization, the «Fork» button is named «You cannot fork a repository you own.»
- related to AC8: on the fork form with no valid owner, «Owner *» still shows the tester's own name.

## Not checked, and why
- TC-REPO-008 path (private organization fork seen signed out): not tried in this run; the case rests on the past bug.
- TC-REPO-003 step 4 (quick switching): only single switches were tried.
- «Custom» watch option and its dialog: not opened; old case C4941 covers it.
- Watch, star and fork as a signed-out or second user: not in the ticket.
- «RSS Feed» button and the branch choices in the fork form: not tried.

## Test data
- Created and deleted: repository reconqa-6e570fab, its fork reconqa-f79697e1/reconqa-6e570fab, organization reconqa-f79697e1.
- Left: account reconqa-b3b9d910@example.test (accounts are not deleted).
