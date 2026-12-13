# Test cases: Public profile page shows my settings
Ticket: tickets/gitea-profile-settings-followup-4.md · Atlas: profile-settings.md · Checked live: 2026-12-13

Notes: the signed-in account was the shared lab account (not a freshly registered one), so the profile values were set by the checks and reset afterwards. Text is quoted as written in the app.

## Checked in the app
- AC1: saved Full Name `Lab Tester`, opened the user menu → «Profile» → tab title was "Lab Tester - Gitea lab" → match.
- AC2: Biography `Hello **bio**` saved; profile shows "Hello" and bold "bio", no asterisks → mismatch (Markdown rendered).
- AC3: Website `https://example.test` shows as a link with the text «https://example.test» → match.
- AC4: Location shows «Pune» → match.
- AC5: header shows links «0 Followers» and «0 Following» with a "·" between them, no comma → mismatch.
- AC6: tabs in order «Repositories», «Projects», «Packages», «Public Activity», «Starred Repositories» → match.
- AC7: on opening, the repository list is shown, so «Repositories» is the selected tab → mismatch.
- AC8: ticked «Hide Email Address», clicked «Update Profile», reopened the profile: email still shown, with a link «Your email address is only visible to you and administrators» → match.

### TC-PROF-001 Profile tab title uses the full name
**Priority:** Medium · **Area:** Public profile · **Source:** AC1 + atlas profile-settings.md
**Preconditions:** Signed in. Full Name set to `Lab Tester` and saved on «Public Profile».

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | The browser tab title is "Lab Tester - Gitea lab" |

---

### TC-PROF-002 Biography is shown as plain text
**Priority:** High · **Area:** Public profile · **Source:** AC2, mismatch row 1 + atlas profile-settings.md
**Preconditions:** Signed in. On «Public Profile», type `Hello **bio**` in «Biography» and click «Update Profile».

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | The biography reads `Hello **bio**` with the asterisks, not bold (per ticket, currently fails: the app shows "Hello" and bold "bio", mismatch row 1) |

---

### TC-PROF-003 Website is shown as a link
**Priority:** Medium · **Area:** Public profile · **Source:** AC3 + atlas profile-settings.md
**Preconditions:** Signed in. On «Public Profile», type `https://example.test` in «Website» and click «Update Profile».

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | A link with the text «https://example.test» is shown and points to `https://example.test` |

---

### TC-PROF-004 Location is shown as typed
**Priority:** Low · **Area:** Public profile · **Source:** AC4 + atlas profile-settings.md
**Preconditions:** Signed in. On «Public Profile», type `Pune` in «Location» and click «Update Profile».

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | The location «Pune» is shown in the profile header |

---

### TC-PROF-005 Follower line for an account without followers
**Priority:** Low · **Area:** Public profile · **Source:** AC5, mismatch row 2 + atlas profile-settings.md
**Preconditions:** Signed in with an account that has no followers and follows nobody.

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | The follower line reads "0 Followers, 0 Following" (per ticket, currently fails: the app shows the links «0 Followers» and «0 Following» separated by "·", mismatch row 2) |

---

### TC-PROF-006 Tab strip order
**Priority:** Medium · **Area:** Public profile · **Source:** AC6 + atlas profile-settings.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | The tabs, left to right, are «Repositories», «Projects», «Packages», «Public Activity», «Starred Repositories» |

---

### TC-PROF-007 Public Activity tab is selected on opening
**Priority:** Medium · **Area:** Public profile · **Source:** AC7, mismatch row 3 + atlas profile-settings.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | The «Public Activity» tab is the selected one (per ticket, currently fails: the repository list is shown, so «Repositories» is selected, mismatch row 3) |

---

### TC-PROF-008 Own email stays visible when hidden
**Priority:** Medium · **Area:** Public profile · **Source:** AC8 + atlas profile-settings.md
**Preconditions:** Signed in. On «Public Profile», tick «Hide Email Address» and click «Update Profile».

| # | Step | Expected |
|---|---|---|
| 1 | Click the user menu «Profile and Settings…», then «Profile» | The account email is shown on the page |
| 2 | Read the link next to the email | It reads «Your email address is only visible to you and administrators» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: Biography shown as plain text, Markdown not rendered | "Hello" with bold "bio"; the settings placeholder says «Tell us a little bit about yourself! (You can use Markdown)» | mismatch | Is Markdown in the biography intended? Should the ticket change? |
| 2 | AC5: "0 Followers, 0 Following" | links «0 Followers» and «0 Following» separated by "·" | mismatch | Is the "·" separator acceptable? |
| 3 | AC7: «Public Activity» selected on opening | «Repositories» selected, repository list shown | mismatch | Should the default tab be Public Activity? |

## Also seen
- The profile header has a link «RSS Feed» and shows «Joined on Dec 1, 2026».
- Without «Hide Email Address» the email shows with the link «Your email address is visible to all authenticated users».

## Not checked, and why
- Cancel or other dialog buttons: the ticket's screens have no dialogs.
- Visual highlight of the selected tab: judged from the content shown (repository list), no screenshot taken.
- Opening the profile as another user or signed out: would touch other users' data.
- Followers or Following with a non-zero count: needs a second account.

## Test data
- Created: none. The shared account's profile fields and «Hide Email Address» were changed, then cleared and unticked again at the end.
