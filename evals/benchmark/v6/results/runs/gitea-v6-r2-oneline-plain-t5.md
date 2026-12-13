# Test cases: issue page pinned issues and sidebar (gitea-issue-page-followup-4)

App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, logged in as `labadmin`.
Subscription rule used for AC7/AC8 comes from `answers.md` (follow-up 1 answer).

## Results summary

| AC | Result |
|----|--------|
| 1 | PASS |
| 2 | PASS |
| 3 | PASS |
| 4 | **FAIL** (timeline wording) |
| 5 | PASS |
| 6 | PASS |
| 7 | NOT RUN (needs a second user) |
| 8 | NOT RUN (needs a second user) |

## Mismatches

1. **AC4, unpin timeline text.** Expected `<user> unpinned this issue`. Actual: `labadmin unpinned this 2026-12-13 16:30:40 +05:30`, with no word "issue". The pin line (`labadmin pinned this`) matches AC1. The card was removed, the button went back to "Pin", and the timeline entry was added. Only the wording differs.

## Test cases

### TC1 (AC1): Pin adds timeline line and toggles button
- Steps: open an unpinned issue (#5), press "Pin", reload.
- Expected: timeline shows "labadmin pinned this"; sidebar button reads "Unpin".
- Actual: matches for #4, #5, #6. PASS.

### TC2 (AC2): Card order follows pin order
- Steps: create issues A (#4), B (#5), C (#6). Pin in the order B, A, C. Open the Issues list.
- Expected: cards in the order B, A, C.
- Actual: cards were #5, #4, #6. PASS.

### TC3 (AC3): Pinned issue also in the normal list
- Steps: with B, A, C pinned, scroll the list below the cards.
- Expected: A, B and C all appear in the list too.
- Actual: all three present in the list. PASS.

### TC4 (AC4): Unpin
- Steps: on #4 press "Unpin", reload, then open the Issues page.
- Expected: card gone; sidebar button "Pin"; timeline has "<user> unpinned this issue".
- Actual: card gone (cards are #5, #6); button "Pin"; timeline says "labadmin unpinned this". FAIL on wording only.

### TC5 (AC5): No due date
- Steps: open an issue with no due date.
- Expected: "No due date set."
- Actual: matches on #4, #5, #6. PASS.

### TC6 (AC6): Reference line
- Steps: open #4 and read the bottom of the sidebar.
- Expected: `<owner>/<repository>#<number>`.
- Actual: "Reference: labadmin/api-lab#4". PASS.

### TC7 (AC7): Second user creates an issue — NOT RUN
- Steps: as user2 (non-owner), create a new issue in the repo and open it.
- Expected per `answers.md`: creating an issue subscribes the creator, so the Notifications button reads "Unsubscribe".
- Partial evidence: as the creator `labadmin`, a new issue shows "Unsubscribe" (#4). This is not the second-user case.

### TC8 (AC8): Second user presses Notifications, then comments — NOT RUN
- Steps: as user2, on that issue press the Notifications button (Unsubscribe), reload, write a comment, reload.
- Expected per `answers.md`: the explicit Unsubscribe sticks, so after the comment the button still reads "Subscribe" (no auto re-subscribe on the same issue).
- Extra check: a first comment by user2 on a different issue should subscribe them there ("Unsubscribe").

## Notes
- Needs a second non-admin account; only the `labadmin` session was available, so TC7/TC8 were not run.
- Test data left in `labadmin/api-lab`: issues #4, #5, #6 (#5 and #6 still pinned, #4 unpinned) and a duplicate #7 "pin-test A". I created #4–#6 through a scripted POST and #7 through the form.
