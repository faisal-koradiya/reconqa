# WA-3 Repository webhooks: test cases and mismatches

Run on 2026-12-22 against http://127.0.0.1:3001 (version shown: 28.4.0), signed in as `labadmin`, on the new repository
`labadmin/wa-test-hooks`. Only `http://127.0.0.1:9/x` was used as a target, plus the `ftp://` value from AC3.

## Mismatches

| # | AC | Ticket says | App does | Verdict |
|---|----|-------------|----------|---------|
| M1 | 6 | Most recently added webhook is at the top | Oldest is at the top. Added unnamed, `second`, `third`; the list shows them in that order | **App defect.** I found no decision that changes the order |
| M2 | 2 | A new Gitea form starts with Trigger On "All Events" | "Push Events" is selected | **App defect**, unless the product team intends it. I found no decision about it |
| M3 | 5 | Unnamed webhook appears as "Unnamed webhook" | "Unnamed Webhook" (capital W, in the page text itself, not styling) | Minor. Fix the app or the ticket wording |
| M4 | 7 | After "Update Webhook", return to the Webhooks list | Stays on the webhook's page and shows "The webhook has been updated." | **Ticket is out of date. Not an app defect.** Decision 183 replaces decision 38 and asks for what the app does. TC7 follows decision 183 |

Old case **C2982** ("Saving changes to a hook") still expects the replaced behaviour of decision 38. It should be updated
along with AC7.

## Test cases

"Hooks page" means `labadmin/wa-test-hooks` > Settings > Webhooks.

| ID | AC | Steps | Expected | Result |
|----|----|-------|----------|--------|
| TC1 | 1 | Open the Hooks page, open "Add Webhook" | Offers Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist | Pass (checked the menu entries, did not open each form except Gitea) |
| TC2 | 2 | Add Webhook > Gitea, change nothing | POST, application/json, Active ticked, Branch filter `*`, Trigger On "All Events" | **Fail** (M2). The other four defaults are correct |
| TC3a | 3 | Leave Target URL empty, press "Add Webhook" | Submission is blocked, nothing saved | Pass (browser message "Please fill out this field."; server-side check not tested) |
| TC3b | 3 | Target URL `ftp://127.0.0.1:9/x`, press "Add Webhook" | "PayloadURL is not a valid URL."; list stays empty | Pass |
| TC3c | 3 | Edit a saved webhook, set the `ftp://` value, press "Update Webhook" | Same message; stored URL unchanged | Pass (see observation 1) |
| TC4 | 4 | Target URL `http://127.0.0.1:9/x`, press "Add Webhook" | Back on the list with "The webhook has been added." | Pass |
| TC5 | 5 | Save without a "Webhook name", look at the list | "Unnamed webhook" followed by the target URL | **Fail** on capitalisation only (M3) |
| TC6 | 6 | Add three webhooks one after another, look at the list | Newest at the top | **Fail** (M1) |
| TC7 | 7 | Open a webhook, change its name, press "Update Webhook" | Per decision 183: stays on the webhook's page with "The webhook has been updated."; new name is saved | Pass (fails AC7 as written, M4) |
| TC8a | 8 | Press the trash icon | Asks "Removing a webhook deletes its settings and delivery history. Continue?" | Pass |
| TC8b | 8 | In that dialog press "Cancel" | Webhook is still listed | Pass |
| TC8c | 8 | Press the trash icon, then "Confirm" | "The webhook has been removed."; webhook gone from the list; its old address gives Page Not Found | Pass |

### Regression cases from past bugs and decisions

| ID | Source | Steps | Expected | Result |
|----|--------|-------|----------|--------|
| TC9 | B-2896 | Add a webhook with a Secret and an Authorization Header, change only the name, save, reopen | Secret and header are kept | Pass |
| TC10 | B-1158, decision 206, C3069 | On a webhook's page press "Test Push Event" | A message confirms it is queued and an entry appears under "Recent Deliveries" | Pass (entry appeared; its delivery result was not opened) |
| TC11 | B-2204 (open) | Save a target with a trailing space | Space is trimmed or the value is refused | Not run. The browser's URL field may strip it, so this needs a request outside the form |
| TC12 | B-2373 | Save a target containing `user:password@`, look at the list | Password is not shown | Not run. It needs a target other than the one the ticket allows |
| TC13 | decision 22 | Open the Hooks page | Links to the webhooks guide | Pass (link text present; link not followed) |

## Observations outside the acceptance criteria

1. After a rejected URL on the edit form (TC3c), the address bar shows `.../settings/hooks/gitea/3` instead of
   `.../settings/hooks/3`. Opening that address again fails with an HTTP error. Correcting the URL on the page and saving
   still works.
2. When a webhook is reopened, the Secret field is pre-filled with the saved secret. It is masked on screen, but the value
   is readable in the page. Old case C3520 expects "empty/masked", so someone should decide whether this is acceptable.

## Not covered

Creating webhooks of the other ten types, the "Remove Webhook" button on the edit page, access by non-administrators,
and the old narrow-window, German-language and appearance cases.

## Test data left behind

The repository `labadmin/wa-test-hooks` still exists, with two webhooks (`second-renamed`, `third`).
