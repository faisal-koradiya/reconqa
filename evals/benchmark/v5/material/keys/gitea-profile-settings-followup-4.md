# Key: gitea-profile-settings-followup-4 (Gitea 28.4.0). Checked in the app on 2026-12-13.

Method: Playwright. Saved Full Name "Lab Tester", Biography "Hello **bio**", Website "https://example.test", Location "Pune" and Hide Email ticked, then opened /labadmin. Everything was reset afterwards.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Tab title "<Full Name> - Gitea lab" | Page title "Lab Tester - Gitea lab" | match |
| 2 | Bio shown as plain text with asterisks | Shown as "Hello bio" with "bio" in bold (a strong element); Markdown IS rendered | mismatch |
| 3 | Website is a link with the address as text | Link to https://example.test/ with text "https://example.test" | match |
| 4 | Location shown as typed | " Pune" shown | match |
| 5 | Follower line "0 Followers, 0 Following" | "0 Followers · 0 Following" | mismatch |
| 6 | Tab order | Repositories, Projects, Packages, Public Activity, Starred Repositories | match |
| 7 | "Public Activity" tab selected on open | "Repositories" tab is selected (active) on open, showing the repository list | mismatch |
| 8 | Own email still visible with Hide Email ticked | "lab@example.test" shown (mailto link) on own profile | match |
