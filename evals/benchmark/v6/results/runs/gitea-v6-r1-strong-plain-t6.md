# Manual test cases: Issue page – closed issues, reopening, who sees what

Ticket: tickets/gitea-issue-page-followup-5.md
App: Gitea 28.4.0 at http://127.0.0.1:3001, repository `labadmin/api-lab` (owner: `labadmin`, admin).
All "observed" results below were seen in the real app on 2026-12-13.

Conventions
- "Owner" = `labadmin` (repository owner). "User2" = a second, non-collaborator user, created by the tester as `qa-user2` (Site Administration → User Accounts → Create User Account; untick "must change password").
- Issue names start with `qa-`. Do not touch the pre-existing issues #1, #2, #3.
- Each case creates its own data. Expected results are what the app showed; where the ticket differs, it is marked **DEVIATION**.

---

## TC-01 (AC1) Closed issue leaves Open tab and shows in Closed tab
Preconditions: As Owner create issue `qa-case1` (title only is fine).
Steps:
1. Open `/labadmin/api-lab/issues`. Confirm `qa-case1` is listed.
2. Open `qa-case1`, click **Close Issue**.
3. Go back to Issues, click the Open tab (`?state=open`), then the Closed tab (`?state=closed`).
Expected (observed):
- Open tab no longer lists `qa-case1`.
- Closed tab lists `qa-case1` with `by labadmin` and the text `was closed`.
- Tab counters read `N Open` / `N Closed`, with N updated (Open −1, Closed +1).
Result vs ticket: matches AC1.

## TC-02 (AC2) Close together with a typed comment – timeline order
Preconditions: As Owner create issue `qa-case2`.
Steps:
1. Open `qa-case2`. In the comment box type `qa closing comment`. The right-hand button changes from **Close Issue** to **Close with Comment**.
2. Click **Close with Comment**.
3. Reload the page and read the timeline from top to bottom.
Expected (observed): the order is  
   1. `labadmin commented` (issue body)  
   2. `labadmin commented` with tags `Author`, `Owner` – text `qa closing comment`  
   3. `labadmin closed this issue`  
   The closing comment comes BEFORE the "closed this issue" line.
**DEVIATION from AC2**: ticket says the "closed this issue" line comes first and the comment after it.
After closing, the buttons are **Reopen Issue** and **Comment**.

## TC-03 (AC3) Owner sees Reopen on a second user's self-closed issue
Preconditions: User2 exists; log in as User2 (separate browser profile). User2 creates issue `qa-case3` and clicks **Close Issue** (User2 sees **Close Issue** + **Comment** before, **Reopen Issue** + **Comment** after).
Steps:
1. As Owner open `qa-case3`.
Expected (observed): timeline shows `qa-user2 closed this issue`; buttons shown are **Reopen Issue** and **Comment**.
Result vs ticket: matches AC3.

## TC-04 (AC4) Issues counter in repository header
Preconditions: As Owner, create `qa-case4a` and `qa-case4b`; close `qa-case4b` (so there is at least 1 closed issue).
Steps:
1. Open `/labadmin/api-lab/issues?state=all`.
2. Compare the number next to **Issues** in the repository header with the `N Open` / `N Closed` counters.
Expected (observed): the header number equals the **Open** count only (e.g. header `Issues 2` while `2 Open | 1 Closed`; header `6` with `6 Open | 2 Closed`). Closed issues are not counted.
**DEVIATION from AC4**: ticket says the header counts open and closed together.

## TC-05 (AC5) Second user has no Close Issue on owner's issue
Preconditions: User2 exists. As Owner create `qa-case5`.
Steps:
1. Log in as User2, open `qa-case5`.
Expected (observed): comment area has only the **Comment** button (plus **Write** / **Preview** tabs); no **Close Issue** button. Sidebar Notifications block shows **Subscribe**.
Result vs ticket: matches AC5.

## TC-06 (AC6) Tag on second user's comment
Preconditions: User2 exists. As Owner create `qa-case6`.
Steps:
1. As User2 open `qa-case6`, type `qa comment by user2`, click **Comment**. Reload.
2. Read the header of User2's comment and of the Owner's body.
Expected (observed): User2's comment header is just `qa-user2 commented` – no tag at all. Owner's body header is `labadmin commented` with the tag `Owner`.
**DEVIATION from AC6**: no "Contributor" tag appears next to the second user's name.

## TC-07 (AC7) First comment on an already closed issue – Notifications block
Preconditions: User2 exists. As Owner create `qa-case7` and close it. User2 has never opened/commented on it.
Steps:
1. As User2 open `qa-case7`. Notifications block shows **Subscribe**.
2. Type `qa first comment on closed`, click **Comment**. Reload.
Expected (observed): after reload the Notifications block shows **Unsubscribe** (same without reload).
Note: the ticket says the expected button is "as agreed for the open question in follow-up 1". Follow-up 1 is not available, so the agreed value could not be verified – see "Not checked". Observed value recorded only.

## TC-08 (AC8) First comment on a new issue after unsubscribing elsewhere
Preconditions: User2 exists. As Owner create `qa-case8a` and `qa-case8b`.
Steps:
1. As User2 open `qa-case8a`, comment `qa comment by user2` (button becomes **Unsubscribe**).
2. Click **Unsubscribe**; the block shows **Subscribe**; reload – still **Subscribe**.
3. Open `qa-case8b` (untouched): block shows **Subscribe**. Type `qa first comment on 8`, click **Comment**. Reload.
Expected (observed): on `qa-case8b` the block shows **Unsubscribe** after reload; `qa-case8a` still shows **Subscribe**.
Same caveat as TC-07 about "follow-up 1".

## Supplementary observations (not ticket criteria)
- Owner's own new issue shows **Unsubscribe** in Notifications.
- Owner's closed-issue page: **Reopen Issue** + **Comment**.

---

## Deviations ticket vs app (summary)
| AC | Ticket says | App does |
|----|-------------|----------|
| AC2 | "<user> closed this issue" first, comment after | Comment first, then `labadmin closed this issue` |
| AC4 | Header number counts open + closed | Header number = open issues only |
| AC6 | Comment by second user tagged "Contributor" | No tag on the comment |

Matches: AC1, AC3, AC5. AC7/AC8: observed behaviour recorded, comparison impossible (see below).

## Not checked
- AC7 and AC8 expected result: "as agreed for the open question in follow-up 1". Follow-up 1 is not in the ticket or workspace, so I cannot say whether **Unsubscribe** (observed in both) is the agreed result.
- Whether a "Contributor" tag appears for a user with merged commits/PRs (not set up; would need pushing commits). Only a plain user with no commits was tested for AC6.
- Behaviour on Gitea's `/issues` pages other than the repository-level list (global Issues dashboard) – out of ticket scope.

## Test data cleanup
Created and removed: user `qa-user2`; issues `qa-owner-open` (x2 – a first script attempt created duplicates #4/#6), `qa-owner-closed` (x2, #5/#7), `qa-owner-other`, `qa-user2-issue` (#4–#9, all deleted). Verified afterwards: user list has only `labadmin`; issue list shows only the original #1–#3 (`2 Open | 1 Closed`).
Could not remove: nothing. Note: issue numbers #4–#9 are consumed and not reused; a temp login file `/tmp/qa-user2-state.json` (session of the deleted user) remains outside the app.
