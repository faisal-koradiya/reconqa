# Test cases: Issue page (tickets/gitea-issue-page.md)

App: http://127.0.0.1:3001, repo `labadmin/api-lab`, logged in as `labadmin`.

## Results

| # | AC | Test case | Expected | Actual | Result |
|---|----|-----------|----------|--------|--------|
| 1 | 1 | Open an issue, leave the comment box empty | Comment button disabled | Disabled (checked on #1 and #2) | PASS |
| 2 | 1 | Type text, then clear it | Comment enabled, then disabled again | Enabled, then disabled | PASS |
| 3 | 2 | Type "hello" in the comment box on an open issue | Button reads "Close with Comment" | "Close with Comment" (reverts to "Close Issue" when cleared) | PASS |
| 4 | 3 | Click Close Issue on #2 | Timeline: "labadmin closed this issue"; button offers reopen | Timeline line present; button "Reopen Issue" | PASS |
| 5 | 3 | Click Reopen Issue on #2 | Timeline: "labadmin reopened this issue" | Line present; button back to "Close Issue" | PASS |
| 6 | 4 | Pin #2 | Sidebar button "Unpin"; issue shown as card above list | Button "Unpin"; card shown | PASS |
| 7 | 4 | After pinning #2, check the list below the card | #2 is not repeated in the normal list | **#2 appears both in the card and in the list below** | **FAIL** |
| 8 | 5 | With 3 issues pinned (#1, #2, #3), pin #4 | Refused with a message; #4 stays unpinned | HTTP 400 "You can't pin more issues"; #4 not pinned, still 3 cards | PASS |
| 9 | 6 | Open Lock conversation dialog, list the "Reason for locking" options | Too heated, Off-topic, Spam, Resolved, Other | Blank (default), Too heated, Off-topic, Spam, Resolved. **No "Other"** | **FAIL** |
| 10 | 7 | Lock #4 with "Too heated" | "<user> locked as too heated and limited conversation to collaborators" | "labadmin locked as **Too heated** and limited conversation to collaborators" | MISMATCH (minor, capitalisation) |
| 11 | 8 | Register a second user via sign-up, open locked #4 | No comment box / cannot comment | **Not run**: the sign-up step needed approval I didn't get | NOT TESTED |

## Mismatches

1. **AC4: pinned issue is repeated in the list.** After pinning #2, the Issues page shows #2 as a card and again in the normal list (the list holds #3 and #2). The ticket says it must not be repeated.
2. **AC6: "Other" is missing from the lock reasons.** The dropdown has an empty first option, then Too heated, Off-topic, Spam, Resolved. Either the app lacks "Other", or the ticket should say the blank option means no reason.
3. **AC7: wording differs in case.** The app shows "locked as Too heated" and the ticket says "too heated". This is probably a ticket wording issue, but the two don't match.

## Not tested

- **AC8:** second-user check (sign up as a non-collaborator, open locked #4, confirm no comment form). Steps: sign up at /user/sign_up, open /labadmin/api-lab/issues/4, confirm no comment box or Comment button.

## Side effects on the app (test data left behind)

- #2 was closed, reopened, and left **pinned**.
- #1 and #3 are **pinned**.
- #4 ("probe four") was created and is **locked** (Too heated).
- No second user was registered.
