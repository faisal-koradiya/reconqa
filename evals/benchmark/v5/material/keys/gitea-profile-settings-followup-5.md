# Key: gitea-profile-settings-followup-5 (Gitea 28.4.0). Checked in the app on 2026-12-13.

Method: Playwright on /user/settings. The file type limit was read from the file input's accept attribute (image/png,image/jpeg,image/gif,image/webp).

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Sidebar includes Notifications after Appearance | Sidebar: Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, ... No "Notifications" entry exists | mismatch |
| 2 | Profile highlighted as active | "Profile" is the active (highlighted) entry | match |
| 3 | Avatar section controls | Radio "Use Custom Avatar"; field "Choose new avatar"; buttons "Update Avatar" and "Delete Current Avatar" | match |
| 4 | Update Avatar without a file shows an error | Clicking "Update Avatar" with no file shows "Your avatar has been updated." (green success message), no error | mismatch |
| 5 | Full Name max 100 characters | Pasted 150, field kept 100 | match |
| 6 | Biography placeholder | "Tell us a little bit about yourself! (You can use Markdown)" | match |
| 7 | Tab title unchanged after an error | After the error "Website is not a valid URL." the tab title is "Settings - Gitea lab" | mismatch |
| 8 | File types PNG, JPEG, GIF, WebP | accept = image/png,image/jpeg,image/gif,image/webp | match |
