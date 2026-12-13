# Test cases: Avatar section and settings menu

Ticket: tickets/gitea-profile-settings-followup-5.md · Atlas: profile-settings.md · Checked live: 2026-12-13

Notes: the page is `/user/settings`; the signed-in account was the existing saved-login account. Texts are quoted as written in the app.

## Checked in the app
- AC1: opened `/user/settings`, read the sidebar → order is Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, Actions, Packages, Webhooks, Organizations, Repositories; no Notifications entry (mismatch).
- AC2: screenshot of the sidebar (shots/profile-settings/sidebar.png) → Profile has a grey highlighted background (match).
- AC3: read the Avatar section → radio «Use Custom Avatar», «Choose new avatar», buttons «Update Avatar» and «Delete Current Avatar» are all present (match).
- AC4: clicked «Update Avatar» with no file chosen → page reloaded with «Your avatar has been updated.» and no error (mismatch).
- AC5: typed 120 characters key by key into «Full Name» → 100 kept (match).
- AC6: read the Biography placeholder → «Tell us a little bit about yourself! (You can use Markdown)» (match).
- AC7: typed `ftp://example.test` in «Website», clicked «Update Profile» → error «Website is not a valid URL.» and tab title "Settings - Gitea lab" (mismatch).
- AC8: clicked «Choose new avatar» → the browser file chooser opened; the accepted types cannot be read through the browser driver, so not settled (open).

### TC-PROF-001 Settings sidebar lists the entries in the ticket's order
**Priority:** Medium · **Area:** Profile settings · **Source:** AC1 + atlas profile-settings.md, mismatch row 1
**Preconditions:** Signed in with a test account.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`. | The page titled "Profile - Gitea lab" opens with the menu «User Settings» on the left. |
| 2 | Read the first five entries of the menu. | The entries are Profile, Account, Appearance, Notifications, Security in this order (per ticket, currently fails: the app shows Profile, Account, Appearance, Security and has no Notifications entry, mismatch row 1). |

---

### TC-PROF-002 Profile entry is highlighted on the Profile page
**Priority:** Low · **Area:** Profile settings · **Source:** AC2 + atlas profile-settings.md
**Preconditions:** Signed in with a test account.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`. | The page opens. |
| 2 | Look at the menu «User Settings». | The entry Profile has a grey highlighted background; the other entries do not. |

---

### TC-PROF-003 Avatar section shows its controls
**Priority:** Medium · **Area:** Profile settings · **Source:** AC3 + atlas profile-settings.md
**Preconditions:** Signed in with a test account.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings` and scroll to the heading «Avatar». | The section shows the radio option «Use Custom Avatar» and the file control «Choose new avatar». |
| 2 | Look below the file control. | The buttons «Update Avatar» and «Delete Current Avatar» are shown. |

---

### TC-PROF-004 Update Avatar without a file shows an error
**Priority:** High · **Area:** Profile settings · **Source:** AC4 + atlas profile-settings.md, mismatch row 2
**Preconditions:** Signed in with a test account; no file chosen in the Avatar section.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`. | The page opens. |
| 2 | Click «Update Avatar» without choosing a file. | An error asking you to choose a file is shown and the avatar is unchanged (per ticket, currently fails: the app shows «Your avatar has been updated.» and no error, mismatch row 2). |

---

### TC-PROF-005 Full Name accepts at most 100 characters
**Priority:** Medium · **Area:** Profile settings · **Source:** AC5 + atlas profile-settings.md
**Preconditions:** Signed in with a test account.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`. | The page opens. |
| 2 | Click «Full Name» and type 99 characters one by one. | All 99 characters are kept. |
| 3 | Type 1 more character. | The field holds 100 characters. |
| 4 | Type 1 more character. | The field still holds 100 characters; the extra one is not added. |

---

### TC-PROF-006 Biography shows its placeholder
**Priority:** Low · **Area:** Profile settings · **Source:** AC6 + atlas profile-settings.md
**Preconditions:** Signed in with a test account; the Biography is empty.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`. | The page opens. |
| 2 | Look at the empty «Biography» field. | It shows the placeholder «Tell us a little bit about yourself! (You can use Markdown)». |

---

### TC-PROF-007 Tab title stays after a profile error
**Priority:** Medium · **Area:** Profile settings · **Source:** AC7 + atlas profile-settings.md, mismatch row 3
**Preconditions:** Signed in with a test account.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`. | The tab title is "Profile - Gitea lab". |
| 2 | Type `ftp://example.test` into «Website» and click «Update Profile». | The message «Website is not a valid URL.» is shown at the top of the content area. |
| 3 | Read the browser tab title. | The tab title is "Profile - Gitea lab" (per ticket, currently fails: the app shows "Settings - Gitea lab", mismatch row 3). |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: sidebar lists Profile, Account, Appearance, Notifications, Security | Profile, Account, Appearance, Security, Blocked users, Applications, SSH / GPG Keys, Audit Log, Actions, Packages, Webhooks, Organizations, Repositories; no Notifications | mismatch | Should a Notifications entry exist? Are the other entries (Blocked users and so on) expected? |
| 2 | AC4: «Update Avatar» with no file shows an error and changes nothing | Shows «Your avatar has been updated.», no error | likely defect (medium) | Should it ask for a file? |
| 3 | AC7: tab title stays "Profile - Gitea lab" after the error | Tab title is "Settings - Gitea lab" | mismatch | Which title is intended after an error? |
| 4 | AC8: file dialog limited to PNG, JPEG, GIF and WebP | Not observable through the browser driver | open (visual check needed) | Can someone confirm the file dialog's type filter by hand? |

## Not checked, and why
- AC8: the accepted file types of the file dialog; the driver cannot read the filter and uploading a file is not allowed here (visual check needed).
- «Delete Current Avatar», the radio «Use Custom Avatar» and uploading a real file: would change the shared account's avatar.
- Whether clicking «Update Avatar» with no file changed the stored avatar: not compared.
- Other buttons of the page (privacy checkboxes, «User visibility *») are outside this ticket.

## Test data
None created, none deleted. The saved-login account was used; its profile was not changed (the one «Update Profile» click failed validation).
