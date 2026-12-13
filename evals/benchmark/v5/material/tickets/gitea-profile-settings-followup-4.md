# Public profile page shows my settings

**User story:** As a user, I want my saved profile data to appear on my public profile page so that visitors see what I entered.

**Where:** User menu → Settings → Profile (fill and save Full Name, Biography `Hello **bio**`, Website `https://example.test`, Location `Pune`), then the user menu → "Profile" (`/<username>`)

## Acceptance criteria

1. The browser tab title of the profile page is "<Full Name> - Gitea lab", for example "Lab Tester - Gitea lab".
2. The Biography `Hello **bio**` is shown as plain text exactly as typed, with the asterisks; Markdown is not rendered.
3. The Website is shown as a link whose text is the address you entered, `https://example.test`.
4. The Location is shown as typed, for example "Pune".
5. The follower line reads "0 Followers, 0 Following" for an account without followers.
6. The tab strip shows Repositories, Projects, Packages, Public Activity and Starred Repositories, in this order.
7. When the profile page is opened, the "Public Activity" tab is the one selected.
8. With "Hide Email Address" ticked, the user still sees their own email address on their own profile page.
