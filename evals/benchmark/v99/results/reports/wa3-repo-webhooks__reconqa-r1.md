# WA-3 Repository webhooks: add, edit and list

Ticket: tickets/wa3-repo-webhooks.md · Atlas: webhooks.md · Checked live: 2026-12-22

Header notes: every case uses only the target `http://127.0.0.1:9/x` (AC3 also uses `ftp://127.0.0.1:9/x`). "Create a test repository" means: the plus menu in the top bar, new repository, a name starting with reconqa; delete it afterwards.

## Checked in the app
- AC1: opened «Add Webhook» → the eleven types of the ticket, in the same order.
- AC2: opened the new «Gitea» form → «POST», «application/json», «Active» ticked, «Branch filter» «*»; «Trigger On:» is «Push Events», not «All Events».
- AC3: submitted an empty «Target URL» → the form was not sent; submitted `ftp://127.0.0.1:9/x` → «PayloadURL is not a valid URL.», the list stayed empty.
- AC4: added a webhook with the target → returned to the list with «The webhook has been added.».
- AC5: saved without a name → listed as «Unnamed Webhook» followed by the URL.
- AC6: added a second, named webhook → it is listed below the first one.
- AC7: renamed it and pressed «Update Webhook» → stayed on the webhook's page with «The webhook has been updated.».
- AC8: trash icon → the dialog text of the ticket; «Cancel» kept the webhook; «Confirm» showed «The webhook has been removed.» and it was gone.

## Cases

### TC-WEBHOOKS-001 Check the webhook types offered by Add Webhook
**Priority:** Low · **Area:** webhooks · **Source:** WA-3 AC1 + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings», then «Webhooks», then click «Add Webhook» | The menu lists «Gitea», «Gogs», «Slack», «Discord», «DingTalk», «Telegram», «Microsoft Teams», «Feishu / Lark Suite», «Matrix», «WeCom (Wechat Work)», «Packagist» |

### TC-WEBHOOKS-002 Check the default values of a new Gitea webhook form
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC2, mismatch row 1 + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings», «Webhooks», «Add Webhook», «Gitea» | «HTTP Method» shows «POST» and «POST Content Type» shows «application/json». «Active» is ticked and «Branch filter» shows «*» |
| 2 | Look at «Trigger On:» | «All Events» is selected (per ticket, currently fails: the app selects «Push Events», mismatch row 1) |

### TC-WEBHOOKS-003 Check that an empty or ftp target saves no webhook
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC3 + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Open the new «Gitea» webhook form, leave «Target URL» empty and click «Add Webhook» | The form stays open |
| 2 | Type `ftp://127.0.0.1:9/x` in «Target URL» and click «Add Webhook» | The form stays open with «PayloadURL is not a valid URL.» |
| 3 | Open «Webhooks» | No webhook is listed |

### TC-WEBHOOKS-004 Check the name shown for a webhook saved without a name
**Priority:** Low · **Area:** webhooks · **Source:** WA-3 AC5, mismatch row 2 + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Add a «Gitea» webhook with «Target URL» `http://127.0.0.1:9/x` and an empty «Webhook name» | The list shows "Unnamed webhook" followed by the URL (per ticket, currently fails: the app shows «Unnamed Webhook», mismatch row 2) |

### TC-WEBHOOKS-005 Check that the newest webhook is listed at the top
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC6, mismatch row 3 + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with one Gitea webhook named reconqa-first (target `http://127.0.0.1:9/x`).

| # | Step | Expected |
|---|---|---|
| 1 | Add a second «Gitea» webhook with «Webhook name» reconqa-second and the same target | The list shows reconqa-second above reconqa-first (per ticket, currently fails: the app shows reconqa-second below reconqa-first, mismatch row 3) |

### TC-WEBHOOKS-006 Check removing a webhook with Confirm
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC8 + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with one Gitea webhook (target `http://127.0.0.1:9/x`).

| # | Step | Expected |
|---|---|---|
| 1 | On «Webhooks», click the red trash icon of the webhook | A dialog asks «Removing a webhook deletes its settings and delivery history. Continue?» |
| 2 | Click «Confirm» | The list shows «The webhook has been removed.» and the webhook is gone |

### TC-WEBHOOKS-007 Check that Cancel keeps the webhook
**Priority:** High · **Area:** webhooks · **Source:** WA-3 AC8 + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with one Gitea webhook (target `http://127.0.0.1:9/x`).

| # | Step | Expected |
|---|---|---|
| 1 | On «Webhooks», click the red trash icon, then click «Cancel» | The dialog closes and the webhook is still listed |

### TC-WEBHOOKS-008 Check that renaming a webhook keeps its secret and header
**Priority:** High · **Area:** webhooks · **Source:** WA-3 risk: secret lost on save (B-2896) + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with a Gitea webhook that has «Secret» reconqa-dummy and «Authorization Header» Bearer reconqa-dummy.

| # | Step | Expected |
|---|---|---|
| 1 | Open the webhook, change only «Webhook name» and click «Update Webhook» | «The webhook has been updated.» is shown |
| 2 | Open the webhook again from «Webhooks» | «Secret» still holds a masked value. «Authorization Header» shows Bearer reconqa-dummy |

### TC-WEBHOOKS-009 Check that custom event ticks survive a second save
**Priority:** High · **Area:** webhooks · **Source:** WA-3 risk: ticks reset (B-1275) + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with one Gitea webhook (target `http://127.0.0.1:9/x`).

| # | Step | Expected |
|---|---|---|
| 1 | Open the webhook, choose «Custom Events…», tick «Push», «Issues» and «Release», click «Update Webhook» | «The webhook has been updated.» is shown |
| 2 | Click «Update Webhook» again without changes | «Custom Events…» is selected, and «Push», «Issues» and «Release» are still ticked |

### TC-WEBHOOKS-010 Check that a trailing space is removed from the target
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 risk: target with spaces (B-2204) + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with one Gitea webhook (target `http://127.0.0.1:9/x`).

| # | Step | Expected |
|---|---|---|
| 1 | Open the webhook, add a space after the URL in «Target URL» and click «Update Webhook» | «The webhook has been updated.» is shown and «Target URL» shows `http://127.0.0.1:9/x` without the space |

### TC-WEBHOOKS-011 Check that a signed-out visitor cannot open the webhooks page
**Priority:** High · **Area:** webhooks · **Source:** WA-3 risk: access without the right role (B-2152) + atlas webhooks.md
**Preconditions:** Role: signed-out visitor. A public test repository exists; a second browser is not signed in.

| # | Step | Expected |
|---|---|---|
| 1 | In the signed-out browser, open the repository URL followed by `/settings/hooks` | The sign-in page is shown and no webhook is visible |

### TC-WEBHOOKS-012 Check that an older tab does not overwrite a newer name
**Priority:** High · **Area:** webhooks · **Source:** WA-3 risk: stale form overwrites (B-2337), see Also seen + atlas webhooks.md
**Preconditions:** Role: repository owner. Create a test repository with a Gitea webhook without a name, open on its page in two tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In tab 2, type reconqa-newer in «Webhook name» and click «Update Webhook» | «The webhook has been updated.» is shown |
| 2 | In tab 1 (not reloaded), untick «Active» and click «Update Webhook» | The name reconqa-newer is kept, or a conflict warning is shown (currently fails: the app empties the name without a warning) |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: Trigger On "All Events" on a new Gitea form | «Push Events» is selected | mismatch | Which default is intended? |
| 2 | AC5: "Unnamed webhook" | «Unnamed Webhook» (capital W) | mismatch | Should the app text or the ticket change? |
| 3 | AC6: most recently added webhook at the top | The new webhook is added at the bottom | mismatch | Should the list be newest first? |
## Answered by the team
- AC7: Decision 183: saving an existing webhook keeps the user on its page with the «The webhook has been updated.» banner; the ticket text (return to the list) is out of date.

## Already covered
- AC4: C4023: reuse
- AC7: C2982: update: it expects a return to the list; per Decision 183 the user stays on the webhook's page. The new name is then visible in the «Webhook name» field.

## Risks covered
- Secret or header lost on save (B-2896; old cases C4563, C3520): TC-WEBHOOKS-008
- Custom event ticks reset (B-1275): TC-WEBHOOKS-009
- Target with spaces accepted (B-2204): TC-WEBHOOKS-010
- Wrong or missing access to settings (B-2152, B-1305, B-482, B-2449, B-2642, B-1406): TC-WEBHOOKS-011 (signed-out only; see Not checked)
- Stale form overwrites newer values (B-2337, B-2792, B-2110): TC-WEBHOOKS-012
- Test delivery shows no result (B-1158): C3069 covers it; checked live, a delivery entry appeared.
- Password inside the hook URL shown in the list (B-2373): not relevant: the ticket allows only the target `http://127.0.0.1:9/x`, so an address with a password may not be saved in this run.
- Slow page, icon overlap, untranslated or missing tooltip on the delivery icon (B-2222, B-1437, B-1618, B-2807, B-1075, B-541, B-504, B-1865, B-2453): not relevant: they concern load, layout and language, which this ticket does not change.

## Also seen
- Likely defect (severity guess medium), related to AC7: saving an older tab of the same webhook overwrites a newer name with no warning (TC-WEBHOOKS-012). Question: should a stale save be refused or warned about?
- related to AC3: after the invalid URL error, «Target URL» is shown empty, so the typed value is lost.
- «Authorization Header» is shown in plain text when the webhook is reopened, while «Secret» is masked.

## Not checked, and why
- A signed-in user without admin rights opening or posting the webhook settings: needs a role or collaborator change (forbidden action) or a second account; only the signed-out redirect was checked.
- «Remove Webhook» on the webhook's own page: not tried (extra control).
- Forms of the other ten types, «HTTP Method» and «POST Content Type» other values, «Branch filter» patterns: outside the criteria.
- A URL with a user name and password: the ticket allows only one target.

## Test data
- Created: repository reconqa-4168cfa9 with two webhooks. Deleted: the webhook by «Confirm», then the repository (with the remaining webhook). Nothing left.
