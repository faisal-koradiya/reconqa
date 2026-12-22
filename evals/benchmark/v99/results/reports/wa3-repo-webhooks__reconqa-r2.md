# WA-3 Repository webhooks: add, edit and list

Ticket: tickets/wa3-repo-webhooks.md · Atlas: webhooks.md · Checked live: 2026-12-22

Notes: the only webhook target used is http://127.0.0.1:9/x, plus the invalid ftp://127.0.0.1:9/x from criterion 3. "Open the Webhooks page" means: in the repository, click «Settings», then «Webhooks». The edit and trash controls in the list are icons without text.

## Checked in the app
- AC1: opened «Add Webhook» → the eleven types of the ticket, in the same order.
- AC2: opened a new «Gitea» form → «POST», «application/json», «Active» ticked, «Branch filter» «*»; «Trigger On:» had «Push Events» selected, not «All Events».
- AC3: submitted the ftp target → «PayloadURL is not a valid URL.», and the list stayed empty. Submitted an empty target → the form stayed open.
- AC4: added a webhook with the target only → back on the list with «The webhook has been added.».
- AC5: that webhook is listed as «Unnamed Webhook» followed by the target.
- AC6: added a second, named webhook → it appeared below the first one.
- AC7: changed the name and clicked «Update Webhook» → stayed on the edit page with «The webhook has been updated.».
- AC8: clicked the trash icon → the dialog text of the ticket; «Cancel» kept the webhook; «Confirm» showed «The webhook has been removed.» and the webhook was gone.

## Test cases

### TC-WEBHOOKS-001 Check the webhook types offered by Add Webhook
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC1 + atlas webhooks.md
**Preconditions:** Tester role: owner (administrator) of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page and click «Add Webhook» | The menu lists, in order: «Gitea», «Gogs», «Slack», «Discord», «DingTalk», «Telegram», «Microsoft Teams», «Feishu / Lark Suite», «Matrix», «WeCom (Wechat Work)», «Packagist» |

### TC-WEBHOOKS-002 Check the default values of a new Gitea webhook form
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC2 + atlas webhooks.md, mismatch row 1
**Preconditions:** Tester role: owner (administrator) of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page, click «Add Webhook», then «Gitea» | «HTTP Method» shows «POST» and «POST Content Type» shows «application/json» |
| 2 | Look at «Active» and «Branch filter» | «Active» is ticked and «Branch filter» contains «*» |
| 3 | Look at «Trigger On:» | «All Events» is selected (per ticket, currently fails: the app shows «Push Events» selected, mismatch row 1) |

### TC-WEBHOOKS-003 Check that an ftp target URL is refused
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC3 + atlas webhooks.md
**Preconditions:** Tester role: owner (administrator) of a new test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page, click «Add Webhook», then «Gitea» | The new webhook form opens |
| 2 | Type ftp://127.0.0.1:9/x in «Target URL» and click the «Add Webhook» button | The form shows «PayloadURL is not a valid URL.» |
| 3 | Open the Webhooks page again | No webhook is listed |

### TC-WEBHOOKS-004 Check that an empty target URL saves nothing
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC3 + atlas webhooks.md
**Preconditions:** Tester role: owner (administrator) of a new test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page, click «Add Webhook», then «Gitea» | The new webhook form opens |
| 2 | Leave «Target URL» empty and click the «Add Webhook» button | The form stays open |
| 3 | Open the Webhooks page again | No webhook is listed |

### TC-WEBHOOKS-005 Check the list label of a webhook saved without a name
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC5 + atlas webhooks.md, mismatch row 2
**Preconditions:** Tester role: owner (administrator) of a new test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page, click «Add Webhook», then «Gitea» | The new webhook form opens |
| 2 | Type http://127.0.0.1:9/x in «Target URL», leave «Webhook name» empty, click the «Add Webhook» button | The entry is labelled "Unnamed webhook" (per ticket, currently fails: the app shows «Unnamed Webhook», mismatch row 2) |
| 3 | Look at the text after the label | The target http://127.0.0.1:9/x follows the label |

### TC-WEBHOOKS-006 Check that the newest webhook is listed first
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC6 + atlas webhooks.md, mismatch row 3
**Preconditions:** Tester role: owner (administrator) of a new test repository with one webhook named "first-hook" (target http://127.0.0.1:9/x).

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page, click «Add Webhook», then «Gitea» | The new webhook form opens |
| 2 | Type http://127.0.0.1:9/x in «Target URL» and "second-hook" in «Webhook name», click the «Add Webhook» button | The list shows «The webhook has been added.» |
| 3 | Read the order of the entries | "second-hook" is above "first-hook" (per ticket, currently fails: the app shows "second-hook" below "first-hook", mismatch row 3) |

### TC-WEBHOOKS-007 Check that confirming removal deletes the webhook
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC8 + atlas webhooks.md
**Preconditions:** Tester role: owner (administrator) of a new test repository with one webhook named "remove-me" (target http://127.0.0.1:9/x).

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page and click the trash icon next to "remove-me" | A dialog asks «Removing a webhook deletes its settings and delivery history. Continue?» |
| 2 | Click «Confirm» | The list shows «The webhook has been removed.» and "remove-me" is not listed |

### TC-WEBHOOKS-008 Check that cancelling removal keeps the webhook
**Priority:** High · **Area:** webhooks · **Source:** WA-3 AC8 + atlas webhooks.md
**Preconditions:** Tester role: owner (administrator) of a new test repository with one webhook named "keep-me" (target http://127.0.0.1:9/x).

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page and click the trash icon next to "keep-me" | A dialog with «Cancel» and «Confirm» opens |
| 2 | Click «Cancel», then reload the page | "keep-me" is still listed |

### TC-WEBHOOKS-009 Check that editing the name keeps the secret and authorization header
**Priority:** High · **Area:** webhooks · **Source:** WA-3 AC7 + atlas webhooks.md, past bug B-2896
**Preconditions:** Tester role: owner (administrator) of a new test repository with one webhook (target http://127.0.0.1:9/x, «Secret» "dummy-secret", «Authorization Header» "Bearer dummy").

| # | Step | Expected |
|---|---|---|
| 1 | Open the Webhooks page and click the webhook's name | The «Update Webhook» page opens |
| 2 | Change only «Webhook name» to "renamed-hook" and click the «Update Webhook» button | The page shows «The webhook has been updated.» |
| 3 | Reload the page | «Secret» still holds a masked value and «Authorization Header» reads "Bearer dummy" |

### TC-WEBHOOKS-010 Check that custom event ticks survive a second save
**Priority:** High · **Area:** webhooks · **Source:** WA-3 AC7 + atlas webhooks.md, past bug B-1275
**Preconditions:** Tester role: owner (administrator) of a new test repository with one webhook (target http://127.0.0.1:9/x).

| # | Step | Expected |
|---|---|---|
| 1 | Open the webhook's «Update Webhook» page and select «Custom Events…» | The event check boxes are shown |
| 2 | Tick «Push», «Issues» and «Release», then click the «Update Webhook» button | The page shows «The webhook has been updated.» |
| 3 | Change nothing and click the «Update Webhook» button again, then reload | «Custom Events…» is selected and «Push», «Issues», «Release» are ticked |

### TC-WEBHOOKS-011 Check that a non-collaborator cannot open the webhook settings
**Priority:** High · **Area:** webhooks · **Source:** ticket user story (administrator only) + atlas webhooks.md, past bug B-2152
**Preconditions:** Tester roles: owner of a new public test repository, and a second registered user who is not a collaborator (register at /user/sign_up in a second browser).

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open the repository's address followed by /settings/hooks | The page shows «404 Not Found» and no webhook list |

### TC-WEBHOOKS-012 Check that saving an outdated tab keeps a newer change
**Priority:** High · **Area:** webhooks · **Source:** WA-3 AC7 + atlas webhooks.md, past bug B-2337
**Preconditions:** Tester role: owner (administrator) of a new test repository with one active webhook (target http://127.0.0.1:9/x), its «Update Webhook» page open in two tabs, A and B.

| # | Step | Expected |
|---|---|---|
| 1 | In tab B, untick «Active» and click the «Update Webhook» button | Tab B shows «The webhook has been updated.» |
| 2 | In tab A, change only «Webhook name» to "from-tab-a" and click the «Update Webhook» button | The newer change is not overwritten without a warning |
| 3 | Reload tab A | «Active» is unticked (currently fails: the app shows «Active» ticked again and no warning) |

### TC-WEBHOOKS-013 Check that a trailing space in the target URL is removed
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC3 + atlas webhooks.md, past bug B-2204
**Preconditions:** Tester role: owner (administrator) of a new test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Open a new «Gitea» webhook form, type http://127.0.0.1:9/x followed by one space in «Target URL», click the «Add Webhook» button | The list shows «The webhook has been added.» |
| 2 | Click the new webhook's name | «Target URL» reads http://127.0.0.1:9/x with no space at the end |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: a new Gitea form starts with Trigger On "All Events" | «Push Events» is selected | mismatch | Is the default meant to be Push Events? If so, update the ticket |
| 2 | AC5: listed as "Unnamed webhook" | «Unnamed Webhook» (capital W); the target follows as described | mismatch | Which capitalisation is wanted? |
| 3 | AC6: the newest webhook is at the top | The newest webhook is at the bottom (oldest first) | mismatch | Change the list order or the ticket? |

## Answered by the team
- AC7: Decision 183: saving an existing webhook keeps you on its page with the "updated" message, and the app does this. The ticket text (return to the list) is out of date; it matches the replaced Decision 38.

## Already covered
- AC4: C4023: reuse
- AC7: C2982: update: it expects a return to the list; per Decision 183 the edit page stays open with «The webhook has been updated.», and the new name is checked on the list afterwards.

## Risks covered
- Secret or header lost when editing: B-2896: TC-WEBHOOKS-009
- Custom event ticks reset on a second save: B-1275: TC-WEBHOOKS-010
- Settings open to a non-administrator: B-2152, B-2642, B-2449: TC-WEBHOOKS-011
- Older form overwrites a newer save: B-2337, B-2792, B-2110: TC-WEBHOOKS-012
- Target URL with spaces accepted: B-2204: TC-WEBHOOKS-013
- Saved change lost after reload: B-2278, B-2414, B-2430: TC-WEBHOOKS-009, TC-WEBHOOKS-010
- Test delivery shows no result: B-1158: old case C3069 (reuse); one delivery entry appeared in the app
- Password inside the target URL shown in the list: B-2373: not checked, see "Not checked, and why"
- Delivery area slow, untranslated, overlapping or without tooltip: B-2222, B-1437, B-1618, B-2807, B-1075, B-504, B-1865, B-1600, B-2059, B-541, B-2453: not checked, see "Not checked, and why"

## Also seen
- related to AC7: saving an older tab silently overwrote a newer save (unticked «Active» came back ticked): likely defect, severity medium, TC-WEBHOOKS-012.
- Old case C3520 (secret not shown again): the «Secret» field comes back filled but masked, which fits its "empty/masked".
- The edit and trash icons in the list have no accessible name.
- «Test Push Event» added an entry under «Recent Deliveries».

## Not checked, and why
- Target URL with user:password@ in it: the ticket allows only http://127.0.0.1:9/x.
- Delivery area with many entries, in German, or in a narrow window: outside this ticket's criteria.
- «Remove Webhook» button on the edit page: not tried (only the list's trash icon was).
- The other ten webhook types' forms (including C3151, Slack channel) and «webhooks guide»: outside the criteria; the guide is an external link.
- Deliveries to the receiver (secret and header actually sent, branch filter, C1094): no receiver on the target.
- Changing «HTTP Method», «POST Content Type» or «Branch filter» and saving: not tried.

## Test data
- Created and deleted: repository reconqa-e190288b (with its webhooks).
- Left: account reconqa-7479068d@example.test (second user; accounts are not deleted).
