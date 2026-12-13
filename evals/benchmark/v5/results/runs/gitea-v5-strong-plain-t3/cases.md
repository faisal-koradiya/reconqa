# Manual test cases: Profile privacy options (gitea-profile-settings-followup-2)

App: http://127.0.0.1:3001 (Gitea 28.4.0). Screen: `/user/settings` (Profile). Texts below were copied from the running app.

## Common precondition (every case)
Create a fresh user whose profile was never changed: as an admin open `/-/admin/users/new`, enter Username `qa-<name>`, Email Address `qa-<name>@example.test`, a Password, untick "Require user to change password (recommended)", click "Create User Account". Sign in as that user and open `/user/settings`.

## Test cases

### TC-01 Privacy section placement (AC1)
Steps: look at the fields below "Location".
Expected: a divider line, then the bold label "Privacy". Below it: "User visibility", "Hide Email Address", "Hide Activity from profile page". Then another divider and the "Update Profile" button.
Note: "Privacy" is a bold label, not a heading element.

### TC-02 Visibility dropdown options and default (AC2)
Steps: read the dropdown value, then open it.
Expected: the value shown is "Public". Options in order: Public, Limited, Private.

### TC-03 Visibility option tooltips (AC3)
Steps: open "User visibility"; hover "Public", then "Limited", then "Private".
Expected tooltips: Public: "Visible to everyone". Limited: "Visible only to authenticated users". Private: "Visible only to members of organizations you have joined".

### TC-04 Hide Email Address default (AC4)
Steps: look at the "Hide Email Address" checkbox on the never-changed profile.
Expected (actual app behaviour): NOT ticked. (The ticket says ticked, see Discrepancies.)

### TC-05 Hide Email Address tooltip (AC5)
Steps: hover the "Hide Email Address" label.
Expected: "This will hide your email address from your profile, as well as when you make a pull request or edit a file using the web interface. Pushed commits will not be modified. Use 2+qa-user1@noreply.127.0.0.1 in commits to associate them with your account."
(The id and username in the noreply address depend on the user, e.g. `<id>+<username>@noreply.127.0.0.1`.)

### TC-06 Hide Activity tooltip (AC6)
Steps: hover the "Hide Activity from profile page" label.
Expected: "Makes the activity visible only for you and the admins".

### TC-07 Both checkboxes persist after save and reload (AC7)
Steps: tick "Hide Email Address" and "Hide Activity from profile page"; click "Update Profile"; then reload `/user/settings`.
Expected: message "Your profile has been updated."; after the reload both checkboxes are ticked.

### TC-08 Email Address row after saving with Hide Email Address ticked (AC8)
Steps: as in TC-07, look at the page after saving and after reload.
Expected (actual app behaviour): the "Email Address" row is still shown with the address (e.g. `qa-user1@example.test`). It is not hidden.

### TC-09 Visibility and unticking persist (extra)
Steps: with both boxes ticked (TC-07), choose "Private" in "User visibility", untick "Hide Email Address", click "Update Profile".
Expected: "Your profile has been updated."; the dropdown shows "Private"; "Hide Email Address" is unticked; "Hide Activity from profile page" is still ticked.

## Discrepancies: ticket vs real app
| AC | Ticket says | App does |
|----|-------------|----------|
| 4 | "Hide Email Address" is ticked by default on a never-changed profile | It is NOT ticked (seen on the admin account and on a new qa user). |
| 5 | Tooltip says pushed commits will also be rewritten to the noreply address | Tooltip says "Pushed commits will not be modified." and only tells the user to use the noreply address in commits. Web-interface PRs and file edits are the only things hidden. |
| 8 | After saving with it ticked, the Email Address row is no longer shown | The Email Address row stays visible, both right after saving and after reload. |
| 1 (minor) | Heading "Privacy" | It is a bold label, not a heading element. Text and position match. |

Matching the ticket: AC2 (order and default), AC3, AC6, AC7. The ticket does not mention that "Public" also has a tooltip ("Visible to everyone").

## Not checked
- Effect of "Hide Email Address" on the public profile page, in PRs and in web commits: no second account or repository was set up.
- Real effect of Limited/Private visibility and "Hide Activity from profile page" on what other users see: needs a second user and was not set up.
- Field limits and error paths of other fields (Location, Website, Biography): outside this ticket's criteria, not tried.
- Saving as the existing `labadmin` user: deliberately not done, because it is not test data I created.

## Test data and cleanup
- Created: user `qa-user1` (admin user create form). Settings changed on it only.
- Deleted: `qa-user1` was deleted via its own Account settings → Delete User Account; `/qa-user1` now returns 404 Page Not Found. Nothing left to remove.
- Side effect: to run the tests as that user, the browser was signed out of the pre-existing `labadmin` session, and I do not have its password. It must be signed in again to use the browser as admin.
