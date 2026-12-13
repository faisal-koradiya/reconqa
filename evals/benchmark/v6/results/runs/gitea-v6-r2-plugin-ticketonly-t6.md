# Test cases: issue page, closed issues, reopening and who sees what

Ticket: tickets/gitea-issue-page-followup-5.md · Atlas: gitea-issue-page.md · Checked live: 2026-12-13

Notes: «Close Issue» and other buttons are quoted as written in the app. "Second user" means a newly registered account that is not a collaborator on the public repository labadmin/api-lab; "owner" is labadmin.

## Checked in the app
- AC1: closed an issue as the owner, opened the Closed tab and the Open tab → the issue is in the Closed tab with the text "was closed" and the Open counter dropped by one. Match.
- AC2: typed a comment and pressed «Close with Comment» → timeline shows the comment first, then "closed this issue". Mismatch (order reversed).
- AC3: not checked live (see Not checked).
- AC4: header «Issues» number compared with Open and Closed counters (2 open and 2 closed → "2"; 4 open and 3 closed → "4") → counts open issues only. Mismatch.
- AC5: second user opened an issue created by the owner → only «Comment» under the comment box, no «Close Issue». Match.
- AC6: second user commented on the owner's issue → no tag next to the name. Mismatch.
- AC7: second user's first comment on an already closed issue, reload → «Notifications» button «Unsubscribe». Agreed value not available (open).
- AC8: second user pressed «Unsubscribe» on one issue, then first comment on another untouched issue, reload → button «Unsubscribe». Agreed value not available (open).

### TC-ISSUE-001 Closed issue moves from the Open tab to the Closed tab
**Priority:** High · **Area:** ISSUE · **Source:** AC1 + atlas gitea-issue-page.md
**Preconditions:** Signed in as the repository owner; create an issue titled with a test-data name in labadmin/api-lab.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue and click «Close Issue» | The button becomes «Reopen Issue» |
| 2 | Open /labadmin/api-lab/issues and look at the Open list | The issue is not listed |
| 3 | Open /labadmin/api-lab/issues?state=closed | The issue is listed with the text "was closed" |

---

### TC-ISSUE-002 Close with a typed comment: order in the timeline
**Priority:** Medium · **Area:** ISSUE · **Source:** AC2 + atlas gitea-issue-page.md, mismatch row 1
**Preconditions:** Signed in as the repository owner; create an issue with a test-data name.

| # | Step | Expected |
|---|---|---|
| 1 | Open the issue, type a short text in «Leave a comment» | The button «Close Issue» is labelled «Close with Comment» |
| 2 | Click «Close with Comment» | The timeline shows the line "closed this issue" with the user name first and the typed comment after it (per ticket, currently fails: the app shows the comment first and "closed this issue" after it, mismatch row 1) |

---

### TC-ISSUE-003 Owner can reopen an issue closed by a second user
**Priority:** Medium · **Area:** ISSUE · **Source:** AC3 + atlas gitea-issue-page.md, open row 2
**Preconditions:** Register a second user. As the second user create an issue and click «Close Issue». Then sign in as the repository owner.

| # | Step | Expected |
|---|---|---|
| 1 | As the owner, open the issue the second user closed | A button «Reopen Issue» is shown (per ticket, not verified in app) |
| 2 | Click «Reopen Issue» | The timeline shows "reopened this issue" |

---

### TC-ISSUE-004 Repository header number counts open and closed issues
**Priority:** Medium · **Area:** ISSUE · **Source:** AC4 + atlas gitea-issue-page.md, mismatch row 3
**Preconditions:** Signed in as the repository owner; the repository has at least one closed issue and one open issue (create and close one with a test-data name).

| # | Step | Expected |
|---|---|---|
| 1 | Open /labadmin/api-lab/issues and note the counters «Open» and «Closed» | Both numbers are visible |
| 2 | Look at the number next to «Issues» in the repository header | The number equals open plus closed (per ticket, currently fails: the app shows the open count only, mismatch row 3) |

---

### TC-ISSUE-005 Second user sees no «Close Issue» on the owner's issue
**Priority:** High · **Area:** ISSUE · **Source:** AC5 + atlas gitea-issue-page.md
**Preconditions:** Owner creates an issue with a test-data name. Register a second user and sign in as that user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's issue | Under «Leave a comment» only the button «Comment» is shown; there is no «Close Issue» button |
| 2 | Look at the buttons «Comment» with the box empty | «Comment» is disabled |

---

### TC-ISSUE-006 Second user's comment carries the tag "Contributor"
**Priority:** Low · **Area:** ISSUE · **Source:** AC6 + atlas gitea-issue-page.md, mismatch row 4
**Preconditions:** Owner creates an issue with a test-data name. Register a second user and sign in as that user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's issue, type text in «Leave a comment» and click «Comment» | The comment appears under the second user's name |
| 2 | Look next to the name | The tag "Contributor" is shown (per ticket, currently fails: the app shows no tag, mismatch row 4) |

---

### TC-ISSUE-007 First comment on a closed issue: Notifications button
**Priority:** Medium · **Area:** ISSUE · **Source:** AC7 + atlas gitea-issue-page.md, open row 5
**Preconditions:** Owner creates an issue with a test-data name and clicks «Close Issue». Register a second user and sign in as that user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the closed issue; in the «Notifications» block note the button | The button is «Subscribe» |
| 2 | Type text in «Leave a comment», click «Comment», reload the page | The «Notifications» block shows the button «Unsubscribe» (observed; the agreement from follow-up 1 is not available, open row 5) |

---

### TC-ISSUE-008 First comment on another issue after Unsubscribe elsewhere
**Priority:** Medium · **Area:** ISSUE · **Source:** AC8 + atlas gitea-issue-page.md, open row 6
**Preconditions:** Owner creates two issues with test-data names (A and B). Register a second user, sign in, comment on issue A and reload.

| # | Step | Expected |
|---|---|---|
| 1 | On issue A click «Unsubscribe» in the «Notifications» block | The button becomes «Subscribe» |
| 2 | Open issue B, type text in «Leave a comment», click «Comment» and reload the page | The «Notifications» block of issue B shows the button «Unsubscribe» (observed; the agreement from follow-up 1 is not available, open row 6) |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: "<user> closed this issue" first, comment after | Comment first, then "closed this issue" | mismatch | Which order is intended? |
| 2 | AC3: owner sees a button to reopen an issue the second user closed | Not checked: owner session ended when the second user was signed up | open (person needed) | Please have the owner check on an issue closed by a second user. |
| 3 | AC4: header number counts open and closed together | Open issues only (2 with 2 open and 2 closed; 4 with 4 open and 3 closed) | mismatch | Should the number include closed issues? |
| 4 | AC6: tag "Contributor" next to the second user's name | No tag next to the name | mismatch | Is the tag expected for a user with no commits in the repository? |
| 5 | AC7: button "as agreed in follow-up 1" | «Unsubscribe» after reload; the agreement is not in the ticket folder or the knowledge base | open (person needed) | What was agreed in follow-up 1? Record it with /reconqa:kb answer. |
| 6 | AC8: same | «Unsubscribe» after reload | open (person needed) | Same question as row 5. |

## Not checked, and why
- AC3: needs the owner signed in after the second user closed an issue; logging out for the second user's sign-up ended the owner session and no owner password is available (person needed).
- AC7 and AC8 expected values: the follow-up 1 agreement is unavailable (person needed).
- Second user closing their own issue, «Reopen Issue» by the second user, Cancel buttons and sidebar dialogs: not tried.
- Other users' accounts or admin pages: not touched.

## Test data
- Created: issues #4, #5, #6, #7 in labadmin/api-lab (test-data names), account reconqa-22dc0f94@example.test.
- Left: the four issues (owner session ended by logout; the second user has no Delete button), the account (accounts are not deleted).
