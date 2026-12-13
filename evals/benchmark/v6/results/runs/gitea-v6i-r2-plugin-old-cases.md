# Import: old-cases.csv (2026-12-13)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-webhooks; checked live: 2026-12-13.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 14 (outdated case 12, manual vs app 0, not in app 2, needs a decision 0)
- Matches the app: 24 cases · Checked live: 41 claims · Not checked: 2 (not explored 0, other reasons 2)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-webhooks | T003 [src: import:qa/sources/old-cases.csv#T003] | You are taken to the edit page of the new webhook, whose heading is 'Update Webhook'. | Back on the Webhooks list with the banner "The webhook has been added." [src: atlas:repository-webhooks#M1] | outdated case | Update the expected result of T003 (list page with banner)? |
| 2 | repository-webhooks | T006 [src: import:qa/sources/old-cases.csv#T006] | The form has the fields Target URL, Channel and Secret. | Slack form has Target URL, Channel, Username, Icon URL, Color, Webhook name, Active, Authorization Header; no Secret field [src: atlas:repository-webhooks#R16] | outdated case | Remove Secret from the expected result of T006? |
| 3 | repository-webhooks | T011 [src: import:qa/sources/old-cases.csv#T011] | 'All Events' is selected by default. | "Push Events" is selected by default [src: atlas:repository-webhooks#R4] | outdated case | Is "Push Events" the intended default? If yes, update T011. |
| 4 | repository-webhooks | T014 [src: import:qa/sources/old-cases.csv#T014] | The list contains an entry 'Codebase' for Codebase repositories. | The type list has 11 entries (Gitea … Packagist); there is no Codebase entry [src: atlas:repository-webhooks#R9] | not in app | Retire T014? |
| 5 | repository-webhooks | T016 [src: import:qa/sources/old-cases.csv#T016] | The form has the fields Bot Token, Chat ID and Channel. | Telegram form has Bot Token, Chat ID and Thread ID; no Channel field [src: atlas:repository-webhooks#R14] | outdated case | Replace Channel with Thread ID in T016? |
| 6 | repository-webhooks | T019 [src: import:qa/sources/old-cases.csv#T019] | A section titled 'Recent Delivery' | Section "Recent Deliveries" with the delivery shown as a UUID button [src: atlas:repository-webhooks#R10] | outdated case | Update the section title in T019? |
| 7 | repository-webhooks | T022 [src: import:qa/sources/old-cases.csv#T022] | The webhook is saved as typed; the pattern is only checked when a push happens. | Add Webhook with Branch filter `{main` is refused: "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." [src: atlas:repository-webhooks#M7] | outdated case | Update T022: invalid patterns are now refused when saving? |
| 8 | repository-webhooks | T025 [src: import:qa/sources/old-cases.csv#T025] | Three choices: application/json, application/x-www-form-urlencoded and multipart/form-data. | Two choices: application/json and application/x-www-form-urlencoded [src: atlas:repository-webhooks#R12] | outdated case | Remove multipart/form-data from T025 (or is it missing from the app)? |
| 9 | repository-webhooks | T027 [src: import:qa/sources/old-cases.csv#T027] | A 'Hook Type' dropdown lets you change the type to Slack or Discord and save. | Update Webhook page has no Hook Type dropdown [src: atlas:repository-webhooks#R13] | not in app | Retire T027? |
| 10 | repository-webhooks | T030 [src: import:qa/sources/old-cases.csv#T030] | application/x-www-form-urlencoded is shown by default. | application/json is the default [src: atlas:repository-webhooks#R4] | outdated case | Update T030 to application/json? |
| 11 | repository-webhooks | T032 [src: import:qa/sources/old-cases.csv#T032] | POST is shown by default and the list also has PUT. | List has POST and "GET (not recommended; only suitable for small payloads)"; no PUT [src: atlas:repository-webhooks#R11] | outdated case | Replace PUT with GET in T032 (T005 already covers this)? |
| 12 | repository-webhooks | T034 [src: import:qa/sources/old-cases.csv#T034] | "Removing a webhook deletes its settings and delivery log. Continue?" | "Removing a webhook deletes its settings and delivery history. Continue?" [src: atlas:repository-webhooks#M5] | outdated case | Update the dialog text in T034? |
| 13 | repository-webhooks | T037 [src: import:qa/sources/old-cases.csv#T037] | You are taken back to the list on Settings > Webhooks. | Stays on the Update Webhook page with "The webhook has been updated." [src: atlas:repository-webhooks#M3] | outdated case | Update T037 (stays on the page with a banner)? |
| 14 | repository-webhooks | T039 [src: import:qa/sources/old-cases.csv#T039] | The form has a Target URL field and an Authorization Header field. | Feishu / Lark Suite form has Target URL, Webhook name, Active, Secret; no Authorization Header [src: atlas:repository-webhooks#R15] | outdated case | Replace Authorization Header with Secret in T039? (T035 already says Secret.) |

## Matches the app
- T001: page text and "Add Webhook" button seen live (the full stop follows the link "webhooks guide" without a space; same wording)
- T002: all 11 types in the stated order seen live
- T004: Branch filter shows * (live)
- T005: HTTP Method has POST and the GET option (live)
- T007: two content types on the add form (live)
- T008: removal via the red trash icon and Confirm shows the removal banner and the webhook is gone (live); the banner reads "The webhook has been removed." with a lowercase "w" [src: atlas:repository-webhooks#M6] (only a capital letter differs)
- T009: Branch filter help text [src: atlas:repository-webhooks#S2]
- T010: the three examples (live)
- T015: Discord fields and order (live)
- T017: Matrix fields; Message Type m.notice (live)
- T018: DingTalk fields, no Secret (live)
- T020: Packagist fields (live)
- T021: Gogs fields incl. POST Content Type application/json (live)
- T023: a Slack webhook without a name is listed as "Unnamed Webhook" with its URL (live)
- T024: Active unticked and Branch filter main kept after reopening (live)
- T026: "The webhook has been added." (live) [src: atlas:repository-webhooks#M1]
- T028: four event groups [src: atlas:repository-webhooks#S2]
- T029: "Issue opened, closed, reopened, edited or deleted." [src: atlas:repository-webhooks#S2]
- T031: settings menu entries in the stated order (live)
- T033: Update Webhook, Remove Webhook and Test Push Event are on the update page (live)
- T035: Feishu form fields Target URL, Webhook name, Active, Secret (live)
- T036: Teams fields, no Secret (live)
- T038: WeCom fields (live)
- T040: Slack fields below Target URL in the stated order (live)

## Not checked
- person needed: T012, T013. The 'Please fill out this field.' and 'Please enter a URL.' notes are shown by the browser itself and cannot be read from the page; a person must look. The app side is in the atlas: an empty Target URL creates nothing [src: atlas:repository-webhooks#R2].

## Also seen
- After a refused Add Webhook (Branch filter `{main`), the form comes back with Target URL and Name empty and Branch filter reset to `*`.
- On the Matrix form the Authorization Header is marked required (*).
- On the Discord form Username is prefilled with "Gitea".
- Telegram has an extra Thread ID field not in any old case.
- A test delivery appears under Recent Deliveries only after reload.

## Flagged text
None.
