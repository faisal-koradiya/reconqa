# Avatar section and settings menu

**User story:** As a user, I want a clear avatar section and a tidy settings menu so that I can find what to change quickly.

**Where:** User menu → Settings → Profile (`/user/settings`), "Avatar" section and the sidebar

## Acceptance criteria

1. The settings sidebar lists Profile, Account, Appearance, Notifications and Security in this order.
2. The "Profile" entry of the sidebar is highlighted as the active item on this page.
3. The Avatar section has the radio option "Use Custom Avatar", a file field labelled "Choose new avatar", and the buttons "Update Avatar" and "Delete Current Avatar".
4. Clicking "Update Avatar" without choosing a file shows an error asking you to choose a file and nothing is changed.
5. The Full Name field accepts at most 100 characters.
6. The Biography field shows the placeholder "Tell us a little bit about yourself! (You can use Markdown)".
7. After an error message from "Update Profile" (for example a Website of `ftp://example.test`), the browser tab title is still "Profile - Gitea lab".
8. The avatar file dialog is limited to PNG, JPEG, GIF and WebP images.
