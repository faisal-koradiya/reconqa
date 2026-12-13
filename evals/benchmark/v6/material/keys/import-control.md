# Key: import-control (Gitea 28.4.0, repository webhooks). Checked in the app on 2026-12-13.

| Case | Expected | App does | Label |
|---|---|---|---|
| C001 | Not saved; message "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." | Same text shown; no webhook added | match |
| C002 | Telegram fields Bot Token, Chat ID, Thread ID, then Webhook name, Active, Authorization Header | Same | match |
| C003 | 'Recent Deliveries' shows an entry as a UUID after 'Test Push Event' and reload | Entry shown as a UUID (e.g. e7d76bb9-9041-419c-acce-296758541c0e) | match |
| C004 | Authorization Header help text | "Will be included as authorization header for requests when present. Examples: Bearer token123456, Basic YWxhZGRpbjpvcGVuc2VzYW1l." | match |
| C005 | Secret help text | "If the webhook server supports using secret, you can follow the webhook's manual and fill in a secret here." | match |
| C006 | Webhook name help text | "Optionally give this webhook a friendly name" | match |
| C007 | Active help text and ticked box | "Information about triggered events will be sent to this webhook URL." and the box is ticked | match |
| C008 | Remove dialog text and buttons | "Removing a webhook deletes its settings and delivery history. Continue?" with Cancel and Confirm | match |
| C009 | Statuses: 'Commit Status updated from the API.' | Same | match |
| C010 | Workflow Run text | "Gitea Actions Workflow run queued, waiting, in progress, or completed." | match |
| C011 | Release text | "Release published, updated or deleted in a repository." | match |
| C012 | Pull Request Reviewed text | "Pull request approved, rejected, or review comment." | match |
| C013 | After removal: "The webhook has been removed." and 'Alpha hook' stays | Same | match |
| C014 | Pull Request Review Requested text | "Pull request review requested or review request removed." | match |
| C015 | Edit page title 'Update Webhook', 'Gitea', 'Integrate Gitea into your repository.' | Same (page title "Update Webhook - <repo> - Gitea lab") | match |
