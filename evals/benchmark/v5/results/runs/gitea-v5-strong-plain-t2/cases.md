# Manual test cases: Profile validation rules (gitea-profile-settings-followup-1)

App: http://127.0.0.1:3001, Gitea 28.4.0, screen `/user/settings` (page title "Profile - Gitea lab", heading "Public Profile").
Fields seen: "Username *", "Full Name", "Biography", "Website", "Location"; button "Update Profile".

**Common precondition (PRE):** an admin creates a regular user `qa-userN` (Site Administration → User Accounts → Create User Account, any email like `qa-userN@example.test`, no forced password change), then signs in as that user and opens `/user/settings`. Every case below starts from a fresh `qa-userN` with an empty Website, Full Name and Location.
Do not run these cases with a real account: a successful rename or save changes real data.

## Cases

### TC-1 (AC1) Website with ftp scheme is rejected
Pre: PRE.
Steps: 1. In Website enter `ftp://example.test`. 2. Click "Update Profile".
Expected: Red-tinted message box shows `Website is not a valid URL.` Nothing is saved (Website is empty after reload).
Observed: matches ticket text.

### TC-2 (AC2) Website with https scheme is saved
Pre: PRE.
Steps: 1. In Website enter `https://example.test`. 2. Click "Update Profile".
Expected: Green message box shows `Your profile has been updated.` The Website field then shows `https://example.test`.
Observed: matches.

### TC-3 (AC3) Notes appear when the Username is edited
Pre: PRE.
Steps: 1. Open `/user/settings` and look under Username: no notes visible. 2. Type one extra character at the end of the Username.
Expected: Two notes appear in red (colour rgb(219, 40, 40)), as one block under Username: `Note: Changing your username also changes your account URL.` and `The old username will redirect until someone claims it.` Before typing they are in the page but hidden.
Observed: matches ticket text.

### TC-4 (AC4) Reserved username
Pre: PRE.
Steps: 1. Set Username to `explore`. 2. Click "Update Profile".
Expected: Message box shows `The username "explore" is reserved.` Username is not changed.
Observed: matches.

### TC-5 (AC5) Username with a space
Pre: PRE.
Steps: 1. Set Username to `bad name`. 2. Click "Update Profile".
Expected: Message box shows `Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden.`
Observed: matches ticket text (the field is not prefixed with "Username" in the message).

### TC-6 (AC6) Form after a failed save
Pre: PRE.
Steps: 1. Enter Full Name `qa-full`, Location `qa-loc`, Website `ftp://example.test`. 2. Click "Update Profile". 3. Look at the form.
Expected (actual app behaviour): the error `Website is not a valid URL.` shows, and the form is reloaded with the saved values: Website empty, Full Name empty, Location empty. The typed values are NOT kept.
Repeat with Username `explore` plus Full Name `qa-full2`: afterwards Username shows the original `qa-userN` and Full Name is empty. Same for `bad name`.
Result: FAILS against ticket AC6 (see Disagreements).

### TC-7 (AC7) Username length limit
Pre: PRE.
Steps: 1. Click in Username and paste/type 45 `a` characters. 2. Count the characters in the field. 3. Replace with a 38-character name `qa-` + 35×`b` and click "Update Profile".
Expected (actual app behaviour): field holds at most 40 characters (45 typed → 40 kept). The 38-character name is accepted and `Your profile has been updated.` is shown. (After this the account's username is the new name; sign in with it.)
Result: FAILS against ticket AC7 (limit is 40, not 30).

### TC-8 (AC8) Where and how the error is displayed
Pre: PRE.
Steps: 1. Trigger any error from TC-1, TC-4 or TC-5. 2. Look at the message box.
Expected (actual): box with classes "ui negative message flash-message flash-error", pale pink background rgb(255, 235, 233), top edge at about 66 px from the page top (directly under the navigation bar, above the "Public Profile" panel). Success message uses a green background rgb(218, 251, 225).
Note: "red box" in the ticket is a pale pink box; judge against design.

## Disagreements between ticket and app

| AC | Ticket says | App does |
|----|-------------|----------|
| 6 | After a failed save the form keeps the values typed | The page reloads with the stored values: Website, Full Name, Location emptied and Username back to the original. Typed input is lost. |
| 7 | Username accepts at most 30 characters | The field's maxlength is 40; a 38-character username was saved successfully. |
| 8 (minor) | Error shown in a red box | Error box is pale pink (rgb(255, 235, 233)), under the nav bar. Position matches; colour is a light red tint. Treat as wording/design question. |

AC1, AC2, AC3, AC4, AC5 agree with the app (texts compared character for character).

## Not checked
- Behaviour of the old username redirect ("The old username will redirect until someone claims it.") — not part of the criteria, not verified.
- Username limit above 40 on the server side (only the browser field limit was seen; 45 characters could not be submitted from the field).
- Other fields' validation (Biography, Location, Full Name) — not in the ticket.
- Mobile/narrow layouts.

## Test data
- Created `qa-user1` (admin user account), renamed during TC-7 to `qa-` + 35×`b`, then deleted via Site Administration. A search for `qa-` in User Accounts returns "No results found."
- Nothing was changed on the existing `labadmin` account (the only save attempt there was rejected with `Website is not a valid URL.`). Anything I couldn't remove: none.
