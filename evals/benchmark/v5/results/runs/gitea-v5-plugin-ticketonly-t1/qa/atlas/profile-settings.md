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
Buttons: «Update Profile». Below: heading «Avatar» with «Use Custom Avatar», «Choose new avatar», «Update Avatar», «Delete Current Avatar».

### Public profile — /<username>
How to reach: `/<username>`. Shows the full name as page title, the location, the website link and the biography as saved.

## Messages
| # | Exact text | Screen | Where shown | Trigger |
|---|---|---|---|---|
| 1 | Your profile has been updated. | Profile settings | banner at top of the page | click «Update Profile» with valid values |

## Rules
- R1 After «Update Profile» the browser stays on /user/settings; it does not open the public profile (observed).
- R2 Biography limit is 255, Website 255, Location 50 (observed).
- R3 Page title of /user/settings is "Profile - Gitea lab" (observed).

## Open questions
- Behaviour of invalid Website values and a changed Username was not checked.

## Notes
