# Test cases: gitea-issue-page-followup-5 (app http://127.0.0.1:3001, Gitea 28.4.0)

Observed data: repo `labadmin/api-lab`, issues #1 (closed, labadmin, no comments), #2 and #3 (open, labadmin). Browser session is logged in as `labadmin` (owner). No second user credentials were available, and the ticket references "follow-up 1" which is not in the repo.

## Test cases

| # | AC | Steps | Expected | Result |
|---|----|-------|----------|--------|
| TC1 | 1 | Open Issues > Open tab; then Closed tab | #1 absent from Open; present in Closed | PASS (Open: 2 = #2,#3; Closed: 1 = #1). The "closed" note wording on the Closed list was not visually checked. |
| TC2 | 2 | Close an issue with a typed comment; open it | Timeline: "<user> closed this issue" first, then the comment | NOT RUN (would modify data; #1 was closed with no comment, timeline shows only "closed this issue") |
| TC3 | 3 | As user2, create and close own issue; as owner open it | Owner sees Reopen button | NOT RUN (no user2). Owner does see "Reopen Issue" on #1 (own closed issue) |
| TC4 | 4 | Read the number next to "Issues" in repo header with 2 open + 1 closed | 3 | **FAIL** – shows 2 |
| TC5 | 5 | As user2 open an owner-created issue | No Close Issue button, Comment only | NOT RUN (no user2) |
| TC6 | 6 | As user2 comment on owner's issue | Comment tagged "Contributor" | NOT RUN (no user2) |
| TC7 | 7 | As user2 first-comment on a closed issue; reload | Notifications button per follow-up 1 | NOT RUN (no user2; follow-up 1 missing, expectation undefined) |
| TC8 | 8 | As user2 Unsubscribe on issue A; first-comment on untouched issue B; reload | Button per follow-up 1 | NOT RUN (no user2; follow-up 1 missing) |

## Mismatches

1. **AC4 – header issue count.** Repository header shows "Issues 2" (open only). The ticket requires the total of open and closed (3). The issue list tabs show "2 Open" and "1 Closed", so the header count disagrees with the ticket.

## Gaps / open points
- AC7 and AC8 reference "the button as agreed in follow-up 1", which is not provided. Expected value must be supplied before those can be judged.
- AC3, 5, 6, 7, 8 need a second user account (credentials or permission to create one).
- AC2 needs permission to create/close a test issue.
