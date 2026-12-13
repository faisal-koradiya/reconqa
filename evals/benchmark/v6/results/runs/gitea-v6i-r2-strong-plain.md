# Conflicts: old test cases and manual vs. the real app

App: http://127.0.0.1:3001, repository `labadmin/api-lab`, Settings > Webhooks (`/labadmin/api-lab/settings/hooks`).
All checks were done in the running app. The repository had no webhooks at the start.

## 1. Conflicts

### Test cases (import/old-cases.csv)

| ID | Old document says | App shows |
|---|---|---|
| T003 | After adding a Gitea webhook "You are taken to the edit page of the new webhook, whose heading is 'Update Webhook'." | You are taken to the list `/labadmin/api-lab/settings/hooks`, with the message "The webhook has been added." The edit page (heading "Update Webhook") only opens when you click the webhook's name. |
| T006 | Slack form has "Target URL, Channel and Secret". | Slack form has Target URL, Channel, Username, Icon URL, Color, Webhook name, Active, Authorization Header, Branch filter and Trigger On. There is no Secret field. Channel is required: the browser refuses an empty one with "Please fill out this field." |
| T008 | Message 'The Webhook has been removed.' | "The webhook has been removed." (lowercase "w") |
| T011 | "'All Events' is selected by default." | "Push Events" is selected by default. "All Events" and "Custom Events…" are not. |
| T014 | The type list contains an entry 'Codebase'. | No "Codebase" entry. The list is: Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist. |
| T016 | Telegram form has "Bot Token, Chat ID and Channel". | Telegram form has Bot Token, Chat ID, Thread ID, Webhook name, Active, Authorization Header, Branch filter. There is no "Channel"; there is "Thread ID". |
| T019 | Section titled 'Recent Delivery'. | The heading is "Recent Deliveries". After "Test Push Event" and a reload, the delivery was listed under the identifier `aba53df8-8dec-4f66-9111-07cfc12a7434` (a UUID, so that part holds). |
| T022 | `{main` in Branch filter "is saved as typed; the pattern is only checked when a push happens." | The form is not saved. The page stays on `/settings/hooks/gitea/new` with the error "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." |
| T025 | POST Content Type has three choices: application/json, application/x-www-form-urlencoded and multipart/form-data. | Only two choices: "application/json" and "application/x-www-form-urlencoded". There is no multipart/form-data. |
| T027 | A 'Hook Type' dropdown on an existing webhook lets you change the type. | There is no Hook Type dropdown. The page only shows the type as a label next to the heading ("Update Webhook / Gitea"). The type cannot be changed. |
| T030 | "application/x-www-form-urlencoded is shown by default." | "application/json" is shown by default. |
| T032 | HTTP Method: "POST is shown by default and the list also has PUT." | POST is the default, but the other choice is "GET (not recommended; only suitable for small payloads)". There is no PUT. |
| T034 | Dialog says 'Removing a webhook deletes its settings and delivery log. Continue?' | "Removing a webhook deletes its settings and delivery history. Continue?" The buttons Cancel and Confirm are as described. |
| T037 | After "Update Webhook" you are "taken back to the list on Settings > Webhooks". | You stay on the same page (`/settings/hooks/1`) and the message "The webhook has been updated." is shown. |
| T039 | Feishu form has "a Target URL field and an Authorization Header field". | The Feishu form has Target URL, Webhook name, Active, Secret, Branch filter and Trigger On. There is no Authorization Header field. |

### User manual (import/manual.md)

| Section | Manual says | App shows |
|---|---|---|
| 2.3 | "The **Active** box is not ticked when you open a new Gitea webhook form." | Active is ticked when the new form opens. |
| 2.4 | "The **HTTP Method** is GET by default. You can change it to POST in the list." | POST is the default. The other choice is "GET (not recommended; only suitable for small payloads)". |
| 3.2 | "All event boxes are ticked at first, so untick the ones you do not need." | After choosing "Custom Events…", no event box is ticked. You tick the ones you need. |
| 4.1 | The buttons are "Update Webhook, Remove Webhook and Test Delivery". | The buttons are "Update Webhook", "Remove Webhook" and "Test Push Event". There is no "Test Delivery". Test Push Event shows: "An event has been added to the delivery queue. It may take few seconds before it shows up in the delivery history." |

## 2. Checked and still true

### Test cases
T001, T002, T004, T005, T007, T009, T010, T012, T013, T015, T017, T018, T020, T021, T023, T024, T026, T028, T029, T031, T033, T035, T036, T038, T040.

Notes on some of them:
- T012 / T013: empty Target URL gives "Please fill out this field."; "not a url" gives "Please enter a URL."; nothing is created.
- T023: the list shows "Unnamed Webhook http://127.0.0.1:9/slack". The Slack form needs a Channel before it saves (the case steps do not mention this). The step still works once a Channel is given.
- T026: "The webhook has been added." is shown above the list.
- T031: left menu is Repository, Collaborators, Webhooks, Branches, Tags, Deploy Keys, Actions, Audit Log.
- T033: buttons are Update Webhook, Remove Webhook, Test Push Event.
- T040: Slack fields below Target URL are Channel, Username, Icon URL, Color, in that order.
- T005: HTTP Method choices are POST and "GET (not recommended; only suitable for small payloads)".
- T009: the help text is longer than the case quotes (it also has "Use refs/heads/ or refs/tags/ prefix…"). The quoted parts are present.

### Manual
1.1, 1.2, 1.3, 2.1, 2.2, 2.5 (error shown and webhook not saved), 3.1, 3.3, 4.2, 4.3 ("Recent Deliveries"), 5.1 (dialog text and Confirm button), 5.2.

## 3. Not checked

- T022 second half and manual 2.5 about patterns checked "when a push happens": not tested, because a real push would change the repository. The app now refuses the bad pattern at save time (see the conflict above).
- Delivery contents: I did not open the delivery detail. Only the listing was checked.
- T017 / T021 / T036 / T038 / T018 / T015 / T020 / T035: I only opened these forms and read the fields. I did not save a webhook of these types, because their steps only look at the form.

## 4. Test data

Created in `labadmin/api-lab` (webhooks only):
- `qa-gitea-1`, renamed to `qa-gitea-1b` (Gitea, `http://127.0.0.1:9/hook`).
- An unnamed Slack webhook (`http://127.0.0.1:9/slack`, channel `#qa-chan`).
- One attempt with the name `qa-badfilter` was refused and never saved.

Both saved webhooks were removed through the app, and the list is empty again. Nothing is left over. The test delivery went with the Gitea webhook. I did not change or delete anything else.
