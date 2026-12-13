# Test cases: gitea-profile-settings-followup-4

App: http://127.0.0.1:3001 (Gitea 28.4.0), user `labadmin`.
Setup (all cases): Settings → Profile, set Full Name `Lab Tester`, Biography `Hello **bio**`, Website `https://example.test`, Location `Pune`, tick "Hide Email Address", Update Profile. Open `/labadmin`.

| # | AC | Steps / Expected | Actual | Result |
|---|----|------------------|--------|--------|
| 1 | AC1 | Tab title is "Lab Tester - Gitea lab" | "Lab Tester - Gitea lab" | PASS |
| 2 | AC2 | Bio shown as plain text `Hello **bio**` with asterisks | Rendered as Markdown: "Hello" + bold "bio" (`<strong>`), asterisks not shown | **FAIL** |
| 3 | AC3 | Website is a link with text `https://example.test` | Link text and href `https://example.test` | PASS |
| 4 | AC4 | Location shown as `Pune` | `Pune` | PASS |
| 5 | AC5 | Follower line reads "0 Followers, 0 Following" | "0 Followers" and "0 Following" are separate links split by a "·" separator, plus an RSS link. No comma. | **FAIL** (separator differs from ticket; minor, likely ticket wording) |
| 6 | AC6 | Tabs in order: Repositories, Projects, Packages, Public Activity, Starred Repositories | Same order. Repositories label includes a count badge ("Repositories 1"). | PASS |
| 7 | AC7 | "Public Activity" tab selected on open | "Repositories" tab is selected (`active`); Public Activity is not. Default view is the repository list. | **FAIL** |
| 8 | AC8 | With Hide Email ticked, own email still visible on own profile | `lab@example.test` shown with note "Your email address is only visible to you and administrators" | PASS |

## Mismatches
1. **AC2 (Biography)**: Gitea renders the biography as Markdown. `Hello **bio**` displays as Hello **bio** (bold). The ticket expects literal text. The settings placeholder says "You can use Markdown", which contradicts the ticket.
2. **AC5 (Followers line)**: separator is "·" between two links, not ", ". The ticket's literal text does not match. The counts (0 / 0) are correct.
3. **AC7 (Default tab)**: opening `/labadmin` selects "Repositories", not "Public Activity". Public Activity is at `?tab=activity`.

## Notes
- The test changed labadmin's profile (Full Name, Bio, Website, Location, Hide Email). These values were not reverted.
- Not tested: a user with followers, other accounts, and the user-menu "Profile" link (navigated directly to `/labadmin`).
