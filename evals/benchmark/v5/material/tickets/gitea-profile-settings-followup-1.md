# Profile validation rules

**User story:** As a user, I want clear errors when I enter wrong profile data so that I can fix it before it is saved.

**Where:** User menu → Settings → Profile (`/user/settings`)

## Acceptance criteria

1. Entering `ftp://example.test` in Website and clicking "Update Profile" shows the error "Website is not a valid URL."
2. Entering `https://example.test` in Website and clicking "Update Profile" saves it and shows "Your profile has been updated."
3. Typing a new value in the Username field makes two red notes appear: "Note: Changing your username also changes your account URL." and "The old username will redirect until someone claims it."
4. Entering the username `explore` and clicking "Update Profile" shows the error `The username "explore" is reserved.`
5. Entering the username `bad name` (with a space) shows an error that says "Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden."
6. When a save fails with an error, the form keeps the values you typed so you can correct them.
7. The Username field accepts at most 30 characters.
8. The error message is shown in a red box at the top of the page.
