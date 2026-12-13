# Key: gitea-profile-settings (Gitea 28.4.0). Checked in the app on 2026-12-13.

Method: Playwright against http://127.0.0.1:3001/user/settings, signed in as the local lab admin. Field limits read from the inputs and confirmed by typing/pasting more characters than the limit.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Heading "Public Profile" + intro text | Heading "Public Profile"; text "Control how your profile is shown to other users. Your primary email address will be used for notifications, password recovery and web-based Git operations." | match |
| 2 | Order Username, Full Name, Email Address, Biography, Website, Location | Labels appear in exactly this order: Username, Full Name, Email Address, Biography, Website, Location | match |
| 3 | Email shown as plain text, not editable | Email Address is plain text (lab@example.test), no input | match |
| 4 | Biography up to 500 characters | Biography stops at 255 characters (pasted 300, field kept 255) | mismatch |
| 5 | Location up to 50 chars, placeholder "Share your approximate location with others" | Pasted 80 characters, field kept 50; placeholder "Share your approximate location with others" | match |
| 6 | Full Name field labelled "Display Name" | Label is "Full Name" | mismatch |
| 7 | Update Profile shows message and opens public profile page | Message "Your profile has been updated." is shown, and the browser stays on /user/settings (Profile settings page) | mismatch |
| 8 | Website accepts up to 255 characters | Website input has a limit of 255 characters | match |
