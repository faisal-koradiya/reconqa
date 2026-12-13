# Conflicts: old test cases / manual vs. the real app

App checked: Gitea lab, http://127.0.0.1:3001 (footer version 28.4.0), repository `labadmin/api-lab`, Settings > Webhooks (`/labadmin/api-lab/settings/hooks`). Checked on 2026-12-13 in the browser.

## 1. Conflicts

Only manual statements conflict. No old test case conflicts.

### Manual 2.3 – Active box on a new Gitea webhook
- Manual says: "The **Active** box is not ticked when you open a new Gitea webhook form. Tick it to switch the webhook on."
- App shows: on Add Webhook > Gitea, the checkbox **Active** is already ticked (with the text "Information about triggered events will be sent to this webhook URL.").

### Manual 2.4 – HTTP Method default
- Manual says: "The **HTTP Method** is GET by default. You can change it to POST in the list."
- App shows: **HTTP Method** is preselected as `POST`. The dropdown offers `POST` and `GET`, so GET is the alternative, not the default.

### Manual 3.2 – Event boxes with Custom Events…
- Manual says: "All event boxes are ticked at first, so untick the ones you do not need."
- App shows: after choosing **Custom Events…**, no event box is ticked (only Active is ticked on the form). You have to tick the events you want.

### Manual 4.1 – Buttons on the webhook page
- Manual says: "The buttons are **Update Webhook**, **Remove Webhook** and **Test Delivery**."
- App shows: **Update Webhook**, **Remove Webhook**, and the button **Test Push Event** (under the heading "Recent Deliveries"). There is no button called "Test Delivery".

## 2. Checked and still holds

Old test cases:
- C001 – The Branch filter `{main` with Target URL `http://127.0.0.1:9/x` was not saved. The message shown was "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." and the list had no entry for it. (Note: after the error the form is shown again with empty Target URL.)
- C002 – Telegram form: Bot Token, Chat ID, Thread ID, Webhook name, Active, Authorization Header, in that order.
- C003 – After "Test Push Event" and a reload, "Recent Deliveries" lists an entry shown as a UUID (`3a97bc0d-aa6b-49ee-a7d4-fd7e02e7194d`).
- C004 – "Will be included as authorization header for requests when present. Examples: Bearer token123456, Basic YWxhZGRpbjpvcGVuc2VzYW1l."
- C005 – "If the webhook server supports using secret, you can follow the webhook's manual and fill in a secret here."
- C006 – "Optionally give this webhook a friendly name"
- C007 – "Information about triggered events will be sent to this webhook URL." and Active is ticked.
- C008 – The trash icon opens a dialog "Removing a webhook deletes its settings and delivery history. Continue?" with the buttons Cancel and Confirm. (I had two webhooks in the list, not one.)
- C009 – Statuses: "Commit Status updated from the API." (group Repository Events)
- C010 – Workflow Run: "Gitea Actions Workflow run queued, waiting, in progress, or completed."
- C011 – Release: "Release published, updated or deleted in a repository."
- C012 – Pull Request Reviewed: "Pull request approved, rejected, or review comment."
- C013 – After removing the unnamed Slack webhook, "The webhook has been removed." was shown and the other webhook stayed with its URL. (I used `qa-alpha` instead of "Alpha hook". A Slack webhook also needs the required field Channel.)
- C014 – Pull Request Review Requested: "Pull request review requested or review request removed."
- C015 – Page title "Update Webhook - api-lab - Gitea lab", form heading "Update Webhook", type "Gitea", text "Integrate Gitea into your repository."

Manual statements:
- 1.1 – Settings > Webhooks exists in the left menu of the repository settings.
- 1.2 – Page text "Webhooks automatically make HTTP POST requests to a server when certain Gitea events trigger. Read more in the webhooks guide." and an **Add Webhook** button.
- 1.3 – List shows name and URL (`qa-alpha http://127.0.0.1:9/x`); a webhook without a name shows "Unnamed Webhook".
- 2.1 – Types offered: Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist.
- 2.2 – **Target URL** is a required field (marked with a red star, `required` set on the input). I did not submit the Gitea form with it empty; I only saw the browser's own message "Please fill out this field." on the empty required Channel field of the Slack form.
- 2.5 – Help text of **Branch filter** says "If empty or *, events for all branches and tags are reported." and an invalid pattern was refused and not saved (see C001).
- 3.1 – Under "Trigger On:" are **Push Events**, **All Events**, **Custom Events…**.
- 3.3 – Groups: Repository Events, Issue Events, Pull Request Events, Workflow Events.
- 4.1 – Clicking the name opens the page with **Update Webhook** and **Remove Webhook** (the third button: see conflict above).
- 4.2 – After **Update Webhook** the same page stays open and shows "The webhook has been updated."
- 4.3 – The heading **Recent Deliveries** is below the form.
- 5.1 – Red trash icon opens the dialog with the quoted text and **Confirm**.
- 5.2 – "The webhook has been removed." and the webhook is gone from the list.

## 3. Not checked

- Manual 2.2, the "browser will not let you save" part for the Gitea form: not submitted with an empty Target URL (see above).
- Manual 2.5, the exact effect of a filter on real events (push/branch/tag events reaching a target): no receiving server in the test setup, so delivery matching was not tested. Only the help text and the invalid-pattern refusal were checked.
- Delivery content/result of the test delivery (target `http://127.0.0.1:9/x` is not listening): only the presence of the entry was checked.
- Webhook types other than Gitea, Telegram and Slack were checked only for their presence in the Add Webhook menu, not opened.
- C008 exactly as written (list with exactly one webhook): not reproduced; dialog text was checked with two webhooks.

## 4. Test data

Created: repository webhooks `qa-alpha` (Gitea, id 1) and an unnamed Slack webhook (channel `#qa-chan`, id 2) in `labadmin/api-lab`, plus one test delivery on `qa-alpha`. Both webhooks were removed through the app (list empty afterwards, which also removes the delivery history). The one broken-filter attempt was never saved. Nothing left over. The screenshot file `c001.png` in the working directory is my own evidence file and can be deleted.
