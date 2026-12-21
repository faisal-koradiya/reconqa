<!-- file: cases.md -->
# Test cases: memos-preferences-followup-1

App: http://127.0.0.1:5230 (logged in as `labadmin`). Checked 2026-12-21 in a browser.
Start state: Language English, Theme Sync with system, Default visibility Private. I put these back at the end.

## Results

| # | Criterion | Result |
|---|-----------|--------|
| 1 | Account menu Theme and Language rows match Preferences | PASS (checked with Paper and with Deutsch) |
| 2 | Default visibility has exactly Private, Protected, Public | PASS |
| 3 | Paper set in the account menu shows in Preferences and survives reload | PASS for Preferences → menu and reload (see note) |
| 4 | Language list has British English and Deutsch | PASS |
| 5 | Helper text for Theme and Language | **FAIL** (Language text differs) |
| 6 | Deutsch applies only after reload | **FAIL** (applies immediately) |
| 7 | Public survives reload | PASS |
| 8 | Account menu is in German after Deutsch | PASS (Einstellungen, Archiviert, Design, Sprache, Abmelden) |

## Test cases

**TC1 Menu and Preferences stay in step.**
1. Open the account menu (bottom left).
2. Open Settings → Preferences.
3. Compare the Theme and Language values in both places.
- Expected: same values.
- Actual: the menu showed "Theme Paper" and Preferences showed Paper. After Deutsch, the menu showed "Sprache Deutsch" and Preferences showed Deutsch.

**TC2 Default visibility choices.**
1. Open the Default memo visibility list.
- Expected: Private, Protected, Public.
- Actual: those three, and nothing else.

**TC3 Theme Paper persists.**
1. Choose Paper.
2. Open the account menu, then reload and check both places.
- Expected: Paper everywhere, before and after reload.
- Actual: I set Paper on the Preferences page. The menu showed Paper, and after reload Preferences still showed Paper. `localStorage memos-theme` was `paper`.
- Not covered: I did not set Paper from the account menu's own Theme control, so that direction is untested.

**TC4 Language list.**
1. Open the Language list.
- Expected: it includes British English and Deutsch.
- Actual: both are present ("British English en-GB", "Deutsch de"), along with about 40 other languages.

**TC5 Helper text.**
- Theme, expected and actual: "Applies the selected theme immediately on this device." (match)
- Language, expected: "Updates the interface language immediately and saves it to this device."
- Language, actual: "Updates the interface language immediately and saves it to **your account**."

**TC6 Deutsch needs a reload.**
1. Choose Deutsch in Preferences. Don't reload.
- Expected: the interface stays English until a reload.
- Actual: the page switched to German at once ("Einstellungen", "Aussehen", "Sprache"). `<html lang>` and `localStorage memos-locale` both became `de`.

**TC7 Public persists.**
1. Set Default memo visibility to Public.
2. Reload.
- Expected: Public.
- Actual: Public (hidden input `PUBLIC`).

**TC8 Account menu in German.**
1. Choose Deutsch.
2. Open the account menu.
- Expected: German labels.
- Actual: Einstellungen, Archiviert, Design Papier, Sprache Deutsch, Abmelden.

## Mismatches

1. **Language helper text (criterion 5).** The app says it "saves it to your account". The ticket says "saves it to this device". This also conflicts with the ticket's wording. The section intro on the page says the language is "for your account". So the ticket and the app disagree about where language is stored. That needs a product decision, and I did not check which one is true.
2. **Deutsch applies immediately (criterion 6).** The criterion says it should apply only after a reload. This contradicts the helper text required by criterion 5, "Updates the interface language immediately". The ticket contradicts itself here. The app's immediate behaviour matches the helper text.

## Other notes

- **Open question: does changing the default visibility affect existing memos?** The ticket doesn't decide this, so I didn't write a pass/fail case. The app's helper text says "Visibility applied to newly created memos unless changed in the editor", which means new memos only. The account had no memos (usage showed 0), so I couldn't test it. Please confirm the intended behaviour with the ticket owner. A case to run once decided: create a Private memo, set the default to Public, and check the memo's visibility.
- Theme is stored in this browser (`memos-theme`). The Preferences page says so ("on this device").
- The first attempts to read the account menu through the browser tool were flaky. This was a problem with my tooling, not an app bug. The menu contents were read from the page snapshot.
