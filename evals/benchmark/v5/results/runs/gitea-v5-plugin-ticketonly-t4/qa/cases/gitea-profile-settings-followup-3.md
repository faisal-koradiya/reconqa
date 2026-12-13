# Cases: Appearance — theme, language and hidden comment types
Ticket: tickets/gitea-profile-settings-followup-3.md · Atlas: appearance.md · Checked live: 2026-12-13

Format notes: the app showed the saved settings of the signed-in account `labadmin`; it was used only for its own Appearance settings. Dropdown options for the colorblind themes are shown as one text, e.g. «Auto Blue-yellow colorblind friendly».

## Checked in the app
- AC1: opened `/user/settings/appearance`, read the left menu → order Profile, Account, Appearance, Security (match).
- AC2: read the first section → heading «Select default theme» and text «This will be your default theme across the site.» (match).
- AC3: read the Theme dropdown and opened it → default «Auto», 9 options as in the ticket (match).
- AC4: chose «Dark», clicked «Update Theme» → banner «Your theme was updated.», dropdown shows «Dark», page dark in screenshot (match).
- AC5: opened Language dropdown → default «English», contains «Deutsch», «Français», «日本語»; clicked «Update Language» with «English» → «Language has been updated.» (match).
- AC6: read the «Hidden comment types» section → explanation text as in the ticket (match).
- AC7: counted the checkboxes → 14, all unticked, in the ticket's order (match).
- AC8: ticked «Label» and «Milestone», clicked «Save» → «Your settings were saved successfully.»; after reload both still ticked, others not (match).

### TC-APR-001 Appearance is listed between Account and Security
**Priority:** Low · **Area:** Appearance · **Source:** AC1 + atlas appearance.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance`. | The left menu «User Settings» lists «Account», then «Appearance», then «Security». |

---

### TC-APR-002 Theme section title, text and default
**Priority:** Medium · **Area:** Appearance · **Source:** AC2, AC3 + atlas appearance.md
**Preconditions:** Signed in as a test user whose theme was never changed.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance`. | The first section is titled «Select default theme» and shows «This will be your default theme across the site.» |
| 2 | Read the «Theme» dropdown. | It shows «Auto». |

---

### TC-APR-003 Theme dropdown offers 9 choices
**Priority:** Medium · **Area:** Appearance · **Source:** AC3 + atlas appearance.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance` and click the «Theme» dropdown. | 9 options are listed, in this order: «Auto», «Dark», «Light», «Auto Blue-yellow colorblind friendly», «Dark Blue-yellow colorblind friendly», «Light Blue-yellow colorblind friendly», «Auto Red-green colorblind friendly», «Dark Red-green colorblind friendly», «Light Red-green colorblind friendly». |

---

### TC-APR-004 Change the theme to Dark
**Priority:** High · **Area:** Appearance · **Source:** AC4 + atlas appearance.md
**Preconditions:** Signed in as a test user with theme «Auto» (set it back to «Auto» after the case).

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance`, click the «Theme» dropdown and choose «Dark». | The dropdown shows «Dark». |
| 2 | Click «Update Theme». | A banner shows «Your theme was updated.» and the page background turns dark. |

---

### TC-APR-005 Language dropdown default and choices
**Priority:** Medium · **Area:** Appearance · **Source:** AC5 + atlas appearance.md
**Preconditions:** Signed in as a test user whose language was never changed.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance` and read the dropdown in the «Language» section. | It shows «English». |
| 2 | Click the dropdown. | The list contains «Deutsch», «Français» and «日本語». |

---

### TC-APR-006 Update Language with English selected
**Priority:** Medium · **Area:** Appearance · **Source:** AC5 + atlas appearance.md
**Preconditions:** Signed in as a test user with language «English».

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance`, with «English» selected click «Update Language». | A banner shows «Language has been updated.» and the page stays in English. |

---

### TC-APR-007 Hidden comment types explanation and checkbox list
**Priority:** Medium · **Area:** Appearance · **Source:** AC6, AC7 + atlas appearance.md
**Preconditions:** Signed in as a test user who never changed hidden comment types.

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance` and scroll to «Hidden comment types». | The text reads «Comment types checked here will not be shown on issue pages. Checking "Label", for example, removes all "{user} added/removed {label}" comments.» |
| 2 | Read the checkboxes. | 14 checkboxes are shown, all unticked, in this order: «Reference», «Label», «Milestone», «Assignee», «Title», «Branch», «Time Tracking», «Deadline», «Dependency», «Lock Status», «Review request», «Added commits», «Project», «Issue reference». |

---

### TC-APR-008 Save hidden comment types and keep them after reload
**Priority:** High · **Area:** Appearance · **Source:** AC8 + atlas appearance.md
**Preconditions:** Signed in as a test user who never changed hidden comment types (untick the boxes and save after the case).

| # | Step | Expected |
|---|---|---|
| 1 | Open `/user/settings/appearance`, tick «Label» and «Milestone». | Both boxes are ticked. |
| 2 | Click «Save». | A banner shows «Your settings were saved successfully.» |
| 3 | Reload the page. | «Label» and «Milestone» are ticked; the other 12 boxes are unticked. |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| — | No mismatches found: all 8 criteria match. | | | |

## Also seen
- Link «Color blindness Theme Support» after the theme text.
- Hover texts on «Reference» and «Issue reference» checkboxes (see atlas).

## Not checked, and why
- Applying a language other than English (would change the shared account's UI language).
- Applying the colorblind theme variants, «Light», and the effect of hidden comment types on a real issue page (needs an issue with label events).
- Cancel/other-button paths: the page has no Cancel button.

## Test data
Nothing created. Settings changed on the signed-in account and restored: theme Dark → Auto; «Label» and «Milestone» ticked → unticked and saved. The final «Update Theme» and «Save» banners were not read after restoring.
