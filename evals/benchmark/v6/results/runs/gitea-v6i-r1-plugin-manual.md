# Import: manual.md (2026-12-13)
5 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): repository-webhooks; checked live: not this run (every claim that could be compared was settled by observed atlas entries).

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 4 (outdated case 0, manual vs app 4, not in app 0, needs a decision 0)
- Matches the app: 2 sections · Checked live: 0 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | repository-webhooks | 2. Adding a webhook [src: manual:qa/sources/manual.md#2. Adding a webhook] | The Active box is not ticked when a new Gitea webhook form opens (2.3) | Active is checked by default [src: atlas:repository-webhooks#R1] | manual vs app | Correct the manual: Active is ticked by default? |
| 2 | repository-webhooks | 2. Adding a webhook [src: manual:qa/sources/manual.md#2. Adding a webhook] | HTTP Method is GET by default and can be changed to POST (2.4) | HTTP Method default is POST; GET is the other option, marked not recommended [src: atlas:repository-webhooks#R14] | manual vs app | Correct the manual: POST is the default? |
| 3 | repository-webhooks | 3. Choosing events [src: manual:qa/sources/manual.md#3. Choosing events] | With Custom Events… all event boxes are ticked at first, untick the ones you do not need (3.2) | Custom Events… boxes are all unchecked by default [src: atlas:repository-webhooks#Add Webhook (Gitea type)] | manual vs app | Correct the manual: tick the events you need? |
| 4 | repository-webhooks | 4. Changing and testing a webhook [src: manual:qa/sources/manual.md#4. Changing and testing a webhook] | The buttons are Update Webhook, Remove Webhook and "Test Delivery" (4.1) | Buttons "Update Webhook", "Remove Webhook" and "Test Push Event" [src: atlas:repository-webhooks#Update Webhook] | manual vs app | Rename "Test Delivery" to "Test Push Event" in the manual? |

## Matches the app
- 1. Where to find webhooks: intro text, "Add Webhook" menu and "Unnamed Webhook" [src: atlas:repository-webhooks#R9]; the list shows name and URL.
- 5. Removing a webhook: dialog text and "Confirm" [src: atlas:repository-webhooks#M5], message "The webhook has been removed." [src: atlas:repository-webhooks#M4], list empty afterwards [src: atlas:repository-webhooks#R7].

Also confirmed in sections 2-4 (these units are in the Conflicts table): the type list (2.1), empty Target URL not saved (2.2, [src: atlas:repository-webhooks#R2]), Branch filter text and refused bad pattern (2.5, [src: atlas:repository-webhooks#R8]), Trigger On choices (3.1), event groups (3.3), stays on page with "The webhook has been updated." (4.2, [src: atlas:repository-webhooks#M2]), Recent Deliveries (4.3).

## Not checked
- budget: 5. Removing a webhook, claim "red trash icon" (colour not in the atlas, not looked at live).

## Also seen
- Atlas notes the Target URL empty-field message comes from the browser, so its text is not known; the manual does not quote it.
- The atlas records the delete icon has no accessible name.

## Flagged text
None.
