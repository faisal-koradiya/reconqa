# Profile privacy options

**User story:** As a user, I want to control who sees my profile and email so that I only share what I choose.

**Where:** User menu → Settings → Profile (`/user/settings`), "Privacy" section

## Acceptance criteria

1. Below the Location field a divider and the heading "Privacy" start the privacy section.
2. The "User visibility" dropdown offers Public, Limited and Private in that order, and the default is Public.
3. Hovering "Limited" in the dropdown shows "Visible only to authenticated users"; hovering "Private" shows "Visible only to members of organizations you have joined".
4. "Hide Email Address" is ticked by default on a profile that was never changed.
5. The tooltip of "Hide Email Address" says that pushed commits will also be rewritten to use the noreply address.
6. The tooltip of "Hide Activity from profile page" says "Makes the activity visible only for you and the admins".
7. After ticking both checkboxes, clicking "Update Profile" and reloading the page, both checkboxes are still ticked.
8. After saving with "Hide Email Address" ticked, the Email Address row is no longer shown on this settings page.
