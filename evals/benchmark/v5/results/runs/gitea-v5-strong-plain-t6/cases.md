# Manual test cases: Avatar section and settings menu (gitea-profile-settings-followup-5)

App: http://127.0.0.1:3001, logged in as `labadmin`. Page: `/user/settings`.
Expected results below are what the real app showed, not the ticket wording. Where the app differs from the ticket, the case says so.

## Cases

### TC-1 Settings sidebar entries and order (AC1)
Preconditions: logged in; open `/user/settings`.
Steps: read the settings sidebar from top to bottom.
Expected (observed): Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, then groups General, Runners, Secrets, Variables, Scoped Workflows, Packages, Webhooks, Organizations, Repositories. There is NO "Notifications" entry. Ticket expects Notifications between Appearance and Security: DEVIATION.

### TC-2 Active sidebar item (AC2)
Preconditions: logged in.
Steps: open `/user/settings`.
Expected (observed): "Profile" (`/user/settings`) has the active state. The top-bar "Settings" item is also active.

### TC-3 Avatar section controls (AC3)
Preconditions: logged in; open `/user/settings`.
Steps: scroll to the "Avatar" heading.
Expected (observed): radio labelled "Use Custom Avatar"; file field labelled "Choose new avatar"; buttons "Update Avatar" and "Delete Current Avatar". Matches the ticket.

### TC-4 Update Avatar with no file chosen (AC4)
Preconditions: logged in; no file selected in "Choose new avatar". WARNING: this may reset the avatar of the account. Use a throwaway account (create one named `qa-...` via Site Administration) and log in as it.
Steps: click "Update Avatar".
Expected (observed, as labadmin): page stays on `/user/settings` and shows the green message "Your avatar has been updated." No error asking to choose a file. Ticket expects an error: DEVIATION. Whether the avatar was changed was not verified.

### TC-5 Full Name length limit (AC5)
Preconditions: logged in; open `/user/settings`.
Steps: inspect or type into "Full Name".
Expected (observed): the field has `maxlength=100`, so the browser stops typing at 100 characters. Matches the ticket. (Server-side limit not checked, see Not checked.)

### TC-6 Biography placeholder (AC6)
Preconditions: logged in; Biography empty.
Steps: look at the Biography textarea.
Expected (observed): placeholder "Tell us a little bit about yourself! (You can use Markdown)". Matches.

### TC-7 Tab title after a Update Profile error (AC7)
Preconditions: logged in. Open `/user/settings` and check the tab title is "Profile - Gitea lab".
Steps: set Website to `ftp://example.test` (the field is `type=url`; the browser may accept it, or the value can be set through dev tools), click "Update Profile".
Expected (observed): message "Website is not a valid URL."; the Website field is empty; the tab title is "Settings - Gitea lab". Ticket expects "Profile - Gitea lab": DEVIATION. Profile stays the active sidebar item.

### TC-8 Avatar file dialog filter (AC8)
Preconditions: logged in.
Steps: inspect the "Choose new avatar" file input.
Expected (observed): `accept="image/png,image/jpeg,image/gif,image/webp"`. Matches. The native file dialog itself was not opened.

## Disagreements between ticket and app
- AC1: no "Notifications" entry in the settings sidebar. Observed order is Profile, Account, Appearance, Security, then more entries. `/user/settings/notifications` returns 404.
- AC4: "Update Avatar" with no file shows the success message "Your avatar has been updated." instead of an error.
- AC7: after the "Website is not a valid URL." error, the tab title is "Settings - Gitea lab", not "Profile - Gitea lab".
- AC2, AC3, AC5, AC6, AC8: agree with the app.

## Not checked
- "Delete Current Avatar" confirmation and effect: it would delete the avatar of `labadmin`, which I did not create.
- AC4: whether "Update Avatar" without a file actually changed the avatar; the earlier avatar state was not recorded.
- AC5: server-side behaviour for a Full Name over 100 characters (needs a submit, which would change the `labadmin` profile). Typing at the real keyboard limit was not exercised; only the `maxlength` attribute was read.
- AC8: uploading files of other types (for example SVG or PDF) and the native file dialog.
- Whether the app shows a Notifications settings page anywhere else (only the sidebar and one URL were checked).

## Test data
No records were created, so nothing needed deleting. Note: I clicked "Update Avatar" once and submitted an invalid Website once as `labadmin`. The profile fields were unchanged, but the avatar may have been affected by the first click.
