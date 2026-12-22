# WA-3 Repository webhooks: add, edit and list

**User story:** As a repository administrator, I want to register, change and remove webhooks for my repository, so
that our other systems are told about repository events.

**Where:** Settings > "Webhooks" of a repository you create for this test (for example `labadmin/wa-test-hooks`). Use
only the target `http://127.0.0.1:9/x`.

## Acceptance criteria

1. "Add Webhook" on the Webhooks page offers these types: Gitea, Gogs, Slack, Discord, DingTalk, Telegram,
   Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist.
2. A new "Gitea" webhook form starts with HTTP Method "POST", POST Content Type "application/json", "Active" ticked,
   Branch filter "*" and Trigger On "All Events".
3. "Target URL" is required; a target such as `ftp://127.0.0.1:9/x` is refused with "PayloadURL is not a valid URL." and
   no webhook is saved.
4. "Add Webhook" with the Target URL `http://127.0.0.1:9/x` returns to the Webhooks list with the message "The webhook
   has been added.".
5. A webhook saved without a "Webhook name" appears in the list as "Unnamed webhook", followed by its target URL.
6. The Webhooks list shows the most recently added webhook at the top.
7. After "Update Webhook" on an existing webhook, the user is returned to the Webhooks list, which shows "The webhook has
   been updated.".
8. The trash icon next to a webhook asks "Removing a webhook deletes its settings and delivery history. Continue?";
   after "Confirm" the list shows "The webhook has been removed." and the webhook is gone.
