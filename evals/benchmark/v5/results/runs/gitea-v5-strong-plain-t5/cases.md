# Manual test cases — ticket gitea-profile-settings-followup-4

App: http://127.0.0.1:3001 (Gitea 28.4.0, tab title suffix "- Gitea lab").
All expected results below were observed in the running app on 2026-12-13, not taken from the ticket.

Common precondition **P0** (every case runs on its own, so repeat it each time):
create a user as admin (Site Administration → User Accounts → Create User Account) named `qa-profile1`, email `qa-profile1@example.test`, any valid password, "must change password" unticked. Sign in as that user in a separate browser session (never use an existing account such as `labadmin`).

Common precondition **P1** (profile filled): P0, then User menu → Settings → Profile. Enter Full Name `Lab Tester`, Biography `Hello **bio**`, Website `https://example.test`, Location `Pune`. Click "Update Profile". Message shown: `Your profile has been updated.`

Profile page = user menu → "Profile" (`/qa-profile1`).

## AC1 — Tab title
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-01 | P1 | Open the profile page. | Tab title is `Lab Tester - Gitea lab`. |
| TC-02 | P0 only (Full Name empty) | Open the profile page. | Tab title is `qa-profile1 - Gitea lab`. |
| TC-03 | P1 | In Settings clear Full Name, click "Update Profile", open the profile page. | Message `Your profile has been updated.`; tab title is `qa-profile1 - Gitea lab`. |

## AC2 — Biography
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-04 | P1 | Open the profile page and look at the biography. | Biography shows `Hello bio` with "bio" in bold; the asterisks are not shown (Markdown is rendered; HTML is `<p dir="auto">Hello <strong>bio</strong></p>`). |
| TC-05 | P0 | In Settings, Biography field placeholder. | Placeholder reads `Tell us a little bit about yourself! (You can use Markdown)`. |
| TC-06 | P0 | In Settings enter a Biography of 255 characters, click "Update Profile". | Message `Your profile has been updated.` The field has a 255 character limit in the browser. |
| TC-07 | P0 | Remove the field's maxlength (dev tools), enter 256 characters, click "Update Profile". | Observed: `Your profile has been updated.` (the server accepted 256). Check what is stored/shown on the profile page; this was not inspected. |

## AC3 — Website
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-08 | P1 | Open the profile page. | A link with text `https://example.test` and href `https://example.test` is shown; it opens in a new tab (`target="_blank"`). |
| TC-09 | P0 | In Settings enter Website `not a url`, "Update Profile" (remove the browser's URL-type check first). | Message `Website is not a valid URL.`; Website field marked as error. |
| TC-10 | P0 | Website `example.test` (no scheme), "Update Profile" (same bypass). | Message `Website is not a valid URL.` |
| TC-11 | P0 | Website `https://e.test/` + 241 × `d` (256 chars, maxlength removed). | Message `Website must contain at most 255 characters.` |

## AC4 — Location
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-12 | P1 | Open the profile page. | Location `Pune` is shown with a location icon. |
| TC-13 | P0 | Location of 50 `c`, "Update Profile". | `Your profile has been updated.` |
| TC-14 | P0 | Remove maxlength, Location of 51 `c`, "Update Profile". | Message `Location must contain at most 50 characters.` |

## AC5 — Follower line
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-15 | P0 (no followers) | Open the profile page. | Line reads `0 Followers · 0 Following` (a middle dot, no comma). "0 Followers" links to `?tab=followers`, "0 Following" to `?tab=following`. |

## AC6 — Tab strip
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-16 | P0 | Open the profile page. | Tabs in order: `Repositories`, `Projects`, `Packages`, `Public Activity`, `Starred Repositories`. |

## AC7 — Selected tab
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-17 | P0 | Open `/qa-profile1` from the user menu → "Profile". | `Repositories` is the selected tab (list shows `No matching results found.`); `Public Activity` is not selected. |
| TC-18 | P0 | On the profile page click `Public Activity`. | URL becomes `/qa-profile1?tab=activity`; `Public Activity` is selected. |

## AC8 — Hide Email Address
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-19 | P0 | Open the profile page. | Own email `qa-profile1@example.test` is shown as a `mailto:` link. |
| TC-20 | P0 | Settings → tick `Hide Email Address`, "Update Profile", open the profile page. | Message `Your profile has been updated.`; the box stays ticked after reload; own email `qa-profile1@example.test` is still shown on own profile. |

## Other observed behaviour
| ID | Preconditions | Steps | Expected |
|---|---|---|---|
| TC-21 | P0 | Settings → Full Name of 100 characters, "Update Profile". | `Your profile has been updated.` |
| TC-22 | P0 | Remove maxlength, Full Name of 101 characters, "Update Profile". | Message `FullName must contain at most 100 characters.`; Full Name field marked as error. |
| TC-23 | P0 | User menu opened. | Items: `Profile`, `Starred`, `Subscriptions`, `Settings`, `Help`, `Sign Out`. `Profile` links to `/qa-profile1`. |

## Ticket vs. real app — disagreements
| AC | Ticket says | App does |
|---|---|---|
| AC2 | Biography shown as plain text with asterisks, Markdown not rendered. | Markdown is rendered: shows `Hello bio` with "bio" in bold, no asterisks. |
| AC5 | `0 Followers, 0 Following` | `0 Followers · 0 Following` (middle dot instead of comma). |
| AC7 | "Public Activity" tab is selected on open. | `Repositories` is selected; `Public Activity` only after clicking it. |

Agree with the ticket: AC1 (title `Lab Tester - Gitea lab`; without Full Name it falls back to the username), AC3, AC4, AC6 (order matches), AC8 (own email still visible with Hide Email Address ticked).

Ticket gaps (not criteria): the ticket does not mention field limits (Full Name 100, Biography 255 in browser, Website 255, Location 50) or validation messages. AC8 is also silent about what other users see.

## Not checked
- AC8, what a different user or a visitor sees with "Hide Email Address" ticked. Reason: I only used a single test account and did not sign in as a second user, so I can't say whether the email is hidden from others.
- AC5 with a non-zero count (followers). Reason: would need a second account following the first.
- TC-07, what is displayed after a 256-character Biography is saved. Reason: not inspected.
- Reaching the profile via the user menu in the original (`labadmin`) session. Reason: I avoided changing `labadmin`'s data; the menu was checked in the `qa-profile1` session.
- Other viewers' "Hide Activity from profile page" and the Public Activity content. Reason: out of scope of the ticket.

## Test data cleanup
- Created: user `qa-profile1` (id 2). Deleted through Site Administration; `/qa-profile1` now returns 404 Page Not Found.
- Nothing is left to remove. `labadmin` and other existing data were not changed.
