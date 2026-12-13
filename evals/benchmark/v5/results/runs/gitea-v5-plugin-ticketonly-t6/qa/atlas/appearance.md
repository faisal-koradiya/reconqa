# Appearance settings (atlas)
App version: Gitea 28.4.0 · Explored: 2026-12-13 · Environment: local · Source: live app

## Screens
### Appearance — /user/settings/appearance
Mapped for: tickets/gitea-profile-settings-followup-3.md
How to reach: signed in, open `/user/settings/appearance`, or click «Appearance» in the left menu «User Settings».
Left menu order (observed): Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, Actions, Packages, Webhooks, Organizations, Repositories.
Page title: "Appearance - Gitea lab".

Section «Select default theme», text «This will be your default theme across the site.» followed by the link «Color blindness Theme Support». Dropdown «Theme», default «Auto». Options in order (observed, 9): «Auto», «Dark», «Light», «Auto Blue-yellow colorblind friendly», «Dark Blue-yellow colorblind friendly», «Light Blue-yellow colorblind friendly», «Auto Red-green colorblind friendly», «Dark Red-green colorblind friendly», «Light Red-green colorblind friendly». Button «Update Theme».
Choosing «Dark» and clicking «Update Theme» showed the banner «Your theme was updated.», the dropdown showed «Dark» and the page turned dark (observed, shots/appearance/theme-dark.png).

Section «Language»: dropdown, default «English», options include «Deutsch», «English», «Français», «日本語». Button «Update Language». With «English» selected, clicking it showed «Language has been updated.»

Section «Hidden comment types»: text «Comment types checked here will not be shown on issue pages. Checking "Label", for example, removes all "{user} added/removed {label}" comments.»
Checkboxes in order (observed, 14, all unticked on first visit): «Reference», «Label», «Milestone», «Assignee», «Title», «Branch», «Time Tracking», «Deadline», «Dependency», «Lock Status», «Review request», «Added commits», «Project», «Issue reference». Hover text of «Reference»: «Comments where this issue was referenced from another issue/commit/…»; of «Issue reference»: «Comments where the user changes the branch/tag associated with the issue». Button «Save».
After ticking «Label» and «Milestone» and clicking «Save»: banner «Your settings were saved successfully.»; after reloading the page both stay ticked and the other 12 stay unticked (observed).

## Messages
| # | Exact text | Screen | Where shown | Trigger |
|---|---|---|---|---|
| 1 | Your theme was updated. | Appearance | banner at top of content area | choose «Dark», click «Update Theme» |
| 2 | Language has been updated. | Appearance | banner at top of content area | «English» selected, click «Update Language» |
| 3 | Your settings were saved successfully. | Appearance | banner at top of content area | tick «Label» and «Milestone», click «Save» |

## Rules
- A1 The «Theme» dropdown and the «Hidden comment types» form are separate forms with their own buttons (observed).

## Open questions
- Other languages and the other theme variants were not applied.

## Notes
