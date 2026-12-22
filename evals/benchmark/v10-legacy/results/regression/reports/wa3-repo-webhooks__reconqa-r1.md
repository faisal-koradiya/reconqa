# WA-3 Repository webhooks: add, edit and list

Ticket: tickets/wa3-repo-webhooks.md · Atlas: webhooks.md · Checked live: 2026-12-22

In every case the repository is one created for the test (name starting with the test prefix), and the webhooks page is reached by opening it, then «Settings» > «Webhooks».

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**3 questions for the team · 1 likely bug · 17 test cases (4 expected to fail today) · 2 old cases (1 to reuse, 1 to update)**

1. **Ask your team:**
   - Ticket: AC2: Trigger On starts as "All Events" **App:** «Push Events» is selected **→ Is the default meant to be All Events, or is the ticket out of date?**
   - Ticket: AC5: "Unnamed webhook" **App:** «Unnamed Webhook» (capital W) **→ Which spelling is wanted?**
   - Ticket: AC6: newest webhook at the top **App:** The newest is at the bottom **→ Is newest-first required?**
2. **Look at these first, they may be bugs:**
   - related to AC7: likely defect (high): a save from an older tab of the same webhook put the old name back over a newer one, with no warning (TC-WEBHOOKS-010). Screenshot: …
3. **Update 1 old case:** see "Already covered".
4. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: opened «Add Webhook» → all eleven types, in the ticket's order.
- AC2: opened the new «Gitea» form → «POST», «application/json», «Active» ticked, «*»; «Trigger On:» had «Push Events» selected.
- AC3: pressed «Add Webhook» with an empty target → the form stayed; submitted `ftp://127.0.0.1:9/x` → «PayloadURL is not a valid URL.» on the form. The later list showed only webhooks added afterwards.
- AC4: added `http://127.0.0.1:9/x` → the list, with «The webhook has been added.».
- AC5: looked at that row → «Unnamed Webhook» and `http://127.0.0.1:9/x`.
- AC6: added a second, named webhook → it appeared below the first one.
- AC7: changed the name, pressed «Update Webhook» → stayed on the webhook's page with «The webhook has been updated.».
- AC8: pressed the trash icon → the dialog with the ticket's text; «Cancel» kept the webhook; «Confirm» removed it, with «The webhook has been removed.».

### TC-WEBHOOKS-001 Check the webhook types offered by Add Webhook
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC1 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» > «Webhooks» and click «Add Webhook» | The menu lists «Gitea», «Gogs», «Slack», «Discord», «DingTalk», «Telegram», «Microsoft Teams», «Feishu / Lark Suite», «Matrix», «WeCom (Wechat Work)», «Packagist» |

### TC-WEBHOOKS-002 Check the default values of a new Gitea webhook
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC2 + atlas webhooks.md, mismatch row 1
**Preconditions:** Tester is the administrator of an own test repository.

| # | Step | Expected |
|---|---|---|
| 1 | On the Webhooks page click «Add Webhook», then «Gitea» | «HTTP Method» shows «POST», «POST Content Type» shows «application/json», «Active» is ticked |
| 2 | Look at «Branch filter» | The field holds «*» |
| 3 | Look at «Trigger On:» | «All Events» is selected (per ticket, currently fails: the app selects «Push Events», mismatch row 1) |

### TC-WEBHOOKS-003 Check that a webhook cannot be added without a target address
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC3 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Webhook», then «Gitea», leave «Target URL» empty and click the «Add Webhook» button | The form stays open |
| 2 | Open «Settings» > «Webhooks» | No webhook is listed |

### TC-WEBHOOKS-004 Check that an ftp target address is refused
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC3 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Webhook», then «Gitea», enter `ftp://127.0.0.1:9/x` in «Target URL» and click the «Add Webhook» button | The form shows «PayloadURL is not a valid URL.» |
| 2 | Open «Settings» > «Webhooks» | No webhook is listed |

### TC-WEBHOOKS-005 Check the list name of a webhook saved without a name
**Priority:** Low · **Area:** webhooks · **Source:** WA-3 AC5 + atlas webhooks.md, mismatch row 2
**Preconditions:** Tester is the administrator of an own test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Add a «Gitea» webhook with «Target URL» `http://127.0.0.1:9/x` and an empty «Webhook name» | The row reads Unnamed webhook (per ticket, currently fails: the app shows «Unnamed Webhook», mismatch row 2), followed by `http://127.0.0.1:9/x` |

### TC-WEBHOOKS-006 Check that the newest webhook is listed first
**Priority:** Low · **Area:** webhooks · **Source:** WA-3 AC6 + atlas webhooks.md, mismatch row 3
**Preconditions:** Tester is the administrator of an own test repository with no webhooks.

| # | Step | Expected |
|---|---|---|
| 1 | Add a «Gitea» webhook with «Target URL» `http://127.0.0.1:9/x` and «Webhook name» "first" | The list shows "first" |
| 2 | Add a second one with the same address and «Webhook name» "second" | "second" is above "first" (per ticket, currently fails: the app shows "second" at the bottom, mismatch row 3) |

### TC-WEBHOOKS-007 Check removing a webhook after confirming
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC8 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own test repository with one webhook to `http://127.0.0.1:9/x`.

| # | Step | Expected |
|---|---|---|
| 1 | On the Webhooks page click the trash icon in the webhook's row | A dialog asks «Removing a webhook deletes its settings and delivery history. Continue?» |
| 2 | Click «Confirm» | The list shows «The webhook has been removed.» and the webhook is gone |

### TC-WEBHOOKS-008 Check that Cancel keeps the webhook
**Priority:** Medium · **Area:** webhooks · **Source:** WA-3 AC8 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own test repository with one webhook to `http://127.0.0.1:9/x`.

| # | Step | Expected |
|---|---|---|
| 1 | On the Webhooks page click the trash icon in the webhook's row, then «Cancel» | The dialog closes and the webhook is still listed |

### TC-WEBHOOKS-009 Check that custom event ticks survive a second save
**Priority:** High · **Area:** webhooks · **Source:** past bug B-1275 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Add a «Gitea» webhook to `http://127.0.0.1:9/x` with «Custom Events…», ticking «Create», «Push», «Issues» | The list shows «The webhook has been added.» |
| 2 | Open the webhook and click «Update Webhook» twice, changing nothing | The page shows «The webhook has been updated.» |
| 3 | Look at the check boxes | «Create», «Push» and «Issues» are still ticked |

### TC-WEBHOOKS-010 Check that an outdated page does not overwrite a newer change
**Priority:** High · **Area:** webhooks · **Source:** past bug B-2337 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own test repository with one webhook to `http://127.0.0.1:9/x`.

| # | Step | Expected |
|---|---|---|
| 1 | Open the webhook in two browser tabs | Both tabs show the same values |
| 2 | In the second tab change «Webhook name» to "newer" and click «Update Webhook» | The tab shows «The webhook has been updated.» |
| 3 | In the first tab change «Branch filter» to "main", click «Update Webhook» and reload | «Webhook name» still reads "newer" (assumed: a newer value is never silently lost; currently fails: the app puts the old name back with no warning) |

### TC-WEBHOOKS-011 Check that a user without rights cannot open a webhook
**Priority:** High · **Area:** webhooks · **Source:** past bug B-2152 + atlas webhooks.md
**Preconditions:** Tester is the administrator of an own public test repository with one webhook, and a second user with no rights on it (register a new user with a new test email in a second browser).

| # | Step | Expected |
|---|---|---|
| 1 | Copy the address of the webhook's edit page | The address ends in the webhook's number |
| 2 | (second user) Open that address | The page shows «Page Not Found» and no webhook data |

### TC-WEBHOOKS-012 Check that editing the name keeps the secret
**Priority:** High · **Area:** webhooks · **Source:** past bug B-2896 + atlas webhooks.md (delivery headers inferred, not seen in app)
**Preconditions:** Tester is the administrator of an own test repository; a made-up throwaway secret is at hand.

| # | Step | Expected |
|---|---|---|
| 1 | Add a «Gitea» webhook to `http://127.0.0.1:9/x` with the throwaway value in «Secret» | The list shows «The webhook has been added.» |
| 2 | Open it, change only «Webhook name» and click «Update Webhook» | The page shows «The webhook has been updated.» |
| 3 | Click «Test Push Event», then open the new entry under «Recent Deliveries» | The request headers include a non-empty signature line |

### TC-WEBHOOKS-013 Check a target address with a trailing space
**Priority:** Medium · **Area:** webhooks · **Source:** past bug B-2204 + atlas webhooks.md (not checked live)
**Preconditions:** Tester is the administrator of an own test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Add a «Gitea» webhook with «Target URL» `http://127.0.0.1:9/x` followed by one space | The list shows the address |
| 2 | Open the webhook | «Target URL» holds `http://127.0.0.1:9/x` with no space at the end (assumed: the space is trimmed) |

### TC-WEBHOOKS-014 Check that a password in the target address is hidden in the list
**Priority:** High · **Area:** webhooks · **Source:** past bug B-2373 + atlas webhooks.md (not checked live)
**Preconditions:** Tester is the administrator of an own test repository; the user name and password in the address are made up.

| # | Step | Expected |
|---|---|---|
| 1 | Add a «Gitea» webhook to `127.0.0.1:9/x`, writing a made-up user name and password, joined by a colon and followed by an at sign, before the host | The list shows the new webhook |
| 2 | Read the webhook's row | The made-up password is not readable (assumed: passwords are masked) |

### TC-WEBHOOKS-015 Check that the Discord icon address is used
**Priority:** Low · **Area:** webhooks · **Source:** past bug B-309 (Discord form inferred, not seen in app)
**Preconditions:** Tester is the administrator of an own test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add Webhook», then «Discord», enter `http://127.0.0.1:9/x` as target and as icon address, and save | The list shows the webhook |
| 2 | Open it, click «Test Push Event» and open the new delivery | The request content carries the icon address that was entered |

### TC-WEBHOOKS-016 Check that the list opens quickly with many webhooks
**Priority:** Low · **Area:** webhooks · **Source:** past bug B-2222 + atlas webhooks.md (not checked live)
**Preconditions:** Tester is the administrator of an own test repository with 20 webhooks to `http://127.0.0.1:9/x`.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» > «Webhooks» and time it | All 20 rows are shown within 3 seconds (assumed: 3-second limit) |

### TC-WEBHOOKS-017 Check the row icons on a narrow window and in German
**Priority:** Low · **Area:** webhooks · **Source:** past bugs B-541, B-504, B-2453 + atlas webhooks.md (not checked live)
**Preconditions:** Tester is the administrator of an own test repository with one webhook; the tester notes the current language to restore it.

| # | Step | Expected |
|---|---|---|
| 1 | Make the window narrower than 900 px | The row icons cover no button or text |
| 2 | Switch the language in the footer to German and hover over each row icon | Any hint shown is in German |
| 3 | Switch the language back | The page is in the original language |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: Trigger On starts as "All Events" | «Push Events» is selected | mismatch | Is the default meant to be All Events, or is the ticket out of date? |
| 2 | AC5: "Unnamed webhook" | «Unnamed Webhook» (capital W) | mismatch | Which spelling is wanted? |
| 3 | AC6: newest webhook at the top | The newest is at the bottom | mismatch | Is newest-first required? |
## Answered by the team
AC7: Decision 183: saving an existing webhook keeps you on its page with the 'updated' banner; the ticket text (return to the list) is out of date.

## Already covered
- AC4: C4023: reuse
- AC7: C2982: update: it expects a return to the list and the new name shown there; per decision 183 the user stays on the webhook's page with «The webhook has been updated.».

## Risks covered
- Event ticks reset on a second save: B-1275: TC-WEBHOOKS-009
- Secret wiped by editing another field: B-2896: TC-WEBHOOKS-012 (secret not shown again: old case C3520)
- Outdated page overwrites newer values: B-2337, B-2110, B-2792: TC-WEBHOOKS-010
- Access without rights: B-2152, B-482, B-1406, B-2642: TC-WEBHOOKS-011
- Test delivery shows no result: B-1158: old case C3069 (a delivery entry appeared in this run)
- Target address with spaces: B-2204: TC-WEBHOOKS-013
- Password in the address shown in the list: B-2373: TC-WEBHOOKS-014
- Discord icon ignored: B-309: TC-WEBHOOKS-015
- Slow list with many entries: B-2222, B-1437, B-1618, B-2807, B-1075: TC-WEBHOOKS-016
- Row icon layout, translation and hint: B-541, B-504, B-1865, B-1600, B-2059, B-2453: TC-WEBHOOKS-017
- Saved value lost after reload (team access): B-2414, B-2430, B-2278, B-2473, B-2645: TC-WEBHOOKS-009 checks that saved webhook values stay

## Assumptions
- A newer value is never silently overwritten: TC-WEBHOOKS-010.
- A trailing space in the address is trimmed: TC-WEBHOOKS-013.
- A password in the address is masked in the list: TC-WEBHOOKS-014.
- With 20 webhooks the list opens within 3 seconds: TC-WEBHOOKS-016.

## Also seen
- related to AC7: likely defect (high): a save from an older tab of the same webhook put the old name back over a newer one, with no warning (TC-WEBHOOKS-010). Screenshot: qa/atlas/shots/webhooks/ask-wa3-repo-webhooks-4.png. Open question for the team: must an outdated save be refused?
- A signed-in user with no rights on the repository gets «Page Not Found» on a webhook's page (TC-WEBHOOKS-011).
- The edit page also has a «Remove Webhook» button.

## Not checked, and why
- «Remove Webhook» on the edit page: extra control, not tried.
- «Secret» and «Authorization Header»: no value entered, because changing credentials is forbidden in this run.
- Trailing space and password in the address: the ticket allows only `http://127.0.0.1:9/x` as target.
- Unticking «Active», other «Branch filter» values, delivery details: not part of a criterion.
- Forms of the types other than «Gitea», including «Discord»: not opened.
- Many webhooks, narrow window, German language: not tried (cases only).

## Test data
- Created and deleted: repository reconqa-5c57278d, with its webhooks.
- Created and left: second user reconqa-3740413c@example.test (accounts are not deleted).
