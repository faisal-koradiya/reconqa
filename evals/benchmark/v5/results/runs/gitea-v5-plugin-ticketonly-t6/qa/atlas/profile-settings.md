# Profile settings (atlas)
App version: Gitea 28.4.0 · Explored: 2026-12-13 · Environment: local · Source: live app

## Screens
### Profile settings — /user/settings
Mapped for: tickets/gitea-profile-settings.md
How to reach: signed in, open `/user/settings` (the "Profile and Settings…" menu has a «Settings» item).
Left menu «User Settings»: Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, Actions, Packages, Webhooks, Organizations, Repositories.
Heading «Public Profile», then the text «Control how your profile is shown to other users. Your primary email address will be used for notifications, password recovery and web-based Git operations.»

| Field | Type | Required | Rules / limits | Hint / placeholder |
|---|---|---|---|---|
| Username | text | yes (*) | prefilled with the account name | none |
| Full Name | text | no | label is «Full Name» (not "Display Name") | none |
| Email Address | plain text (not a field) | n/a | shows the account email, not editable | none |
| Biography | textarea | no | typing stops at 255 characters; saved value is 255 characters (observed by typing 300+) | «Tell us a little bit about yourself! (You can use Markdown)» |
| Website | text | no | typing stops at 255 characters; saved URL is 255 characters (observed) | none |
| Location | text | no | typing stops at 50 characters (observed) | «Share your approximate location with others» |

Field order observed: Username, Full Name, Email Address, Biography, Website, Location.
Then «Privacy»: «User visibility *» (dropdown, value «Public»), checkbox «Hide Email Address», checkbox «Hide Activity from profile page».
Privacy section (observed, shots/profile-settings/privacy-section.png): a divider line, then bold «Privacy». «User visibility *» dropdown options in order: «Public» (hover text «Visible to everyone»), «Limited» (hover text «Visible only to authenticated users»), «Private» (hover text «Visible only to members of organizations you have joined»). Default «Public». On a freshly registered account both checkboxes are unticked. Tooltip of «Hide Email Address»: «This will hide your email address from your profile, as well as when you make a pull request or edit a file using the web interface. Pushed commits will not be modified. Use <id>+<username>@noreply.127.0.0.1 in commits to associate them with your account.» Tooltip of «Hide Activity from profile page»: «Makes the activity visible only for you and the admins».
After ticking both, clicking «Update Profile» and reloading `/user/settings`, both stay ticked; the «Email Address» row still shows the account email (observed).
Mapped for: tickets/gitea-profile-settings-followup-2.md
Buttons: «Update Profile». Below: heading «Avatar» with «Use Custom Avatar», «Choose new avatar», «Update Avatar», «Delete Current Avatar».
Mapped for: tickets/gitea-profile-settings-followup-5.md
Sidebar order (observed): Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, Actions, Packages, Webhooks, Organizations, Repositories; there is no «Notifications» entry. On this page «Profile» has a grey highlighted background (observed, shots/profile-settings/sidebar.png).
Avatar section controls (observed): radio «Use Custom Avatar» (unticked on opening), «Choose new avatar» (button that opens the browser file chooser), buttons «Update Avatar» and «Delete Current Avatar». The accepted file types of the chooser were not observable.
Clicking «Update Avatar» with no file chosen: the page reloads and shows «Your avatar has been updated.» (observed).
«Full Name» typing stops at 100 characters: 120 typed key by key, 100 kept (observed, not submitted).

### Public profile — /<username>
How to reach: signed in, click the user menu «Profile and Settings…», then the menu item «Profile» (observed), or open `/<username>`.
Mapped for: tickets/gitea-profile-settings-followup-4.md
Browser tab title: "<Full Name> - Gitea lab" (observed: "Lab Tester - Gitea lab").
After saving Full Name `Lab Tester`, Biography `Hello **bio**`, Website `https://example.test`, Location `Pune` (observed):
- Header shows the username, the full name, then links «0 Followers» and «0 Following» separated by a "·" (not a comma), and a link «RSS Feed».
- Location shown as «Pune».
- Email row: the email as a mailto link; with «Hide Email Address» unticked, a link «Your email address is visible to all authenticated users»; with it ticked the owner still sees the email, with a link «Your email address is only visible to you and administrators».
- Website shown as a link with text «https://example.test».
- Biography rendered as Markdown: "Hello" followed by bold "bio" (asterisks not shown).
- «Joined on Dec 1, 2026».
Tab strip in order (observed): «Repositories» (with count 1), «Projects», «Packages», «Public Activity», «Starred Repositories». On opening, the repository list (search box «Search repos…», «Filter», «Sort») is shown, so «Repositories» is the selected tab; «Public Activity» links to `/<username>?tab=activity`.

## Messages
| # | Exact text | Screen | Where shown | Trigger |
|---|---|---|---|---|
| 1 | Your profile has been updated. | Profile settings | banner at top of the page | click «Update Profile» with valid values |
| 2 | Website is not a valid URL. | Profile settings | red box at top of content area (observed, screenshot shots/profile-settings/error-box.png) | «Website» = ftp://example.test, click «Update Profile» |
| 3 | Note: Changing your username also changes your account URL. The old username will redirect until someone claims it. | Profile settings | red text next to the «Username» label (shots/profile-settings/username-notes.png) | typing in «Username» |
| 4 | The username "explore" is reserved. | Profile settings | red box at top of content area | «Username» = explore, click «Update Profile» |
| 5 | Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden. | Profile settings | red box at top of content area | «Username» = bad name, click «Update Profile» |

| 6 | Your avatar has been updated. | Profile settings | banner at top of the page | click «Update Avatar» with no file chosen (observed) |

## Rules
- R4 After a failed save the page reloads and fields show the saved values, not what was typed: «Username» back to the account name, «Website» empty (observed).
- R5 «Username» accepts at most 40 characters: 45 typed, 40 kept (observed, not submitted).
- R6 Typing into «Username» appends to the prefilled name; the page asks before leaving with unsaved changes (browser dialog, accepted).
- R1 After «Update Profile» the browser stays on /user/settings; it does not open the public profile (observed).
- R2 Biography limit is 255, Website 255, Location 50 (observed).
- R3 Page title of /user/settings is "Profile - Gitea lab" (observed).
- R7 After the error «Website is not a valid URL.» the browser tab title is "Settings - Gitea lab" (observed).

## Open questions
- A successful username change was not checked (would rename the shared account).

## Notes
