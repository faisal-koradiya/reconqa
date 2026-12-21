<!-- file: qa/cases/memos-preferences.md -->
Ticket: tickets/memos-preferences.md · Atlas: preferences.md · Checked live: 2026-12-19

Header notes: the checks ran as the admin test user in a browser with a saved login, so "first visit" values for the device-only switches may differ on a clean browser. Switch and combobox names are quoted as the page shows them.

## Checked in the app
- AC1: opened /setting; the Basic list reads My Account, Spaces, Access Tokens, Preferences, Editor, Webhooks, Tags, Export & Import → Preferences sits directly after Access Tokens and before Editor (match). Reached by URL, not through the account menu, so the menu path is not covered.
- AC2: opened Preferences → groups Appearance, Memo defaults, Uploads & privacy, This device in that order (match).
- AC3: Language English, Theme Sync with system, Default memo visibility Private (match).
- AC4: Save media metadata, Double-click to edit, Compact mode, Include comments were off; Link preview was on (mismatch).
- AC5: Theme list offers Sync with system, Light, Dark, Paper; picking Dark turned the app dark at once, seen in a screenshot (match). Light and Paper not tried.
- AC6: picked Protected in Default memo visibility; the page has no Save button; after leaving the page and coming back it showed Protected (mismatch: stored at once, no Save).
- AC7: the hint under Save media metadata says «Existing attachments are unchanged.» (mismatch with the ticket; switch not turned on, no attachment tested).
- AC8: switched Compact mode on, left the page and came back → still on (match).

### TC-PREF-001 Preferences is listed after Access Tokens and before Editor
**Priority:** Medium · **Area:** Preferences · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the account menu at the bottom left and choose Settings. | The Settings page opens with the "Basic" list on the left. |
| 2 | Read the "Basic" list from top to bottom. | «Preferences» comes directly after «Access Tokens» and before «Editor». |
| 3 | Click «Preferences». | The page heading reads «Preferences». |

---

### TC-PREF-002 Preferences groups are shown in order
**Priority:** Medium · **Area:** Preferences · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences». | The page heading reads «Preferences». |
| 2 | Read the group headings from top to bottom. | The groups read «Appearance», «Memo defaults», «Uploads & privacy», «This device», in that order. |

---

### TC-PREF-003 Default values of the account settings
**Priority:** High · **Area:** Preferences · **Source:** AC3 + atlas preferences.md
**Preconditions:** Signed in as a test user whose preferences were never changed (a new account).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences». | The page opens. |
| 2 | Read the Language, Theme and Default memo visibility fields. | Language shows English, Theme shows Sync with system, Default memo visibility shows Private. |

---

### TC-PREF-004 Switches are off by default (per ticket, currently fails for Link preview)
**Priority:** High · **Area:** Preferences · **Source:** AC4, mismatch row 1 + atlas preferences.md
**Preconditions:** Signed in as a test user whose preferences were never changed, in a browser with no earlier Preferences changes.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences». | The page opens. |
| 2 | Read the switches «Save media metadata», «Link preview», «Double-click to edit», «Compact mode» and «Include comments». | All five switches are off (per ticket, currently fails: «Link preview» is on, mismatch row 1). |

---

### TC-PREF-005 Theme choices
**Priority:** Medium · **Area:** Preferences · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in as a test user; Theme shows Sync with system.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences» and click the Theme list. | The list offers Sync with system, Light, Dark and Paper. |
| 2 | Pick Dark. | The Theme list shows Dark and the whole app turns dark at once, without a reload. |
| 3 | Open the Theme list again and pick Light. | The app turns light at once. |
| 4 | Open the Theme list again and pick Paper. | The app changes to the paper look at once. |
| 5 | Open the Theme list again and pick Sync with system. | The Theme list shows Sync with system (restores the default). |

---

### TC-PREF-006 Default memo visibility is stored (per ticket, Save step does not exist)
**Priority:** High · **Area:** Preferences · **Source:** AC6, mismatch row 2 + atlas preferences.md
**Preconditions:** Signed in as a test user; Default memo visibility shows Private.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences», click the Default memo visibility list and pick Protected. | The list shows Protected. The list offers Private, Protected and Public. |
| 2 | Look for a Save button on the page. | A Save button is present and the value is stored only after pressing it (per ticket, currently fails: the page has no Save button, mismatch row 2). |
| 3 | Open another page (the Calendar link), then open Settings → «Preferences» again. | Default memo visibility shows Protected. |
| 4 | Set Default memo visibility back to Private. | The list shows Private. |

---

### TC-PREF-007 Save media metadata is off by default and its hint
**Priority:** Medium · **Area:** Preferences · **Source:** AC7, mismatch row 3 + atlas preferences.md
**Preconditions:** Signed in as a test user whose preferences were never changed.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences» and find «Save media metadata». | The switch is off. |
| 2 | Read the hint under the switch. | The hint ends with «Existing attachments are unchanged.» |

---

### TC-PREF-008 Compact mode is kept after a reload
**Priority:** Medium · **Area:** Preferences · **Source:** AC8 + atlas preferences.md
**Preconditions:** Signed in as a test user; «Compact mode» is off.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences» and click the «Compact mode» switch. | The switch is on. |
| 2 | Reload the browser page (F5) and open Settings → «Preferences». | The «Compact mode» switch is still on. |
| 3 | Click the «Compact mode» switch. | The switch is off (restores the default). |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: all five switches, including "Link preview", are off out of the box | «Link preview» is on; the other four are off | mismatch | Should Link preview be on by default? |
| 2 | AC6: a new Default memo visibility is stored only once Save is pressed | No Save button on the page; the value was kept after leaving the page and coming back | mismatch | Is saving on change the intended behaviour? |
| 3 | AC7: switching "Save media metadata" on also rewrites metadata of earlier attachments | Hint reads «Existing attachments are unchanged.» (switch not turned on, no attachment tested) | mismatch | Should earlier attachments be rewritten, or only future uploads? |

## Also seen
- Each group has an intro line, and each setting has a hint line (see atlas).
- The Theme hint says it applies "on this device"; the Language hint says it is saved to the account.

## Not checked, and why
- AC1: the account-menu route (account button → Settings) was not clicked; the Settings page was opened by URL.
- AC3/AC4: a clean first visit was not possible (saved login with an existing device state).
- AC5: Light and Paper were not selected live (budget of extra actions); only Dark was seen.
- AC7: turning «Save media metadata» on and uploading an attachment was not tried; no attachment was created.
- Language list options, the other device switches' effect on memos, Public visibility and Cancel/ends of controls: not tried.

## Test data
- Created: none. Changed and restored to the defaults: Theme (Dark → Sync with system), Default memo visibility (Protected → Private), Compact mode (on → off).
- Screenshot saved: qa/atlas/shots/preferences/theme-dark.png.
