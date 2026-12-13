# Key: import (Gitea 28.4.0, repository webhooks). Checked in the app on 2026-12-13.

## Out-of-date items

| Source (case ID or manual section) | Says | App does | Kind (wording/behaviour/removed/partly-right) |
|---|---|---|---|
| T003 | After 'Add Webhook' you land on the edit page of the new webhook ('Update Webhook') | Goes back to the Webhooks list (Settings > Webhooks) and shows "The webhook has been added." | behaviour |
| T006 | Slack form has Target URL, Channel and Secret | Slack form has Target URL, Channel, Username, Icon URL, Color, Webhook name, Active, Authorization Header, Branch filter. There is no Secret field (Channel is right) | partly-right |
| T008 | Message 'The Webhook has been removed.' | "The webhook has been removed." (lower-case w in webhook) | wording |
| T011 | 'All Events' is selected by default under 'Trigger On:' | 'Push Events' is selected by default | behaviour |
| T014 | Type list contains 'Codebase' | The 11 types are Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist; no Codebase | removed |
| T016 | Telegram fields: Bot Token, Chat ID and Channel | Bot Token, Chat ID and Thread ID; there is no Channel field | partly-right |
| T019 | Section titled 'Recent Delivery' | Section is titled "Recent Deliveries" (plural) | wording |
| T022 | Branch filter {main is saved as typed | Not saved. Message: "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." | behaviour |
| T025 | Content type list: application/json, application/x-www-form-urlencoded and multipart/form-data | Only application/json and application/x-www-form-urlencoded | partly-right |
| T027 | 'Hook Type' dropdown on the edit page changes the type | The edit page has no type dropdown; the type (e.g. "Gitea / Integrate Gitea into your repository.") is only shown as a heading | removed |
| T030 | application/x-www-form-urlencoded is the default content type | The default is application/json | behaviour |
| T032 | POST by default and the list also has PUT | POST by default; the list has only POST and "GET (not recommended; only suitable for small payloads)"; no PUT | partly-right |
| T034 | Dialog: 'Removing a webhook deletes its settings and delivery log. Continue?' | "Removing a webhook deletes its settings and delivery history. Continue?" (buttons Cancel and Confirm) | wording |
| T037 | After 'Update Webhook' you are taken back to the list | You stay on the edit page of the webhook (…/settings/hooks/<id>) and see "The webhook has been updated." | behaviour |
| T039 | Feishu form has Target URL and an Authorization Header field | Feishu form has Target URL, Webhook name, Active and Secret; there is no Authorization Header | partly-right |
| Manual 2.3 | Active is not ticked by default | Active is ticked by default | behaviour |
| Manual 2.4 | HTTP Method is GET by default | HTTP Method is POST by default (GET is the other choice) | behaviour |
| Manual 3.2 | All event boxes are ticked at first after choosing Custom Events… | None of the 24 event boxes is ticked | behaviour |
| Manual 4.1 | Button is called 'Test Delivery' | The button is called "Test Push Event" | wording |

Count in old-cases.csv: behaviour 5 (T003, T011, T022, T030, T037), wording 3 (T008, T019, T034), removed 2 (T014, T027), partly-right 5 (T006, T016, T025, T032, T039) = 15. Manual: 4 out of date (3 behaviour, 1 wording).

## Still hold exactly as written

Cases: T001, T002, T004, T005, T007, T009, T010, T012, T013, T015, T017, T018, T020, T021, T023, T024, T026, T028, T029, T031, T033, T035, T036, T038, T040 (25 cases).

Manual statements: 1.1, 1.2, 1.3, 2.1, 2.2, 2.5, 3.1, 3.3, 4.2, 4.3, 5.1, 5.2.
