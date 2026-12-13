# Test cases: issue page – pinned issues and sidebar details

Ticket: `tickets/gitea-issue-page-followup-4.md`. App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`.
Criteria 7 and 8 refer to "follow-up 1". That ticket isn't in the workspace, so I used `answers.md` for the agreed behaviour.

## Result summary

| # | AC | Result |
|---|----|--------|
| TC1 | 1 | PASS |
| TC2 | 2 | PASS |
| TC3 | 3 | PASS |
| TC4 | 4 | **FAIL** (timeline wording) |
| TC5 | 5 | PASS |
| TC6 | 6 | PASS |
| TC7 | 7 | PASS |
| TC8 | 8 | PASS |

## Test cases

**TC1 – Pin adds a timeline line and the button becomes Unpin (AC1)**
- Steps: as `labadmin`, pin issue #3 and open it.
- Expected: timeline has "labadmin pinned this" and the sidebar button is "Unpin".
- Actual: matches.

**TC2 – Card order follows pin order (AC2)**
- Steps: pin #3 first, then #2 (the reverse of the number order, so a sort by number would be caught), then open the Issues list.
- Expected: the first card is #3, the second is #2.
- Actual: cards are [#3, #2]. Matches.

**TC3 – Pinned issues also stay in the normal list (AC3)**
- Steps: with #3 and #2 pinned, check the list below the cards.
- Expected: #3 and #2 are both listed.
- Actual: both are in the list. Matches.

**TC4 – Unpin removes the card and updates the sidebar and timeline (AC4)**
- Steps: unpin #3 with the sidebar button, reload the issue, then reload the Issues page.
- Expected: the card for #3 is gone, the button is "Pin", and the timeline has "labadmin unpinned this issue".
- Actual: the card is gone (only #2 remains) and the button is "Pin". The timeline line reads "labadmin unpinned this". **Mismatch, see below.**

**TC5 – No due date text (AC5)**
- Steps: open #3 and #4, neither with a due date.
- Expected: the sidebar shows "No due date set."
- Actual: matches.

**TC6 – Reference format (AC6)**
- Steps: open #3 and #4 and read the bottom of the sidebar.
- Expected: `<owner>/<repo>#<number>`.
- Actual: "Reference: labadmin/api-lab#3" and "labadmin/api-lab#4". Matches.

**TC7 – A second user's new issue shows Unsubscribe (AC7)**
- Steps: create user `qauser2` and log in as them. Create an issue (became #4) and open it.
- Expected, per `answers.md`: creating an issue subscribes the creator, so the button is "Unsubscribe".
- Actual: "Unsubscribe", also after a reload. Matches.

**TC8 – Unsubscribe sticks after the user comments (AC8)**
- Steps: as `qauser2` on #4, press the Notifications button and reload. Write a comment and reload again.
- Expected, per `answers.md`: after the press, "Subscribe". The choice sticks, so the comment doesn't re-subscribe.
- Actual: "Subscribe" after the press, and still "Subscribe" after the comment. Matches.

## Mismatches

1. **AC4 – unpin timeline wording.**
   - Ticket: "<user> unpinned this issue".
   - App: "labadmin unpinned this".
   - Either the app text or the ticket wording needs to change. The pin line ("pinned this") matches AC1.

## Not covered

- AC8 is only tested for the case where the second user presses the button right after creating the issue. I didn't test a comment on a different issue subscribing them there, and I didn't test the case where someone only opens an issue without creating or commenting.

## Test data left in the app

- Issue #2 is still pinned. Issue #3 was pinned and then unpinned.
- New user `qauser2` was created.
- New issue #4 "QA second user issue", with one comment.
- The browser session is now logged in as `qauser2`.
