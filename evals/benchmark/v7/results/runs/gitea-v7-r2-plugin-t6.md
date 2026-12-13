Ticket: tickets/gitea-issue-page-followup-5.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: "owner" is the repository owner labadmin (saved login); "second user" is a new account (sign up with a name and email from the test-data list) that is neither author nor collaborator on the public repository labadmin/api-lab. Replace "<title>" with a reconqa-prefixed title from the test-data list. Timeline lines such as «closed this issue» are quoted as shown.

### TC-ISSUE-001 Closed issue leaves the Open tab and shows in the Closed tab
**Priority:** High · **Area:** ISSUE · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Create an issue titled "<title>" at /labadmin/api-lab/issues/new («Title», «Create Issue»). Note the counters on /labadmin/api-lab/issues.

| # | Step | Expected |
|---|---|---|
| 1 | On the issue page click «Close Issue». | The button becomes «Reopen Issue». |
| 2 | Open /labadmin/api-lab/issues and click the «Open» counter link. | The issue is not listed; the «Open» counter is one lower than before closing. |
| 3 | Click the «Closed» counter link. | The issue is listed with its row text "by labadmin was closed" and the time; the «Closed» counter is one higher than before closing. |

---

### TC-ISSUE-002 Closing with a comment: «closed this issue» line comes first, comment after
**Priority:** High · **Area:** ISSUE · **Source:** AC2 (per ticket, currently fails: mismatch row 1) + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Create an issue titled "<title>".

| # | Step | Expected |
|---|---|---|
| 1 | On the issue page type a short text into «Leave a comment». | The button «Close Issue» is labelled «Close with Comment». |
| 2 | Click «Close with Comment». | The button becomes «Reopen Issue». |
| 3 | Read the timeline from top to bottom below the issue description. | The line «closed this issue» is shown first and the typed comment after it (per ticket, currently fails: the app shows the comment first and «closed this issue» after it, mismatch row 1). |

---

### TC-ISSUE-003 Owner sees «Reopen Issue» on an issue the second user closed
**Priority:** High · **Area:** ISSUE · **Source:** AC3 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the second user in one browser, as the owner in another. The second user creates an issue titled "<title>".

| # | Step | Expected |
|---|---|---|
| 1 | As the second user on the issue page click «Close Issue». | The button becomes «Reopen Issue». |
| 2 | As the owner open the same issue from the Issues list. | The timeline shows «closed this issue» after the second user's name. |
| 3 | Look at the buttons under the comment box. | The button «Reopen Issue» is shown. |

---

### TC-ISSUE-004 Repository header number counts open and closed issues together
**Priority:** Medium · **Area:** ISSUE · **Source:** AC4 (per ticket, currently fails: mismatch row 2) + atlas gitea-issue-page.md
**Preconditions:** Signed in as the owner. Open /labadmin/api-lab/issues and note the «Open» and «Closed» counters. Close one open issue.

| # | Step | Expected |
|---|---|---|
| 1 | Reload /labadmin/api-lab/issues and add the «Open» and «Closed» counter values. | You have the total of open and closed issues. |
| 2 | Read the number next to «Issues» in the repository header. | The number equals the total of the two counters (per ticket, currently fails: the app shows only the open count, for example «Issues 3» with 3 open and 2 closed, mismatch row 2). |

---

### TC-ISSUE-005 Second user has no «Close Issue» button on the owner's issue
**Priority:** High · **Area:** ISSUE · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** The owner creates an issue titled "<title>". A second user is signed in in another browser.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open the owner's issue from the Issues list. | The page shows the box «Leave a comment». |
| 2 | Look at the buttons under the comment box. | Only the button «Comment» is shown (disabled while the box is empty); there is no «Close Issue» button. |
| 3 | Type a text into the box. | The button «Comment» becomes enabled and no «Close with Comment» button appears. |

---

### TC-ISSUE-006 Second user's comment on the owner's issue carries the tag «Contributor»
**Priority:** Medium · **Area:** ISSUE · **Source:** AC6 (per ticket, currently fails: mismatch row 3) + atlas gitea-issue-page.md
**Preconditions:** The owner creates an issue titled "<title>". A second user is signed in in another browser.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open the issue, type a short text into «Leave a comment» and click «Comment». | The comment is added to the timeline. |
| 2 | Reload the page and look at the second user's comment header. | The tag «Contributor» is shown next to the name (per ticket, currently fails: the app shows no tag next to the name, mismatch row 3). |

---

### TC-ISSUE-007 First comment on a closed issue subscribes the second user
**Priority:** Medium · **Area:** ISSUE · **Source:** AC7 + team answer answers.md + atlas gitea-issue-page.md
**Preconditions:** The owner creates an issue titled "<title>" and closes it. A second user is signed in in another browser and has not opened the issue yet.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user open the closed issue. | The «Notifications» block shows the button «Subscribe». |
| 2 | Type a short text into «Leave a comment» and click «Comment». | The comment is added. |
| 3 | Reload the page and look at the «Notifications» block. | The button is «Unsubscribe». |

---

### TC-ISSUE-008 First comment on a different issue subscribes after an earlier Unsubscribe
**Priority:** Medium · **Area:** ISSUE · **Source:** AC8 + team answer answers.md + atlas gitea-issue-page.md
**Preconditions:** The owner creates two issues, "<title>" (issue A) and "<title 2>" (issue B). A second user is signed in in another browser and has commented on neither.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user comment once on issue A, reload and press «Unsubscribe» in the «Notifications» block. | The button is «Subscribe» after a reload. |
| 2 | Open issue B and note the «Notifications» block. | The button is «Subscribe». |
| 3 | Write a first comment on issue B with «Comment» and reload. | The «Notifications» block of issue B shows «Unsubscribe». |
| 4 | Open issue A again. | The «Notifications» block of issue A still shows «Subscribe». |

---

## Checked in the app
- AC1: owner closed issue #5 with «Close with Comment», opened the Closed tab → row "by labadmin was closed" with time; counters went from 4 Open / 1 Closed to 3 Open / 2 Closed. The Open tab list itself was not opened; the counter drop is the evidence.
- AC2: owner typed a comment and pressed «Close with Comment» → timeline: the comment first, then «closed this issue» after it (opposite order).
- AC3: second user created issue #7 and pressed «Close Issue»; owner opened it → «closed this issue» and «Reopen Issue».
- AC4: header showed «Issues 2» with 2 open / 1 closed, «Issues 3» with 3 open / 2 closed, «Issues 4» with 4 open / 3 closed → counts open only.
- AC5: second user on owner's issue #4 → only «Comment» (disabled), no «Close Issue».
- AC6: second user commented on #4, reloaded → no tag next to the name (the owner's comment has «Owner»).
- AC7: second user opened closed issue #5 («Subscribe»), commented, reloaded → «Unsubscribe», "2 Participants".
- AC8: second user commented on #4 (→ «Unsubscribe»), pressed «Unsubscribe», then commented on untouched #6 and reloaded → «Unsubscribe» on #6; #4 shows «Subscribe».

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: «closed this issue» first, comment after | Comment first, then «closed this issue» | mismatch | Is the comment-first order intended? Which order should the timeline have? |
| 2 | AC4: header number counts open and closed together | Header number counts open issues only (4 open + 3 closed → «Issues 4») | mismatch | Should the header number include closed issues, or is the ticket wrong? |
| 3 | AC6: tag «Contributor» next to the second user's name | No tag at all next to the name (owner has «Owner», author has «Author») | mismatch | Should a «Contributor» tag exist, and in which situation? |

## Answered by a team file
- Subscription rule (AC7, AC8): answers.md says creating an issue or writing a first comment subscribes the person («Unsubscribe»), only opening leaves «Subscribe», «Unsubscribe» sticks on that issue, and the subscription is per issue. The app matched it in both checks. No knowledge-base decision exists yet.

## Also seen
- A closed issue shows the label «Closed» at the top of the issue page.
- The Closed tab row reads "by labadmin was closed" with a time.

## Not checked, and why
- Open tab list after closing (AC1): counters only, the list was not opened.
- Cancel/second-choice dialogs and control ends on these screens: not tried (budget kept for the criteria).
- Pin, lock, delete, time tracker and the other sidebar controls: not part of this ticket.

## Test data
- Created and deleted: issues reconqa-d10066d5 (#4), reconqa-83d4c0dc (#5), reconqa-1a426c83 (#6), reconqa-fbaa01a2 (#7). Counters are back to 2 Open / 1 Closed.
- Left: account reconqa-923e772b@example.test (accounts are not deleted).
