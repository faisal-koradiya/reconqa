# Edit my public profile

**User story:** As a signed-in user, I want to edit how my profile is described so that other people see correct information about me.

**Where:** User menu → Settings → Profile (`/user/settings`)

## Acceptance criteria

1. The page shows the heading "Public Profile" followed by the text "Control how your profile is shown to other users. Your primary email address will be used for notifications, password recovery and web-based Git operations."
2. The profile form lists these fields in this order: Username, Full Name, Email Address, Biography, Website, Location.
3. The Email Address is shown as plain text and cannot be edited on this page.
4. The Biography field accepts up to 500 characters; typing or pasting more than that is not possible.
5. The Location field accepts up to 50 characters and shows the placeholder "Share your approximate location with others".
6. The Full Name field is labelled "Display Name".
7. After a valid change, clicking "Update Profile" shows the message "Your profile has been updated." and opens the user's public profile page.
8. The Website field accepts up to 255 characters.
