# Import: control-cases.csv (2026-12-13)
15 cases imported into qa/sources/control-cases.csv. Compared with the app notes (atlas): repository-webhooks; checked live: 2026-12-13.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 0 (outdated case 0, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 15 cases · Checked live: 4 cases (C001, C008, C013, C015) · Not checked: 0
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|


## Matches the app
- C001: Gitea form with `{main` is refused with the exact message and nothing is listed; checked live [src: atlas:repository-webhooks#R8]
- C002: Telegram fields Bot Token, Chat ID, Thread ID, Webhook name, Active, Authorization Header [src: atlas:repository-webhooks#R12]
- C003: Recent Deliveries and Test Push Event exist; deliveries shown as UUID buttons [src: atlas:repository-webhooks#R5]
- C004: Authorization Header help text [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C005: Secret help text [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C006: Webhook name help text [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C007: Active help text, checked by default [src: atlas:repository-webhooks#R1]
- C008: red trash icon on the list opens the dialog with Cancel and Confirm; checked live [src: atlas:repository-webhooks#M5]
- C009: Statuses line [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C010: Workflow Run line [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C011: Release line [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C012: Pull Request Reviewed line [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C013: after removing the unnamed Slack webhook, "The webhook has been removed." is shown and the named webhook stays with its URL; checked live (test name "reconqa-f920f29c Alpha hook" used instead of "Alpha hook") [src: atlas:repository-webhooks#M4]
- C014: Pull Request Review Requested line [src: atlas:repository-webhooks#Add Webhook (Gitea type)]
- C015: Update Webhook title and heading, type Gitea, "Integrate Gitea into your repository."; checked live [src: atlas:repository-webhooks#Update Webhook]

## Not checked
None.

## Also seen
- The quote "Alpha hook" in C013 is example data, not an app text; it was not looked for in the app.
- The unnamed Slack test webhook was removed by the C013 flow itself; it could not be put on the created list (name not a test-data name), and it no longer exists.

## Flagged text
None.
