# Import: old-cases.csv (2026-12-13)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): repository-webhooks; checked live: 2026-12-13.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 14 (outdated case 12, manual vs app 0, not in app 2, needs a decision 0)
- Matches the app: 24 cases · Checked live: 30 claims · Not checked: 2 (not explored 0, other reasons 2)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-webhooks | T003 [src: import:qa/sources/old-cases.csv#T003] | After adding you land on the edit page with heading "Update Webhook" | You land on the Webhooks list with the added message [src: atlas:repository-webhooks#R15] | outdated case | Update the expected result of T003? |
| 2 | repository-webhooks | T006 [src: import:qa/sources/old-cases.csv#T006] | Slack form has Target URL, Channel and Secret | Slack form has Target URL, Channel, Username, Icon URL, Color, Webhook name, Active, Authorization Header; no Secret field [src: atlas:repository-webhooks#R11] | outdated case | Update the expected fields of T006? |
| 3 | repository-webhooks | T011 [src: import:qa/sources/old-cases.csv#T011] | "All Events" is selected by default | Push Events is selected by default [src: atlas:repository-webhooks#R16] | outdated case | Update the default in T011? |
| 4 | repository-webhooks | T014 [src: import:qa/sources/old-cases.csv#T014] | The Add Webhook list contains "Codebase" | The list has 11 types (Gitea to Packagist) and no Codebase [src: atlas:repository-webhooks] | not in app | Remove T014, or is a Codebase type expected? |
| 5 | repository-webhooks | T016 [src: import:qa/sources/old-cases.csv#T016] | Telegram form has Bot Token, Chat ID and Channel | Telegram form has Bot Token, Chat ID and Thread ID; no Channel [src: atlas:repository-webhooks#R12] | outdated case | Update the expected fields of T016? |
| 6 | repository-webhooks | T019 [src: import:qa/sources/old-cases.csv#T019] | Section titled "Recent Delivery" | Section titled "Recent Deliveries" [src: atlas:repository-webhooks] | outdated case | Update the section title in T019? |
| 7 | repository-webhooks | T022 [src: import:qa/sources/old-cases.csv#T022] | Branch filter {main is saved as typed; pattern only checked at push | Saving is refused with an error naming the invalid glob pattern and nothing is saved [src: atlas:repository-webhooks#R8] | outdated case | Update T022 to expect the error on save? |
| 8 | repository-webhooks | T025 [src: import:qa/sources/old-cases.csv#T025] | Content type list has application/json, application/x-www-form-urlencoded and multipart/form-data | The list has two choices: application/json and application/x-www-form-urlencoded [src: atlas:repository-webhooks#R14] | outdated case | Update the list in T025? |
| 9 | repository-webhooks | T027 [src: import:qa/sources/old-cases.csv#T027] | An existing webhook has a "Hook Type" dropdown to change the type | The Update Webhook page has no "Hook Type" dropdown; the type is fixed by the page address | not in app | Remove T027, or is changing type a wanted feature? |
| 10 | repository-webhooks | T030 [src: import:qa/sources/old-cases.csv#T030] | application/x-www-form-urlencoded is the default content type | application/json is the default [src: atlas:repository-webhooks#R14] | outdated case | Update the default in T030? |
| 11 | repository-webhooks | T032 [src: import:qa/sources/old-cases.csv#T032] | The HTTP Method list also has PUT | The list has only POST and "GET (not recommended; only suitable for small payloads)" [src: atlas:repository-webhooks#R14] | outdated case | Update the list in T032? |
| 12 | repository-webhooks | T034 [src: import:qa/sources/old-cases.csv#T034] | "Removing a webhook deletes its settings and delivery log. Continue?" | "Removing a webhook deletes its settings and delivery history. Continue?" [src: atlas:repository-webhooks#M5] | outdated case | Update the dialog text in T034? |
| 13 | repository-webhooks | T037 [src: import:qa/sources/old-cases.csv#T037] | After Update Webhook you are taken back to the list | You stay on the webhook's page and see "The webhook has been updated." [src: atlas:repository-webhooks#M2] | outdated case | Update the expected result of T037? |
| 14 | repository-webhooks | T039 [src: import:qa/sources/old-cases.csv#T039] | Feishu form has Target URL and an Authorization Header field | Feishu form has Target URL, Webhook name, Active and Secret; no Authorization Header [src: atlas:repository-webhooks#R13] | outdated case | Update the expected fields of T039? |

## Matches the app
- T001: heading text and "Add Webhook" button [src: atlas:repository-webhooks]
- T002: type list and order [src: atlas:repository-webhooks]
- T004: Branch filter starts with * (live)
- T005: HTTP Method choices (live)
- T007: two content types (live)
- T008: removal message, only the capital W differs from [src: atlas:repository-webhooks#M4] (live)
- T009: help text, only a space around * differs (live)
- T010: three branch filter examples [src: atlas:repository-webhooks]
- T015: Discord fields (live)
- T017: Matrix fields, m.notice default (live)
- T018: DingTalk fields, no Secret (live)
- T020: Packagist fields (live)
- T021: Gogs fields, application/json (live)
- T023: "Unnamed Webhook" with URL in list (live)
- T024: changes shown after saving (live; also [src: atlas:repository-webhooks#R4])
- T026: "The webhook has been added." [src: atlas:repository-webhooks#M1]
- T028: four event groups [src: atlas:repository-webhooks]
- T029: Issues event text [src: atlas:repository-webhooks]
- T031: settings menu [src: atlas:repository-webhooks]
- T033: three buttons (live)
- T035: Feishu fields incl. Secret (live)
- T036: Teams fields, no Secret (live)
- T038: WeCom fields (live)
- T040: Slack optional fields in order (live)

## Not checked
- person needed (the browser's own validation bubble can't be read by the driver; atlas R2 notes the same): T012, T013

## Also seen
- Matrix: Authorization Header is marked required; Telegram has an extra optional Thread ID.
- Edge: a Branch filter of "{main" is refused with the message "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." (seen on a Slack-type webhook).
- Webhooks added via Slack without a name: the list shows "Unnamed Webhook".

## Flagged text
None.
