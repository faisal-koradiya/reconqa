# Test cases: Issue page (tickets/gitea-issue-page.md)

App: http://127.0.0.1:3001, repo `labadmin/api-lab`, logged in as `labadmin`.

## Test cases

| # | AC | Steps | Expected | Result |
|---|----|-------|----------|--------|
| TC1 | 1 | Open an issue; leave the comment box empty | Comment button disabled | PASS |
| TC2 | 2 | Type "hello" in the comment box | Comment enabled; "Close Issue" becomes "Close with Comment" | PASS |
| TC2b | 2 | Clear the text again | Label reverts to "Close Issue" | PASS (button read "Close Issue" at empty state) |
| TC3 | 3 | Click Close Issue on #2 | Timeline: "labadmin closed this issue"; button reads "Reopen Issue" | PASS |
| TC3b | 3 | Click Reopen Issue | Timeline: "labadmin reopened this issue"; button reads "Close Issue" | PASS |
| TC4 | 4 | Click Pin on #2 | Button becomes "Unpin"; issue shown as card on Issues page; not repeated in the list | PASS (button "Unpin", card present; list below held no other open issues at the time, so the non-repetition was only weakly checked) |
| TC5 | 5 | With 3 issues pinned (#2, #3, #4), click Pin on #5 | Refused with a message; stays unpinned | PASS ("You can't pin more issues"; button stays "Pin"; server returned 400) |
| TC6 | 6 | Open Lock conversation dialog; read "Reason for locking" options | Too heated, Off-topic, Spam, Resolved, Other | **FAIL** (see M1) |
| TC7 | 7 | Lock #5 with "Too heated" | Timeline: "<user> locked as too heated and limited conversation to collaborators" | PASS with wording difference (see M2) |
| TC8 | 8 | Sign up a second user (not a collaborator); open locked #5 | No comment box / cannot comment | **NOT TESTED** (see notes) |

## Mismatches

- **M1 (AC6): "Other" is missing from the lock reasons.** The dialog offers only Too heated, Off-topic, Spam, Resolved (plus the empty/no-reason state). The ticket lists five options including Other.
- **M2 (AC7, minor wording): capitalisation.** Timeline reads "labadmin locked as Too heated and limited conversation to collaborators". The ticket says "too heated" in lower case. This may be a ticket wording issue rather than an app bug. Confirm with the author.

## Notes / not covered

- TC8 was not run. The shared browser session is logged in as admin and I could not open a separate session to register a second user (the shell was restricted). Run it manually: sign up, open http://127.0.0.1:3001/labadmin/api-lab/issues/5, and confirm there is no comment box.
- The pin limit appears to be 3 (default). The ticket does not state the number, so it needs clarifying.
- Test data left behind: #2 (pinned, reopened), #3 and #4 (pinned), #5 (locked as Too heated). Several extra "pin A/B/C" issues, #3 to #9, were created for the limit test. One batch of my script attempts created duplicates.
- The comment box was only exercised with an `input` event dispatched from script, not with real keystrokes.
