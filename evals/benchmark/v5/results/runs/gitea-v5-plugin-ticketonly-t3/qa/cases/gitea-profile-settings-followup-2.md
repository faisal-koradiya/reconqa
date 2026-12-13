Ticket: tickets/gitea-profile-settings-followup-2.md · Atlas: profile-settings.md · Checked live: 2026-12-13

Notes: tooltips are the browser hover (title) text of the label or option. The test account is registered fresh in each case that needs an unchanged profile (a username and email from the test-data list).

### TC-PRIV-001 Privacy section starts with a divider and heading
**Priority:** Medium · **Area:** Profile settings · **Source:** AC1 + atlas profile-settings.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings` and scroll to the «Location» field | The «Location» field is the last of the profile fields |
| 2 | Look below «Location» | A divider line, then the bold heading «Privacy», then «User visibility *» |

---

### TC-PRIV-002 User visibility options and default
**Priority:** High · **Area:** Profile settings · **Source:** AC2 + atlas profile-settings.md
**Preconditions:** Register a new test user (never-changed profile) and sign in.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings` and read the «User visibility *» dropdown | It shows «Public» |
| 2 | Click the dropdown | Options listed in order: «Public», «Limited», «Private» |

---

### TC-PRIV-003 User visibility option hover texts
**Priority:** Medium · **Area:** Profile settings · **Source:** AC3 + atlas profile-settings.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings` and click the «User visibility *» dropdown | The three options are shown |
| 2 | Hover «Limited» | Hover text «Visible only to authenticated users» |
| 3 | Hover «Private» | Hover text «Visible only to members of organizations you have joined» |

---

### TC-PRIV-004 Hide Email Address is ticked by default
**Priority:** High · **Area:** Profile settings · **Source:** AC4, mismatch row 1 + atlas profile-settings.md
**Preconditions:** Register a new test user and sign in; do not change the profile.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings` and look at the «Hide Email Address» checkbox | The checkbox is ticked (per ticket, currently fails: the app shows it unticked, mismatch row 1) |

---

### TC-PRIV-005 Hide Email Address tooltip text
**Priority:** Medium · **Area:** Profile settings · **Source:** AC5, mismatch row 2 + atlas profile-settings.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings` and hover the label «Hide Email Address» | The tooltip says pushed commits will also be rewritten to use the noreply address (per ticket, currently fails: the app says «Pushed commits will not be modified.», mismatch row 2) |

---

### TC-PRIV-006 Hide Activity tooltip text
**Priority:** Low · **Area:** Profile settings · **Source:** AC6 + atlas profile-settings.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings` and hover the label «Hide Activity from profile page» | Tooltip «Makes the activity visible only for you and the admins» |

---

### TC-PRIV-007 Privacy checkboxes persist after save
**Priority:** High · **Area:** Profile settings · **Source:** AC7 + atlas profile-settings.md
**Preconditions:** Register a new test user and sign in.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`, tick «Hide Email Address» and «Hide Activity from profile page» | Both are ticked |
| 2 | Click «Update Profile» | The browser stays on `/user/settings` |
| 3 | Reload the page | Both checkboxes are still ticked |

---

### TC-PRIV-008 Email Address row hidden after saving Hide Email Address
**Priority:** High · **Area:** Profile settings · **Source:** AC8, mismatch row 3 + atlas profile-settings.md
**Preconditions:** Register a new test user and sign in.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings`, tick «Hide Email Address» and click «Update Profile» | The page stays on `/user/settings` |
| 2 | Reload the page and look at the fields | The «Email Address» row is not shown (per ticket, currently fails: the app still shows the row with the account email, mismatch row 3) |

---

## Checked in the app
- AC1: opened `/user/settings`, screenshot of the form → divider and bold «Privacy» below «Location».
- AC2: opened the dropdown → «Public» shown, options «Public», «Limited», «Private» in that order.
- AC3: read the option hover texts → «Limited»: «Visible only to authenticated users»; «Private»: «Visible only to members of organizations you have joined» (also «Public»: «Visible to everyone»).
- AC4: registered a new user, opened `/user/settings` → «Hide Email Address» unticked.
- AC5: read the tooltip → says «Pushed commits will not be modified.»
- AC6: read the tooltip → «Makes the activity visible only for you and the admins».
- AC7: ticked both, clicked «Update Profile», reloaded → both ticked.
- AC8: after the save and reload → «Email Address» row still shown.

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: «Hide Email Address» ticked by default on a never-changed profile | Unticked on a new account | mismatch | Should new accounts hide the email by default? |
| 2 | AC5: tooltip says pushed commits are also rewritten to the noreply address | Tooltip says «Pushed commits will not be modified.» | mismatch | Is the ticket's wording or the app's behaviour intended? |
| 3 | AC8: Email Address row not shown after saving with the box ticked | Row is still shown with the account email | mismatch | Should the row be hidden when the email is hidden? |

## Also seen
- «Public» has the hover text «Visible to everyone».
- The tooltip of «Hide Email Address» also names the noreply address for the account.

## Not checked, and why
- The success banner after saving in AC7 was not read again (already in the atlas, message 1).
- Changing «User visibility» to «Limited» or «Private» and saving: not tried (extra, outside the criteria).
- Effect of the hide options on the public profile page: not tried.
- Avatar section buttons: not tried (not part of the ticket).

## Test data
- Created: account reconqa-a6edd810@example.test (registered via the Register screen).
- Deleted: none.
- Left: reconqa-a6edd810@example.test, accounts are not deleted.
