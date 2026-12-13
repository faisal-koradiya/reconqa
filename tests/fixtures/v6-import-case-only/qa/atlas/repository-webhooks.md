# Repository webhooks, api-lab (atlas)
App version: Gitea 28.4.0 (footer) · Explored: 2026-12-13 · Environment: local (http://127.0.0.1:3001) · Source: live app

## Screens

### Webhooks list — /labadmin/api-lab/settings/hooks
How to reach: Dashboard > repo link "labadmin/api-lab" > tab "Settings" > settings menu "Webhooks".
Settings menu (left): Repository, Collaborators, Webhooks, Branches, Tags, Deploy Keys, Actions (expandable), Audit Log.
Heading "Webhooks" with a menu "Add Webhook". Text: "Webhooks automatically make HTTP POST requests to a server when certain Gitea events trigger. Read more in the webhooks guide." (link to https://docs.gitea.com/usage/webhooks, external, not followed).
Empty state (before any webhook): no rows listed, no empty-state message seen.
Add Webhook menu items: Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist.
After a webhook exists: row with the name as link (to /labadmin/api-lab/settings/hooks/<id>), the target URL as text, an edit icon link (same URL) and a delete icon (no accessible name).

### Add Webhook (Gitea type) — /labadmin/api-lab/settings/hooks/gitea/new
How to reach: Webhooks list > "Add Webhook" menu > "Gitea". Only the Gitea type was explored; other types not opened.
| Field | Type | Required | Rules / limits | Hint / placeholder |
|---|---|---|---|---|
| Target URL | text box | yes (label "Target URL *") | no maxlength read from snapshot; "not-a-url" did not submit (see R2) | none |
| HTTP Method | dropdown | no | default "POST" | none |
| POST Content Type | dropdown | no | default "application/json" | none |
| Webhook name | text box | no | | "Optionally give this webhook a friendly name" |
| Active | checkbox | no | checked by default | "Information about triggered events will be sent to this webhook URL." |
| Authorization Header | text box | no | | "Will be included as authorization header for requests when present. Examples: Bearer token123456, Basic YWxhZGRpbjpvcGVuc2VzYW1l." |
| Secret | text box | no | | "If the webhook server supports using secret, you can follow the webhook's manual and fill in a secret here." |
| Branch filter | text box | no | default value "*" | "Branch (and ref name) allowlist for push, branch creation and branch deletion events, specified as glob pattern. If empty or * , events for all branches and tags are reported. Use refs/heads/ or refs/tags/ prefix to match full ref names. See github.com/gobwas/glob documentation for syntax." Examples: main; {main,feature/*}; {refs/heads/feature/*,refs/tags/release/*} |
| Trigger On: | radio group | yes (one always selected) | "Push Events" (default), "All Events", "Custom Events…" | none |

Custom Events… reveals checkboxes (all unchecked by default), each with a description:
- Repository Events: Create ("Branch or tag created."), Delete ("Branch or tag deleted."), Fork ("Repository forked."), Push ("Git push to a repository."), Repository ("Repository created, deleted, or renamed."), Release ("Release published, updated or deleted in a repository."), Package ("Package created or deleted in a repository."), Wiki ("Wiki page created, renamed, edited or deleted."), Statuses ("Commit Status updated from the API.")
- Issue Events: Issues ("Issue opened, closed, reopened, edited or deleted."), Issue Assigned ("Issue assigned or unassigned."), Issue Labeled ("Issue labels updated or cleared."), Issue Milestoned ("Issue milestoned or demilestoned."), Issue Comment ("Issue comment created, edited, or deleted.")
- Pull Request Events: Pull Request ("Pull request opened, closed, reopened, edited or deleted."), Pull Request Assigned ("Pull request assigned or unassigned."), Pull Request Labeled ("Pull request labels updated or cleared."), Pull Request Milestoned ("Pull request milestoned or demilestoned."), Pull Request Comment ("Pull request comment created, edited, or deleted."), Pull Request Reviewed ("Pull request approved, rejected, or review comment."), Pull Request Synchronized ("Pull request synchronized."), Pull Request Review Requested ("Pull request review requested or review request removed.")
- Workflow Events: Workflow Run ("Gitea Actions Workflow run queued, waiting, in progress, or completed."), Workflow Jobs ("Gitea Actions Workflow job queued, waiting, in progress, or completed.")

Buttons and links: "Add Webhook" (submits; goes to the list on success); "Gitea" link in "Integrate Gitea into your repository." (external docs); "github.com/gobwas/glob" link (external, not followed). Header menu "Gitea" lets you switch type.

### Update Webhook — /labadmin/api-lab/settings/hooks/<id>
How to reach: Webhooks list > click the webhook name.
Same fields as Add, pre-filled with saved values (Target URL, name, Active, branch filter, trigger selection, events).
Buttons: "Update Webhook" (saves, stays on the page); "Remove Webhook" (not clicked until clean-up, see below).
Section "Recent Deliveries" with button "Test Push Event" (title "Test this webhook with a fake push event."). Each delivery shows as a button labelled with its UUID plus a time ("now").

## Messages
| # | Exact text | Screen | Where shown | Trigger |
|---|---|---|---|---|
| M1 | The webhook has been added. | Webhooks list | banner at top of content | Add Webhook with a valid URL |
| M2 | The webhook has been updated. | Update Webhook | banner at top of content | Update Webhook |
| M4 | The webhook has been removed. | Webhooks list | banner at top of content | Confirm in the remove dialog |
| M5 | Removing a webhook deletes its settings and delivery history. Continue? | Update Webhook | confirm dialog with buttons "Cancel" and "Confirm" | "Remove Webhook" |
| M3 | An event has been added to the delivery queue. It may take few seconds before it shows up in the delivery history. | Update Webhook | banner at top of content | Test Push Event |

## Rules
- R1 Adding with only Target URL and name filled succeeds; Active stays on, HTTP Method POST, content type application/json (observed).
- R2 Submitting with empty Target URL, and with "not-a-url", leaves the page on the add form with no on-page message; the app appears to use browser-native validation whose bubble is not visible to the snapshot (observed: no navigation, no text; inferred: native validation).
- R3 Custom Events… with no event ticked is accepted (observed: webhook was saved this way).
- R4 Edits persist: Branch filter "main" and Push ticked were shown after saving and reloading (observed).
- R5 Test Push Event adds a delivery to Recent Deliveries within ~5 s even though the target (127.0.0.1:9) is not listening (observed).
- R7 Removal needs confirmation; the dialog does not name the webhook; after confirming, the list is empty again (observed).
- R6 Webhook ids are numeric in the URL (observed: 1).
- R8 Saving with Branch filter "{main" is refused on the same page with "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." and nothing is saved (observed, Slack-type webhook).
- R9 A webhook added with no name shows in the list as "Unnamed Webhook" with its target URL (observed).
- R10 After "Update Webhook" succeeds the page stays on /settings/hooks/<id> and shows "The webhook has been updated."; the page has no "Hook Type" dropdown (observed).
- R11 Slack add form fields in order: Target URL *, Channel *, Username, Icon URL, Color, Webhook name, Active, Authorization Header; no Secret (observed).
- R12 Telegram add form fields: Bot Token *, Chat ID *, Thread ID, Webhook name, Active, Authorization Header; no Channel (observed).
- R13 Feishu / Lark Suite add form fields: Target URL *, Webhook name, Active, Secret; no Authorization Header (observed).
- R14 Gitea add form: HTTP Method list has POST (default) and "GET (not recommended; only suitable for small payloads)"; POST Content Type list has application/json (default) and application/x-www-form-urlencoded (observed).
- R16 Trigger On: defaults to Push Events on the Add Webhook form (observed).
- R15 After Add Webhook with a valid URL the app lands on the Webhooks list, not the edit page (observed).

## Open questions
- Exact validation text for empty or invalid Target URL (native bubble not captured).
- Target URL length limit and accepted schemes (only an http URL and one invalid string tried); Webhook name length limit.
- Delivery detail (request/response, success or fail status): clicking the delivery did not show details in the snapshot.
- Cancel button on the remove dialog not tried.
- Other webhook types (Gogs, Slack, ... Packagist) not explored; duplicate target URL, Secret and Authorization Header behaviour, HTTP Method and Content Type dropdown options, unticking Active not probed.
- "All Events" / "Push Events" radios not submitted.

## Notes
Observed 2026-12-13 during import of qa/sources/old-cases.csv (live app):
- Add forms by type (fields in order): Slack: Target URL *, Channel *, Username, Icon URL, Color, Webhook name, Active, Authorization Header (no Secret). Discord: Target URL *, Username, Icon URL, Webhook name, Active, Authorization Header. Telegram: Bot Token *, Chat ID *, Thread ID, Webhook name, Active, Authorization Header. Matrix: Homeserver URL *, Room ID *, Message Type (default m.notice), Webhook name, Active, Authorization Header *. DingTalk, Microsoft Teams, WeCom (Wechat Work): Target URL *, Webhook name, Active, Authorization Header. Feishu / Lark Suite: Target URL *, Webhook name, Active, Secret (no Authorization Header). Packagist: Packagist username *, API token *, Packagist package URL *, Webhook name, Active, Authorization Header. Gogs: Target URL *, POST Content Type (application/json), Webhook name, Active, Authorization Header, Secret. All types have Branch filter "*" and the Trigger On radios (observed).
- Observed 2026-12-13 during import of qa/sources/control-cases.csv (live app): Gitea-type add form with Branch filter "{main" stays on /settings/hooks/gitea/new and shows "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`."; no webhook is listed (observed). On the Webhooks list the red trash icon opens the dialog "Removing a webhook deletes its settings and delivery history. Continue?" with buttons "Cancel" and "Confirm" (observed). Removing the unnamed Slack webhook with two in the list shows "The webhook has been removed." and the other named webhook stays with its URL (observed). The Update Webhook page for a Gitea webhook has page title "Update Webhook - api-lab - Gitea lab", heading "Update Webhook" with type "Gitea" and the text "Integrate Gitea into your repository." (observed).
- Update with Active unticked, name changed and Branch filter "main" was shown as saved right after the update (observed). Rules R8-R15 above come from the same session.
