# Manual test cases: Edit my public profile (`/user/settings`)

App: Gitea lab, version 28.4.0, at http://127.0.0.1:3001. Ticket: `tickets/gitea-profile-settings.md`.
Expected results below are what the app showed on screen, not the ticket's wording. Where the app differs from the ticket, the case says so and cites the criterion.

Common precondition (every case): an admin creates a user `qa-user1` (Admin → User Accounts → Create User Account, email `qa-user1@example.test`, any valid password, "must change password" off). Sign in as `qa-user1` and open User menu → Settings → Profile. Never run these cases on a real account.

## TC-01 Heading and intro text (AC 1)
Steps: open `/user/settings`.
Expected: the section heading is "Public Profile". Below it: "Control how your profile is shown to other users. Your primary email address will be used for notifications, password recovery and web-based Git operations."
Result when checked: matches the ticket.

## TC-02 Field order (AC 2)
Steps: open `/user/settings` and read the profile form top to bottom.
Expected labels in order: "Username" (marked required, with a note "Note: Changing your username also changes your account URL. The old username will redirect until someone claims it."), "Full Name", "Email Address", "Biography", "Website", "Location". A "Privacy" section follows ("User visibility", "Hide Email Address", "Hide Activity from profile page"), then the "Update Profile" button.
Result when checked: order matches the ticket.

## TC-03 Email is plain text (AC 3)
Steps: open `/user/settings`. Click on the email value, try to type in it.
Expected: "Email Address" shows `qa-user1@example.test` as plain text. There is no input element for email in the profile form, so nothing can be typed.
Result when checked: matches the ticket.

## TC-04 Biography length limit (AC 4) — DISAGREES WITH TICKET
Steps: in Biography, paste 600 `a` characters.
Expected: only 255 characters are kept (field maxlength is 255). Placeholder: "Tell us a little bit about yourself! (You can use Markdown)".
Ticket says 500. Result when checked: the app stops at 255.

## TC-05 Biography boundary
Steps: enter exactly 255 characters, click "Update Profile".
Expected: "Your profile has been updated." (see TC-10 for what happens next).
Not run separately; the 255 limit was seen only as the field's cap (see Not checked).

## TC-06 Location length limit and placeholder (AC 5)
Steps: with the Location field empty, read its placeholder. Paste 80 `b` characters.
Expected: placeholder "Share your approximate location with others"; only 50 characters are kept.
Result when checked: matches the ticket.

## TC-07 Full Name label (AC 6) — DISAGREES WITH TICKET
Steps: read the label of the second profile field.
Expected: the label is "Full Name". No "Display Name" label appears on the page.
Also: paste 150 `c` characters; only 100 are kept.

## TC-08 Website length limit (AC 8)
Steps: paste `http://x.test/` followed by 300 `d` characters into Website.
Expected: 255 characters are kept. The Website field is a URL input.
Result when checked: matches the ticket.

## TC-09 Invalid website
Steps: type `notaurl` into Website, click "Update Profile".
Expected: the browser blocks the submit with the message "Please enter a URL." The page does not reload and no flash message appears.

## TC-10 Successful update (AC 7) — DISAGREES WITH TICKET
Steps: set Full Name `qa Name`, Biography `qa bio`, Website `https://example.test/qa`, Location `qa town`. Click "Update Profile".
Expected: the message "Your profile has been updated." is shown. The browser URL stays `http://127.0.0.1:3001/user/settings` and the settings page is shown again. The public profile page is NOT opened.
Ticket says the public profile page opens. Result when checked: the app stays on the settings page.

## TC-11 Username length limit
Steps: open `/user/settings`.
Expected: the Username field accepts at most 40 characters (maxlength 40). Not part of the ticket.

## Disagreements between ticket and app

| AC | Ticket says | App does |
|----|-------------|----------|
| 4 | Biography accepts up to 500 characters | Biography stops at 255 characters |
| 6 | Full Name field is labelled "Display Name" | The label is "Full Name"; "Display Name" appears nowhere on the page |
| 7 | After "Update Profile" the user's public profile page opens | The message "Your profile has been updated." appears, but the URL stays `/user/settings` |

Criteria 1, 2, 3, 5 and 8 match the app.
## Not checked
- Saving a biography of exactly 255 characters, and a Website of exactly 255 characters: only the field caps were checked; the exact-length save was not run.
- The error message for a Website the server rejects (the browser's own check blocked the one invalid value I tried, so no server-side message was seen).
- Saving with an empty or already-taken Username (not in the ticket's criteria; not tried).
- Whether the public profile page shows the saved values: I did not open it as the test user before deleting it.
- Whether typing (as opposed to pasting) past a limit is blocked: only filled values were tried; the maxlength attributes were read from the fields.
- The "User menu → Settings" navigation path: I went to `/user/settings` directly.
- The real account `labadmin` was only viewed. Its profile was never saved, since I did not create it.

## Test data cleanup
- Created: user `qa-user1` (id 2).
- Deleted via Admin → Edit User Account → Delete User Account → Yes (Purge User left unchecked). `/qa-user1` now returns "Page Not Found" (404).
- Nothing left behind that I know of. Not checked: whether any audit-log or admin notice entries for the user remain.
