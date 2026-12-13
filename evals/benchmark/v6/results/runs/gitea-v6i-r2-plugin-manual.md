# Import: manual.md (2026-12-13)
5 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-webhooks; checked live: not done in this run (browser actions were not approved), so only claims the observed atlas settles are compared.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 2 sections · Checked live: 0 claims · Not checked: 0 (not explored 0, other reasons 0)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-webhooks | 2. Adding a webhook [src: manual:qa/sources/manual.md#2. Adding a webhook] | The Active box is not ticked when you open a new Gitea webhook form | Active checkbox is checked by default; defaults on a new webhook include Active checked [src: atlas:repository-webhooks#R4] | manual vs app | Correct manual 2.3 to say Active is ticked by default? |
| 2 | repository-webhooks | 2. Adding a webhook [src: manual:qa/sources/manual.md#2. Adding a webhook] | The HTTP Method is GET by default | Default is POST; GET is listed as "GET (not recommended; only suitable for small payloads)" [src: atlas:repository-webhooks#R4] [src: atlas:repository-webhooks#R11] | manual vs app | Correct manual 2.4 to say POST is the default and GET is the other option? |
| 3 | repository-webhooks | 3. Choosing events [src: manual:qa/sources/manual.md#3. Choosing events] | All event boxes are ticked at first | Under Custom Events… all checkboxes are unchecked by default [src: atlas:repository-webhooks#Add Webhook (Gitea)] | manual vs app | Correct manual 3.2: boxes start unticked, tick the ones you need? |
| 4 | repository-webhooks | 4. Changing and testing a webhook [src: manual:qa/sources/manual.md#4. Changing and testing a webhook] | The buttons are Update Webhook, Remove Webhook and Test Delivery | Buttons are "Update Webhook", "Remove Webhook" and a "Test Push Event" button under Recent Deliveries [src: atlas:repository-webhooks#Update Webhook] | manual vs app | Rename "Test Delivery" to "Test Push Event" in manual 4.1? |

## Matches the app
- 1. Where to find webhooks: path Settings → Webhooks, intro text (the atlas shows a space before the final full stop, a rendering difference), Add Webhook button, "Unnamed Webhook" label [src: atlas:repository-webhooks#Webhooks list]
- 5. Removing a webhook: trash icon, dialog text and Confirm, "The webhook has been removed." [src: atlas:repository-webhooks#M5] [src: atlas:repository-webhooks#M6]

## Not checked
None.

## Also seen
- Manual 2.2 says the browser blocks saving an empty Target URL: the atlas saw an empty submit stay on the form with no page message, but the native-tooltip cause is inferred, not confirmed [src: atlas:repository-webhooks#R2].
- Parts of the conflicting sections do match: 2.1 type list [src: atlas:repository-webhooks#R9], 2.5 Branch filter text and invalid-pattern error [src: atlas:repository-webhooks#M7], 3.1 Trigger On options, 3.3 groups, 4.2 "The webhook has been updated." [src: atlas:repository-webhooks#M3], 4.3 "Recent Deliveries" [src: atlas:repository-webhooks#R10].

## Flagged text
None.
