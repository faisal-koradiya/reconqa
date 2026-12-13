# Test cases: Profile privacy options (gitea-profile-settings-followup-2)

App: http://127.0.0.1:3001/user/settings (user `labadmin`). Checked against the rendered DOM and a form POST, not by visual hover.

## Test cases

| ID | AC | Steps | Expected | Result |
|----|----|-------|----------|--------|
| TC1 | 1 | Open `/user/settings`, look below Location | Divider, then heading "Privacy" | PASS |
| TC2 | 2 | Open the "User visibility" dropdown | Options Public, Limited, Private in that order; Public selected | PASS (hidden value `0` = Public) |
| TC3 | 3 | Hover "Limited" and "Private" | Limited: "Visible only to authenticated users"; Private: "Visible only to members of organizations you have joined" | PASS (`data-tooltip-content` text matches; real hover not exercised) |
| TC4 | 4 | Open settings on a never-changed profile | "Hide Email Address" ticked | **FAIL**, unticked |
| TC5 | 5 | Hover the "Hide Email Address" label | Tooltip says pushed commits will also be rewritten to use the noreply address | **FAIL**, tooltip says the opposite |
| TC6 | 6 | Hover "Hide Activity from profile page" | "Makes the activity visible only for you and the admins" | PASS |
| TC7 | 7 | Tick both boxes, click Update Profile, reload | Both still ticked | PASS (checked via POST then re-fetch) |
| TC8 | 8 | Save with "Hide Email Address" ticked, reload | Email Address row no longer shown | **FAIL**, row still shown |

## Mismatches

1. **AC4**: `keep_email_private` is unchecked by default (`<input name="keep_email_private" type="checkbox">` has no `checked`). The ticket expects it ticked.
2. **AC5**: The tooltip reads "This will hide your email address from your profile, as well as when you make a pull request or edit a file using the web interface. **Pushed commits will not be modified.** Use 1+labadmin@noreply.127.0.0.1 in commits to associate them with your account." The ticket expects it to say pushed commits will also be rewritten to the noreply address.
3. **AC8**: With Hide Email Address saved as ticked, the settings page still shows `<p id="signed-user-email">lab@example.test</p>` in the Email Address row.

## Notes

- Ticket and app differ on AC4, AC5 and AC8. I did not decide which is correct, so confirm whether the ticket or the app is the intended behaviour.
- Testing changed the profile and I reset both checkboxes afterwards. Final state: both unticked, as at the start.
- I did not test the visibility save (Limited/Private), since the ticket has no criterion for it.
