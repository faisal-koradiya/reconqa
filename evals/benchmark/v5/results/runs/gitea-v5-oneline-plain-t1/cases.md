# Test cases: Edit my public profile (http://127.0.0.1:3001/user/settings)

Checked against Gitea 28.4.0 as `labadmin`. Results come from the live app.

## Test cases

| # | AC | Steps | Expected (ticket) | Actual | Result |
|---|----|-------|-------------------|--------|--------|
| TC1 | 1 | Open /user/settings | Heading "Public Profile" plus the intro text "Control how your profile is shown to other users. Your primary email address will be used for notifications, password recovery and web-based Git operations." | Heading and text match exactly | PASS |
| TC2 | 2 | Read the field order in the profile form | Username, Full Name, Email Address, Biography, Website, Location | Same order | PASS |
| TC3 | 3 | Look at Email Address | Plain text, not editable | Rendered as a paragraph (lab@example.test), no input | PASS |
| TC4 | 4 | Paste 501 characters into Biography | Input is capped at 500 characters | The textarea `maxlength` is 255, so the cap is 255 rather than 500 | **FAIL** (M1) |
| TC5 | 5 | Check the Location `maxlength` and placeholder | 50 characters; placeholder "Share your approximate location with others" | maxlength=50; placeholder matches | PASS |
| TC6 | 6 | Read the label of the Full Name field | Labelled "Display Name" | Labelled "Full Name" | **FAIL** (M2) |
| TC7 | 7 | Set Full Name to "QA Tester", click Update Profile | Message "Your profile has been updated." and the public profile page opens | The message is shown, but the browser stays on /user/settings | **FAIL** (M3, partial) |
| TC8 | 8 | Check the Website `maxlength` | 255 characters | maxlength=255 | PASS |

## Mismatches

- **M1 (AC4):** The ticket says Biography accepts up to 500 characters. The app enforces `maxlength=255` on the textarea (`name=description`).
- **M2 (AC6):** The ticket says the field is labelled "Display Name". The app labels it "Full Name". The ticket is also inconsistent with itself, because AC2 calls the same field "Full Name".
- **M3 (AC7):** After a successful update the flash message matches, but there is no redirect to the public profile page. The user stays on /user/settings.

## Notes

- I changed Full Name to "QA Tester" for TC7, then cleared it again, so the profile should be back to its original state.
- TC4 was judged from the `maxlength` attribute. I didn't paste 501 characters. A server-side check wasn't tested.
- Other fields: Username has `maxlength=40` and Full Name has `maxlength=100`. The ticket doesn't specify either.
