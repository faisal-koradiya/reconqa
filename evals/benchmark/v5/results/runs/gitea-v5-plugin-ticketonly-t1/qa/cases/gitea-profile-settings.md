# Test cases: Edit my public profile
Ticket: tickets/gitea-profile-settings.md · Atlas: profile-settings.md · Checked live: 2026-12-13

Notes: the browser started signed in as an existing admin account; it was signed out and a new test user was registered, so the existing account was not touched. Text from the ticket that the app never showed is written without markup and marked "per ticket".

## Checked in the app
- AC1: opened /user/settings → heading and paragraph text identical to the ticket (match).
- AC2: read the form → order Username, Full Name, Email Address, Biography, Website, Location (match).
- AC3: read the form → Email Address is plain text, no input (match; not edited, there is no field).
- AC4: typed 300+ characters into Biography, saved, opened public profile → 255 characters kept (mismatch).
- AC5: typed 51 characters into Location → 50 kept; placeholder as ticket (match).
- AC6: read the label → «Full Name»; no «Display Name» anywhere on the page (mismatch).
- AC7: filled Full Name, Biography, Website, Location, clicked «Update Profile» → banner «Your profile has been updated.» shown; URL stayed /user/settings (mismatch on the redirect).
- AC8: typed a URL longer than 255 characters into Website, saved → 255 characters kept (match).

### TC-PROFILE-001 Page heading and intro text
**Priority:** Medium · **Area:** Profile · **Source:** AC1 + atlas profile-settings.md
**Preconditions:** Register a new user with a name and email from test-data.mjs, and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings from the user menu → «Settings» | Heading «Public Profile» is shown |
| 2 | Read the text under the heading | «Control how your profile is shown to other users. Your primary email address will be used for notifications, password recovery and web-based Git operations.» |

---

### TC-PROFILE-002 Field order
**Priority:** Low · **Area:** Profile · **Source:** AC2 + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings | The profile form lists, top to bottom: «Username», «Full Name», «Email Address», «Biography», «Website», «Location» |

---

### TC-PROFILE-003 Email address is not editable
**Priority:** Medium · **Area:** Profile · **Source:** AC3 + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings and look at «Email Address» | The registered email is shown as plain text |
| 2 | Click the email text | No input appears; the text cannot be edited |

---

### TC-PROFILE-004 Biography length limit
**Priority:** Medium · **Area:** Profile · **Source:** AC4 (mismatch row 1) + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings, click «Biography» and type 501 characters | Only 500 characters are kept (per ticket, currently fails: the app keeps 255 characters, mismatch row 1) |
| 2 | Click «Update Profile» and open the public profile | The biography shows 500 characters (per ticket, currently fails: 255 characters shown) |

---

### TC-PROFILE-005 Biography accepts 255 characters
**Priority:** Low · **Area:** Profile · **Source:** AC4 + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings, type 255 characters in «Biography», click «Update Profile» | Banner «Your profile has been updated.» is shown |
| 2 | Open the public profile | All 255 characters are shown |

---

### TC-PROFILE-006 Location limit and placeholder
**Priority:** Medium · **Area:** Profile · **Source:** AC5 + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings and look at the empty «Location» field | Placeholder «Share your approximate location with others» is shown |
| 2 | Type 51 characters into «Location» | Only 50 characters are kept |

---

### TC-PROFILE-007 Full Name label
**Priority:** Low · **Area:** Profile · **Source:** AC6 (mismatch row 2) + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings and read the label of the second field | The label is Display Name (per ticket, currently fails: the app shows «Full Name», mismatch row 2) |

---

### TC-PROFILE-008 Successful update message
**Priority:** High · **Area:** Profile · **Source:** AC7 + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings, type a name in «Full Name» and a text in «Location» | Values are shown in the fields |
| 2 | Click «Update Profile» | Banner «Your profile has been updated.» is shown |

---

### TC-PROFILE-009 Update opens the public profile
**Priority:** High · **Area:** Profile · **Source:** AC7 (mismatch row 3) + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings, type a name in «Full Name», click «Update Profile» | The user's public profile page opens (per ticket, currently fails: the page stays on /user/settings, mismatch row 3) |

---

### TC-PROFILE-010 Saved values appear on the public profile
**Priority:** High · **Area:** Profile · **Source:** AC7 + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings, fill «Full Name», «Biography», «Website» (a URL) and «Location», click «Update Profile» | Banner «Your profile has been updated.» is shown |
| 2 | Open /<username> | The page title is the full name typed; location, website link and biography show the typed values |

---

### TC-PROFILE-011 Website length limit
**Priority:** Medium · **Area:** Profile · **Source:** AC8 + atlas profile-settings.md
**Preconditions:** Register a new user and stay signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings, click «Website» and type a URL of 256 characters | Only 255 characters are kept |
| 2 | Click «Update Profile» and open the public profile | The website link text is 255 characters long |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: Biography accepts up to 500 characters | Biography stops at 255 characters (typed and saved) | mismatch | Is the limit 500 or 255? |
| 2 | AC6: Full Name field is labelled "Display Name" | The label is «Full Name» | mismatch | Should the label be renamed? |
| 3 | AC7: after «Update Profile» the user's public profile page opens | Message «Your profile has been updated.» is shown, page stays on /user/settings | mismatch | Should the app redirect to the profile? |

## Also seen
- Left menu «User Settings» with 13 entries, a «Privacy» block (User visibility, Hide Email Address, Hide Activity from profile page) and an «Avatar» section on the same page.

## Not checked, and why
- Invalid Website value (not a URL), changing Username, the Privacy options and avatar buttons: outside the ticket's criteria; extras budget used on length limits.
- Cancel buttons: the page has none.
- AC3 typing into the email: no field exists, so only the absence of an input was checked.

## Test data
- Account reconqa-65f8268d@example.test created at /user/sign_up; left (accounts are not deleted). Its profile now has a full name, biography, website and location.
