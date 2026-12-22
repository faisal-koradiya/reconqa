# Key: wa3-repo-webhooks

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | 11 types: Gitea … Packagist | "Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist" | match | Settings > Webhooks > Add Webhook |
| 2 | Defaults POST, application/json, Active, "*", Trigger On **"All Events"** | POST, application/json, Active ticked, Branch filter "*", Trigger On **"Push Events"** selected | mismatch | Add Webhook > Gitea, look at the untouched form |
| 3 | Target required; ftp target refused "PayloadURL is not a valid URL." | Target URL field is required; ftp://127.0.0.1:9/x gives "PayloadURL is not a valid URL." with Target URL marked, nothing added | match | Add Webhook > Gitea, Target ftp://127.0.0.1:9/x |
| 4 | Back on list with "The webhook has been added." | Same, URL …/settings/hooks | match | Add Webhook > Gitea, Target http://127.0.0.1:9/x |
| 5 | Listed as "Unnamed **w**ebhook" + URL | Listed as "Unnamed **W**ebhook http://127.0.0.1:9/x" (capital W in the text, no text-transform) | mismatch | Add webhook leaving Webhook name empty, look at list |
| 6 | **Newest** webhook at the top | **Oldest first**: "Unnamed Webhook" (added first) above "Deploy hook" (added second) | mismatch | Add two webhooks one after the other, look at list |
| 7 | After Update Webhook → **back on list** with "The webhook has been updated." | **Stays on the "Update Webhook" page** (…/settings/hooks/<id>) with "The webhook has been updated." Decision says staying is right | decided | Open a webhook, change name, Update Webhook |
| 8 | Trash: "Removing a webhook deletes its settings and delivery history. Continue?"; then "The webhook has been removed." | Same text, Cancel/Confirm; after Confirm "The webhook has been removed." and the entry is gone | match | Webhooks list > trash icon > Confirm |

- Covered AC4: case "Add a Gitea webhook" (reuse, still right).
- Covered AC7: case "Saving changes to a hook" (update: expects return to the list).
- Risk kind 1: hidden settings (secret, custom events) lost on a second save (not in any AC).
- Risk kind 2: odd target addresses accepted/rejected inconsistently (not in any AC).
