# Test cases: gitea-issue-page-followup-5 (http://127.0.0.1:3001, Gitea 28.4.0)

Environment seen: logged in as `labadmin` (owner) only. Repo `labadmin/api-lab` has 3 issues: #1 "probe one" (closed), #2 and #3 (open).
Subscription rules for AC 7/8 come from `answers.md` (the answer to follow-up 1): creating an issue or writing a first comment auto-subscribes (button shows "Unsubscribe"); only opening leaves "Subscribe"; an explicit Unsubscribe sticks on that issue; subscription is per issue.

Status key: PASS / FAIL (mismatch) / NOT RUN (needs second user or a state-changing action I did not take).

| # | AC | Steps | Expected | Result |
|---|----|-------|----------|--------|
| TC1 | 1 | As owner open Issues > Open tab | Closed #1 not listed; Open count = 2 | PASS (tab shows "2 Open", "1 Closed"; header list is Open-only). Only partly checked: I fetched the pages, but my selector did not capture the list rows. |
| TC2 | 1 | Open Closed tab | #1 listed with a "closed" note | NOT CONFIRMED: the row text was not captured by my script. Re-check manually. Count "1 Closed" is correct. |
| TC3 | 2 | Close an open issue with a typed comment "done" | Timeline: "<user> closed this issue" line first, then the comment | NOT RUN (needs a state change). Note: existing #1 has no close comment, so it cannot be used. |
| TC4 | 3 | Second user creates issue and closes it; owner opens it | Owner sees a Reopen button | NOT RUN (no second-user session). Partial: owner viewing own closed #1 does contain a Reopen control. |
| TC5 | 4 | Look at the number beside "Issues" in the repo header | 3 (open + closed) | **FAIL** — see mismatch M1 |
| TC6 | 5 | Second user opens owner's issue #2 | Only Comment button; no Close Issue | NOT RUN (no second-user session) |
| TC7 | 6 | Second user comments on owner's issue | Comment has "Contributor" tag by the name | NOT RUN. Observed: owner's own comments show "Owner" tag. |
| TC8 | 7 | Second user writes a first comment on a closed issue, reload | Notifications block shows "Unsubscribe" | NOT RUN |
| TC9 | 8 | Second user presses Unsubscribe on issue A, then writes a first comment on untouched issue B, reload | Issue B shows "Unsubscribe" (per-issue subscription) | NOT RUN |
| TC10 | 8 (extra) | Second user only opens an issue, no comment | "Subscribe" | NOT RUN |
| TC11 | answers.md (extra) | After Unsubscribe on issue A, write another comment on A | Stays "Subscribe" | NOT RUN |

## Mismatches

**M1 (AC4) — Header Issues counter shows open issues only.**
The repo header on the repo page and on issue pages shows "Issues 2", but the repo has 3 issues (2 open, 1 closed). The ticket requires open and closed together (3). Reproduced on the issue list and on issues #1, #2 and #3.

## Open points
- Everything involving a second user (AC 3, 5, 6, 7, 8) is untested: the browser session is the owner only and I did not create users or change data. Provide second-user credentials, or approval to create one, to run TC4 and TC6–TC11.
- AC 7 and 8 refer to "follow-up 1", which is not in `tickets/`; I used `answers.md`.
