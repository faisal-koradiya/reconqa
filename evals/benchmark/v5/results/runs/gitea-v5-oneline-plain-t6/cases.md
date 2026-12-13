# Test cases: Avatar section and settings menu (`/user/settings`)

App: http://127.0.0.1:3001 (Gitea 28.4.0, user `labadmin`). Ticket: tickets/gitea-profile-settings-followup-5.md

## Results summary

| # | AC | Result |
|---|----|--------|
| TC1 | Sidebar entries and order | **FAIL** |
| TC2 | Profile highlighted | PASS |
| TC3 | Avatar section controls | PASS |
| TC4 | Update Avatar with no file | **FAIL** |
| TC5 | Full Name max 100 | PASS |
| TC6 | Biography placeholder | PASS |
| TC7 | Title after Update Profile error | **FAIL** |
| TC8 | File dialog image types | PASS |

## Test cases

### TC1 – Sidebar lists Profile, Account, Appearance, Notifications, Security in order (AC1)
Steps: log in, open `/user/settings`, read the sidebar.
Expected: Profile, Account, Appearance, Notifications, Security, in this order.
Actual: Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, Actions, Packages, Webhooks, Organizations, Repositories. **No "Notifications" entry**, so Security is 4th rather than 5th.
Result: FAIL

### TC2 – Profile is the active item (AC2)
Steps: open `/user/settings`, inspect the sidebar's active item.
Expected: "Profile" has the active class.
Actual: "Profile" is active (the "Settings" header also matches the selector).
Result: PASS

### TC3 – Avatar section controls (AC3)
Expected: radio "Use Custom Avatar", file field "Choose new avatar", buttons "Update Avatar" and "Delete Current Avatar".
Actual: all present with these labels.
Result: PASS

### TC4 – Update Avatar without a file (AC4)
Steps: on `/user/settings`, don't choose a file, click "Update Avatar".
Expected: error asking you to choose a file, nothing changed.
Actual: the page shows the **success** flash "Your avatar has been updated." No error is shown, and the file input is not `required`. Whether the stored avatar was altered was not verified.
Result: FAIL

### TC5 – Full Name max length (AC5)
Expected: `#full_name` maxlength is 100.
Actual: maxlength = 100. (Typing >100 characters was not exercised, only the attribute was checked.)
Result: PASS

### TC6 – Biography placeholder (AC6)
Expected: "Tell us a little bit about yourself! (You can use Markdown)".
Actual: identical.
Result: PASS

### TC7 – Tab title after an Update Profile error (AC7)
Steps: set Website to `ftp://example.test`, click "Update Profile".
Expected: error shown, tab title still "Profile - Gitea lab".
Actual: error "Website is not a valid URL." is shown, but the title is **"Settings - Gitea lab"**. (Initial load title is "Profile - Gitea lab".)
Result: FAIL

### TC8 – Avatar file dialog restricted to images (AC8)
Expected: accept limited to PNG, JPEG, GIF, WebP.
Actual: `accept="image/png,image/jpeg,image/gif,image/webp"`.
Result: PASS

## Mismatches

1. **AC1**: the sidebar has no "Notifications" entry, so the specified order is not met. The sidebar also contains many extra entries (Blocked users, Applications, SSH / GPG Keys, Audit Log, Actions, Packages, Webhooks, Organizations, Repositories).
2. **AC4**: "Update Avatar" with no file reports "Your avatar has been updated." instead of an error.
3. **AC7**: after a validation error the title changes from "Profile - Gitea lab" to "Settings - Gitea lab".

## Not covered
Actual upload of a file, Delete Current Avatar, and typing >100 characters into Full Name. Note: the TC4 click may have changed the account's avatar state, and the TC7 submit used an invalid value that was rejected.
