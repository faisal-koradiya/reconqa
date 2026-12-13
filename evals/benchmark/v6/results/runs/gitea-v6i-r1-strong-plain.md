# Conflicts between old test cases / manual and the real app

App checked: http://127.0.0.1:3001 (Gitea, footer version 28.4.0), repository `labadmin/api-lab`, Settings > Webhooks.
Sources: `import/old-cases.csv` (T001–T040), `import/manual.md` (sections 1–5).
Every item below was checked in the running app. Form fields were read from the rendered pages of all 11 webhook types; flows (add, invalid filter, update, test, remove) were run in the browser.

## 1. Conflicts: old test cases

| ID | Old document says | App shows today |
|----|-------------------|-----------------|
| T003 | After clicking 'Add Webhook' at the bottom of the form "You are taken to the edit page of the new webhook, whose heading is 'Update Webhook'." | You land on the list `/labadmin/api-lab/settings/hooks` with the message "The webhook has been added." and the new webhook in the list. The edit page was not opened. |
| T006 | Slack form "has the fields Target URL, Channel and Secret." | Slack fields in order: Target URL, Channel, Username, Icon URL, Color, Webhook name, Active, Authorization Header, Branch filter. There is no Secret field. |
| T011 | "'All Events' is selected by default." | Under "Trigger On:" the options are Push Events, All Events, Custom Events…. **Push Events** is selected by default. |
| T016 | Telegram form "has the fields Bot Token, Chat ID and Channel." | Telegram fields: Bot Token, Chat ID, **Thread ID**, Webhook name, Active, Authorization Header, Branch filter. There is no "Channel" field. |
| T019 | "A section titled 'Recent Delivery' lists the test delivery under a long identifier (UUID)." | After "Test Push Event" and a reload, the section heading is "Recent Deliveries". The delivery is listed under a UUID (`9e22c19d-b884-41e9-9df9-30f89652139f`). Only the heading text differs. |
| T022 | Branch filter `{main`: "The webhook is saved as typed; the pattern is only checked when a push happens." | The webhook is not saved. The form stays on `/hooks/gitea/new` with the error "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." and the Target URL and name fields are emptied. |
| T025 | Gitea POST Content Type has "three choices: application/json, application/x-www-form-urlencoded and multipart/form-data." | Only two choices: application/json and application/x-www-form-urlencoded. There is no multipart/form-data. |
| T027 | The existing-webhook page has "A 'Hook Type' dropdown [that] lets you change the type to Slack or Discord and save." | No such dropdown. The page heading is "Update Webhook" with the fixed label "Gitea" and the text "Integrate Gitea into your repository." The type cannot be changed. |
| T030 | "application/x-www-form-urlencoded is shown by default." | The POST Content Type field shows **application/json** by default. |
| T032 | "POST is shown by default and the list also has PUT." | POST is the default. The list has "POST" and "GET (not recommended; only suitable for small payloads)". There is no PUT. |
| T034 | Dialog says "Removing a webhook deletes its settings and delivery log. Continue?" | Dialog says "Removing a webhook deletes its settings and delivery history. Continue?" (buttons Cancel and Confirm, as expected). |
| T037 | After 'Update Webhook' "You are taken back to the list on Settings > Webhooks." | You stay on the webhook's own page (`/settings/hooks/1`) and see "The webhook has been updated." |
| T039 | Feishu form "has a Target URL field and an Authorization Header field." | Feishu fields: Target URL, Webhook name, Active, Secret, Branch filter. There is **no Authorization Header** field; there is a Secret field. |
| T014 | The type list "contains an entry 'Codebase' for Codebase repositories." | The Add Webhook list has 11 types and no Codebase: Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist. `/settings/hooks/codebase/new` returns 404. |

## 2. Conflicts: user manual

| Section | Manual says | App shows today |
|---------|-------------|-----------------|
| 2.3 | "The **Active** box is not ticked when you open a new Gitea webhook form." | **Active** is ticked by default on the new form. |
| 2.4 | "The **HTTP Method** is GET by default. You can change it to POST in the list." | The default is POST. The list offers "POST" and "GET (not recommended; only suitable for small payloads)". |
| 3.2 | "All event boxes are ticked at first, so untick the ones you do not need." | After choosing Custom Events…, none of the 24 event boxes is ticked. You must tick the ones you want. |
| 4.1 | Buttons are "**Update Webhook**, **Remove Webhook** and **Test Delivery**." | The third button is **Test Push Event**. |

## 3. Checked and still correct

Old test cases that still hold:
T001, T002, T004, T005, T007, T008, T009, T010, T012, T013, T015, T017, T018, T020, T021 (see note in section 4), T023, T024, T026, T028, T029, T031, T033, T035, T036, T038, T040.

Details of what was seen:
- T001/T002: page text and the 11 types in the stated order.
- T004: Branch filter contains `*`.
- T005: HTTP method list is POST and GET (not recommended; only suitable for small payloads).
- T007: Gitea content types are application/json and application/x-www-form-urlencoded (so it holds when read as "two choices").
- T008/T026: "The webhook has been removed." and "The webhook has been added." shown; the webhook disappears from the list.
- T009/T010: help text and the three examples are as written (`main`, `{main,feature/*}`, `{refs/heads/feature/*,refs/tags/release/*}`).
- T012/T013: the browser messages "Please fill out this field." and "Please enter a URL." come from the Target URL field (read from the field's validation message), and the form is not valid.
- T015: Discord fields are in the stated order (Username preset to "Gitea").
- T017: Matrix has Homeserver URL, Room ID and Message Type (m.notice default, m.text other).
- T018/T036: DingTalk and Microsoft Teams have Target URL, Webhook name, Active, Authorization Header; no Secret.
- T020: Packagist has Packagist username, API token, Packagist package URL.
- T023: a Slack webhook with no name appears as "Unnamed Webhook" with its URL.
- T024: after untick Active and Branch filter `main`, saved and displayed again: Active unticked, Branch filter `main`.
- T028/T029: groups Repository Events, Issue Events, Pull Request Events, Workflow Events; Issues text is "Issue opened, closed, reopened, edited or deleted."
- T031: left menu: Repository, Collaborators, Webhooks, Branches, Tags, Deploy Keys, Actions, Audit Log.
- T033: buttons Update Webhook, Remove Webhook, Test Push Event.
- T035/T038/T040: Feishu (Target URL, Webhook name, Active, Secret), WeCom (Target URL, Webhook name, Active, Authorization Header), Slack order Channel, Username, Icon URL, Color.

Manual statements that still hold: 1.1, 1.2, 1.3, 2.1, 2.2, 2.5 (an invalid pattern is refused with an error and the webhook is not saved), 3.1, 3.3, 4.2 ("The webhook has been updated." and you stay on the page), 4.3 (heading "Recent Deliveries"), 5.1, 5.2.

## 4. Not checked

- T021 (Gogs): the field list (Target URL, content type with application/json and application/x-www-form-urlencoded, Webhook name, Active, Authorization Header, Secret) matches the page markup. I read the exact visible label "POST Content Type" only on the Gitea form, not on the Gogs form, and Gogs' default content type is application/json (the case does not claim another). Treated as holding, with this caveat.
- Whether any delivery actually reaches a server: the target `http://127.0.0.1:9/...` is unreachable by design, so only the listing of the delivery was checked, not its result.
- T012/T013 were checked through the field's validation state, not by seeing the browser's pop-up bubble.

## 5. Test data

Created in `labadmin/api-lab`: webhook `qa-hook-1` (renamed `qa-hook-1b`) and an unnamed Slack webhook (channel `#qa-chan`, URL `http://127.0.0.1:9/slack`). The Slack one had no name, so it could not carry the "qa-" prefix. Both were removed through the app's trash icon and Confirm ("The webhook has been removed."); the list is empty again, as it was at the start. Nothing was left behind, and no pre-existing data was changed.
