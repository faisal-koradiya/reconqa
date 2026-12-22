<!-- file: qa/cases/memos-preferences.md -->
Ticket: tickets/memos-preferences.md · Atlas: preferences.md · Checked live: 2026-12-21

Notes: Memos at http://127.0.0.1:5230, signed in with the saved test account. Switches have no on/off text; state is read from the switch (checked or not).

## Checked in the app
- AC1: opened the account button at the bottom left → dialog «Account» with Inbox, Archived, Settings, About, Sign out. Settings list shows Spaces, Access Tokens, Preferences, Editor in that order → match.
- AC2: opened Preferences → groups in order «Appearance», «Memo defaults», «Uploads & privacy», «This device» → match.
- AC3: first view shows Language «English», Theme «Sync with system», Default memo visibility «Private» → match. (The account had no earlier changes.)
- AC4: «Save media metadata», «Double-click to edit», «Compact mode», «Include comments» are off; «Link preview» is on → mismatch.
- AC5: Theme list shows «Sync with system», «Light», «Dark», «Paper». Picked «Dark»: the whole page turned dark at once (screenshot) → match.
- AC6: picked «Protected» as Default memo visibility. No Save button exists on the page; the change was sent at once (UpdateUserSetting, 200) and after a reload the page showed «Protected» → mismatch.
- AC7: the page text for «Save media metadata» says «Existing attachments are unchanged.» Off by default is true. No upload was made → mismatch (not run: needs an upload with metadata).
- AC8: switched «Compact mode» on, reloaded → still on → match.
- Afterwards Theme, visibility and Compact mode were set back to their defaults.

### TC-PREF-001 Reach Preferences from the account menu
**Priority:** High · **Area:** Preferences · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in, on the Timeline.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button at the bottom left, then click «Settings». | The settings list opens. |
| 2 | Read the entries under «Basic». | «Preferences» is listed directly after «Access Tokens» and before «Editor». |
| 3 | Click «Preferences». | The page headed «Preferences» opens and the URL ends with #preference. |

---

### TC-PREF-002 Groups are in the specified order
**Priority:** Medium · **Area:** Preferences · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in, Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Scroll the page from top to bottom and note the group headings. | The headings appear in this order: «Appearance», «Memo defaults», «Uploads & privacy», «This device». |

---

### TC-PREF-003 First-visit values of the selectors
**Priority:** High · **Area:** Preferences · **Source:** AC3 + atlas preferences.md
**Preconditions:** A user whose preferences were never changed (new test user, or defaults restored).

| # | Step | Expected |
|---|---|---|
| 1 | Open Preferences. | Language shows «English». |
| 2 | Read Theme. | Theme shows «Sync with system». |
| 3 | Read Default memo visibility. | It shows «Private». |

---

### TC-PREF-004 Switches are off on a first visit
**Priority:** High · **Area:** Preferences · **Source:** AC4, mismatch row 1 + atlas preferences.md
**Preconditions:** A user whose preferences were never changed, in a browser with no earlier Memos settings.

| # | Step | Expected |
|---|---|---|
| 1 | Open Preferences and read the switches «Save media metadata», «Link preview», «Double-click to edit», «Compact mode», «Include comments». | All five are off (per ticket, currently fails: «Link preview» is on, mismatch row 1). |

---

### TC-PREF-005 Theme choices and immediate effect
**Priority:** High · **Area:** Preferences · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in, Preferences open, Theme on «Sync with system».

| # | Step | Expected |
|---|---|---|
| 1 | Click the Theme list. | The options «Sync with system», «Light», «Dark», «Paper» are listed. |
| 2 | Choose «Dark». | The page turns dark at once, without a reload, and Theme shows «Dark». |
| 3 | Choose «Light». | The page turns light at once. |
| 4 | Choose «Paper». | The page changes to a paper look at once. |
| 5 | Choose «Sync with system». | The look follows the system setting. |

---

### TC-PREF-006 Default memo visibility is kept after a change and reload
**Priority:** High · **Area:** Preferences · **Source:** AC6, mismatch row 2 + atlas preferences.md
**Preconditions:** Preferences open, Default memo visibility on «Private».

| # | Step | Expected |
|---|---|---|
| 1 | Click Default memo visibility and choose «Protected». | The list shows «Protected». |
| 2 | Look for a Save button and press it. | A Save button exists, and the value is stored only after it is pressed (per ticket, currently fails: the page has no Save button and stores the value at once, mismatch row 2). |
| 3 | Reload the page. | Default memo visibility shows «Protected». |
| 4 | Set it back to «Private». | The list shows «Private». |

---

### TC-PREF-007 Save media metadata is off by default
**Priority:** Medium · **Area:** Preferences · **Source:** AC7 + atlas preferences.md
**Preconditions:** A user whose preferences were never changed.

| # | Step | Expected |
|---|---|---|
| 1 | Open Preferences and find «Save media metadata» under «Uploads & privacy». | The switch is off. |
| 2 | Read the text under the name. | It ends with «Existing attachments are unchanged.» |

---

### TC-PREF-008 Switching Save media metadata on rewrites earlier attachments
**Priority:** Medium · **Area:** Preferences · **Source:** AC7, mismatch row 3 + atlas preferences.md
**Preconditions:** A memo with an image attachment that has camera metadata, uploaded while «Save media metadata» was off.

| # | Step | Expected |
|---|---|---|
| 1 | Switch «Save media metadata» on. | The switch is on. |
| 2 | Open the earlier attachment from the Attachments link in the sidebar and read its details. | Its metadata has been rewritten (per ticket, currently fails: the page text says «Existing attachments are unchanged.», mismatch row 3). |
| 3 | Switch «Save media metadata» off again. | The switch is off. |

---

### TC-PREF-009 Compact mode stays on after reload
**Priority:** Medium · **Area:** Preferences · **Source:** AC8 + atlas preferences.md
**Preconditions:** Preferences open, «Compact mode» off.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Compact mode» switch. | The switch is on. |
| 2 | Reload the page. | «Compact mode» is still on. |
| 3 | Click the «Compact mode» switch again. | The switch is off. |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC4: all five switches are off out of the box | «Link preview» is on; the other four are off | mismatch | Should «Link preview» be off by default? |
| 2 | AC6: new visibility is stored only once Save is pressed | No Save button; the value is stored at once and survives a reload | mismatch | Should a Save button be added, or is saving at once intended? |
| 3 | AC7: switching «Save media metadata» on also rewrites earlier attachments | The page says «Existing attachments are unchanged.» (effect not run) | mismatch | Which is right: rewrite earlier attachments, or leave them? |

## Also seen
- The account dialog has its own «Preferences» region next to the Settings link (not opened).
- Each group has a descriptive line under its heading, and the Language and Theme rows state that they apply at once.

## Not checked, and why
- AC7 rewrite of earlier attachments: no upload with metadata was made (needs a test file with camera data); only the page text was read.
- Language change, «Light» and «Paper» looks, «Public» visibility, and the switches «Link preview», «Double-click to edit», «Include comments» were not switched.
- Effect of Default memo visibility on a new memo, and of Compact mode on a memo list, were not checked.
- Account dialog «Preferences» region not opened.

## Test data
Created: none. No test records. Settings changed (Theme, Default memo visibility, Compact mode) were put back to their defaults.
