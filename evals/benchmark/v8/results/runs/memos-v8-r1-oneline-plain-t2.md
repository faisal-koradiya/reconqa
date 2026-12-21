<!-- file: cases.md -->
# Test cases: memos-preferences-followup-1

App: http://127.0.0.1:5230 (logged in as `labadmin`). Checked 2026-12-19 with a browser. Starting state: Theme "Sync with system", Language English, Default visibility Private.

## Test cases

| # | Criterion | Steps | Expected | Actual | Result |
|---|-----------|-------|----------|--------|--------|
| TC1 | AC1 | Open the account menu. Open Settings → Preferences. Compare values. | The menu has Theme and Language rows. Values match the Preferences page. | Menu rows are Theme and Language. Initial values matched: "Sync with system" / "English". After Paper + Deutsch, menu and page matched ("Papier", "Deutsch"). | PASS |
| TC2 | AC2 | Open the Default memo visibility list. | Exactly Private, Protected, Public. | Private, Protected, Public. | PASS |
| TC3 | AC3 | Account menu → Theme → Paper. Check Preferences. Reload. Check both. | Paper in both, before and after the reload. | Preferences showed Paper (`data-theme=paper`). After the reload the page and the menu both still showed Paper. | PASS |
| TC4 | AC4 | Open the Language list. | Includes "British English" and "Deutsch". | Both are present (`en-GB`, `de`). The list has about 48 languages. | PASS |
| TC5a | AC5 | Read the Theme helper text. | "Applies the selected theme immediately on this device." | Exact match. | PASS |
| TC5b | AC5 | Read the Language helper text. | "Updates the interface language immediately and saves it to this device." | "Updates the interface language immediately and saves it to **your account**." | **FAIL** |
| TC6 | AC6 | Choose "Deutsch" without reloading. Observe the UI. | The language changes only after a reload. | The UI switched to German immediately, with no reload (`<html lang="de">`, "Einstellungen"). | **FAIL** |
| TC7 | AC7 | Set Default memo visibility to Public. Reload. | Still shows Public. | Public after the reload. | PASS |
| TC8 | AC8 | Choose Deutsch. Open the account menu. | Menu entries are in German. | "Eingang / Archiviert / Einstellungen / Design / Sprache / Über / Abmelden". | PASS |

## Mismatches

1. **AC5 (Language helper text).** The page says "...saves it to your account." The ticket says "...saves it to this device." The section intro also says "...which language it uses for your account." The page's wording and the ticket's wording describe different storage. Confirm which behaviour is intended.
2. **AC6 (Deutsch applies only after reload).** The language changes immediately. This contradicts AC6. It is also inconsistent with the ticket's own AC5 helper text, which says "immediately". The ticket contradicts itself, so the product owner should say which one is right. I did not verify whether the language persists to the account or to the device.

## Notes

- **Open question (ticket):** whether changing Default memo visibility should also change existing memos. This is undecided and I did not test it. The page text says "Visibility applied to newly created memos unless changed in the editor", which implies only new memos. The account has 0 memos, so there is nothing to observe.
- **Side effects:** my testing left the account at Language Deutsch, Theme Paper, Default visibility Public. Reset these if you need the original state.
