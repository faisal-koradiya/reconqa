# WA-3 Repository webhooks: manual test cases

Checked on 2026-12-22 at http://127.0.0.1:3001 as `labadmin`, the owner of the test repository. Quoted text is copied from the app.

**Priority:** High is used only for lost data or wrong access (review notes).

## Ticket and app disagreements

| AC | Ticket says | App does | Verdict |
|----|-------------|----------|---------|
| 2 | A new Gitea form has Trigger On "All Events" | "Push Events" is selected. The other defaults match. | Product to confirm. No decision found on it. |
| 5 | An unnamed webhook is listed as "Unnamed webhook" | It is listed as "Unnamed Webhook" (capital W), followed by the URL. | Text mismatch |
| 6 | The newest webhook is at the top | The newest webhook is at the **bottom** (oldest first). | Likely defect |
| 7 | "Update Webhook" returns to the list | You stay on the webhook's page, with "The webhook has been updated." | The ticket is out of date. Decision 183 replaces decision 38, and the app follows 183. |

AC 1, 3, 4 and 8 matched in what I tried. AC 3 has two points the ticket does not cover:
- An empty or malformed target is stopped by the browser's own message, not by "PayloadURL is not a valid URL.".
- The "Matrix" and "Packagist" forms have no "Target URL" field.

## Problems found outside the criteria

1. **B-2373 is marked Done but still happens.** A URL of the form `http://user:password@host` shows the password in clear text in the list.
2. **B-2204 (Open) still happens.** A trailing space is saved, and the delivery's "Request URL" ends in `%20`.
3. A refused "Add Webhook" (`ftp://` target) clears what was typed, including "Webhook name".
4. The saved "Secret" is filled back into the edit form. It is masked on screen, but the value is readable from the page.

## Existing team cases (not rewritten)

| ID | Action |
|----|--------|
| C4023 Add a Gitea webhook (AC 4) | **Reuse**, with updates: start the title with "Check", name the role, change priority High to Medium. |
| C2982 Saving changes to a hook (AC 7) | **Update.** It expects a return to the list, which decision 183 replaced. Expected: the webhook's page stays open with "The webhook has been updated.". Retitle "Check …" and name the role. |
| C3069 Test Push Event button | **Reuse**, with updates for B-1158: expect "An event has been added to the delivery queue. It may take few seconds before it shows up in the delivery history." and a new entry under "Recent Deliveries" without a manual reload. Retitle and name the role. |
| C3151 Slack webhook needs a channel | **Reuse**. "Channel" is required and the browser says "Please fill out this field.". Retitle and name the role. |
| C3520 Secret is not shown again | **Update.** The field is not empty: it holds the saved value, masked. Product to decide whether that is acceptable (problem 4). |
| C4563 Authorization header kept | **Reuse**. Retitle and name the role. |
| C4929 Custom events show the event list | **Reuse**. The groups are "Repository Events", "Issue Events", "Pull Request Events" and "Workflow Events". Retitle and name the role. |
| C1094 Branch filter with a glob | **Reuse**. I did not run it (see Not checked). Retitle and name the role. |

## New cases

**Common setup, part of every case's preconditions:** sign in as the repository owner (administrator). Create a new repository named `qa-hooks-<case number>`, initialised with a README. Its webhooks page is Settings > "Webhooks". "Add a webhook" means: "Add Webhook" > "Gitea", enter the Target URL, press "Add Webhook". Delete the repository afterwards.

### TC01 Check the webhook types offered by "Add Webhook" (AC 1), Low
**Preconditions:** Repository owner; common setup, no webhooks.
1. Open the Webhooks page.
2. Press "Add Webhook".

**Expected:** The menu lists, in this order: "Gitea", "Gogs", "Slack", "Discord", "DingTalk", "Telegram", "Microsoft Teams", "Feishu / Lark Suite", "Matrix", "WeCom (Wechat Work)", "Packagist".

### TC02 Check the defaults of a new Gitea webhook (AC 2), Medium
**Preconditions:** Repository owner; common setup.
1. Open "Add Webhook" > "Gitea".

**Expected (current app):** "HTTP Method" is "POST". "POST Content Type" is "application/json". "Active" is ticked. "Branch filter" is "*". Under "Trigger On:", "Push Events" is selected. This differs from AC 2.

### TC03 Check that an ftp target is refused on add (AC 3), Medium
**Preconditions:** Repository owner; common setup, no webhooks.
1. Open "Add Webhook" > "Gitea".
2. Enter Target URL `ftp://127.0.0.1:9/x`.
3. Press "Add Webhook".
4. Open the Webhooks page.

**Expected:** After step 3, "PayloadURL is not a valid URL." is shown and "Target URL" is marked as an error. After step 4, no webhook is listed.

### TC04 Check empty and malformed targets (AC 3), Medium
**Preconditions:** Repository owner; common setup, no webhooks. Browser in English (the messages come from the browser; seen in the Playwright browser).
1. Open "Add Webhook" > "Gitea".
2. Leave "Target URL" empty and press "Add Webhook".
3. Enter `abc` and press "Add Webhook".
4. Enter three spaces and press "Add Webhook".

**Expected:** The form is not submitted. Step 2 shows "Please fill out this field.". Steps 3 and 4 show "Please enter a URL.".

### TC05 Check that an ftp target is refused on update (AC 3), Medium
**Preconditions:** Repository owner; common setup. Add a webhook with `http://127.0.0.1:9/x`.
1. Open the webhook from the list.
2. Change "Target URL" to `ftp://127.0.0.1:9/x`.
3. Press "Update Webhook".
4. Open the webhook again from the list.

**Expected:** After step 3, "PayloadURL is not a valid URL." is shown. After step 4, "Target URL" is still `http://127.0.0.1:9/x`.

### TC06 Check the list entry of an unnamed webhook (AC 5), Low
**Preconditions:** Repository owner; common setup, no webhooks.
1. Add a webhook with `http://127.0.0.1:9/x` and leave "Webhook name" empty.

**Expected:** "The webhook has been added." is shown. The entry reads "Unnamed Webhook", followed by `http://127.0.0.1:9/x`.

### TC07 Check the order of the webhook list (AC 6), Medium
**Preconditions:** Repository owner; common setup. Add a webhook named `qa-first` with `http://127.0.0.1:9/x`.
1. Add a second webhook named `qa-second` with the same URL.
2. Look at the list.

**Expected (per AC 6):** `qa-second` is above `qa-first`. **This fails today:** `qa-second` is below `qa-first`.

### TC08 Check removing a webhook from the list (AC 8), Medium
**Preconditions:** Repository owner; common setup. Add webhooks named `qa-keep` and `qa-remove`.
1. Press the red icon on the `qa-remove` row.
2. Press "Confirm".

**Expected:** Step 1 asks "Removing a webhook deletes its settings and delivery history. Continue?" with "Cancel" and "Confirm". Step 2 shows "The webhook has been removed.". `qa-remove` is gone and `qa-keep` is still listed.

### TC09 Check cancelling a removal (AC 8), High
**Preconditions:** Repository owner; common setup. Add a webhook named `qa-keep`.
1. Press the red icon on the `qa-keep` row.
2. Press "Cancel".

**Expected:** The dialog closes and `qa-keep` is still listed.

### TC10 Check removing a webhook from its own page (AC 8), Low
**Preconditions:** Repository owner; common setup. Add a webhook named `qa-remove`.
1. Open `qa-remove` from the list.
2. Press "Remove Webhook".
3. Press "Confirm".

**Expected:** The same question as in TC08 is asked. The list then shows "The webhook has been removed." and `qa-remove` is gone.

### TC11 Check that renaming keeps the secret (B-2896), High
**Preconditions:** Repository owner; common setup. Add a webhook named `qa-secret-hook` with Secret `qa-secret`.
1. Open the webhook, change only "Webhook name" to `qa-renamed`, and press "Update Webhook".
2. Press "Test Push Event".
3. Open the new entry under "Recent Deliveries".

**Expected:** "X-Gitea-Signature:" in the request headers has a value. It is empty when a webhook has no secret. To verify the value itself, compare it with the HMAC-SHA256 of the request body using `qa-secret`.

### TC12 Check that a password in the URL is hidden in the list (B-2373), High
**Preconditions:** Repository owner; common setup, no webhooks.
1. Add a webhook with `http://qauser:qapass@127.0.0.1:9/x`.
2. Look at the list entry and hover over its name.

**Expected:** `qapass` is not visible. **This fails today:** the full URL, password included, is shown.

### TC13 Check a target URL with a trailing space (B-2204), Medium
**Preconditions:** Repository owner; common setup, no webhooks.
1. Add a webhook with `http://127.0.0.1:9/x ` (one trailing space).
2. Open it and press "Test Push Event".
3. Open the new entry under "Recent Deliveries".

**Expected:** The space is trimmed or the URL is refused, and "Request URL:" does not end in `%20`. **This fails today:** it reads `http://127.0.0.1:9/x%20`.

### TC14 Check that the Discord avatar is sent (B-309), Low
**Preconditions:** Repository owner; common setup, no webhooks.
1. Open "Add Webhook" > "Discord".
2. Enter Target URL `http://127.0.0.1:9/x` and Icon URL `http://127.0.0.1:9/qa-avatar.png`, then press "Add Webhook".
3. Open the webhook and press "Test Push Event".
4. Open the new entry under "Recent Deliveries".

**Expected:** The request content contains `"avatar_url": "http://127.0.0.1:9/qa-avatar.png"`.

### TC15 Check an invalid branch filter, Low
**Preconditions:** Repository owner; common setup, no webhooks.
1. Open "Add Webhook" > "Gitea" and enter `http://127.0.0.1:9/x`.
2. Set "Branch filter" to `[` and press "Add Webhook".
3. Open the Webhooks page.

**Expected:** Step 2 shows "BranchFilter glob pattern is invalid: unterminated character class.". No webhook is listed.

### TC16 Check the length limit of "Webhook name", Low
**Preconditions:** Repository owner; common setup, no webhooks.
1. Open "Add Webhook" > "Gitea" and enter `http://127.0.0.1:9/x`.
2. Paste `qa-` followed by 300 letters into "Webhook name".
3. Press "Add Webhook".

**Expected:** The webhook is added and its name in the list is 255 characters long.

### TC17 Check that a signed-out visitor cannot open the webhooks page, High
**Preconditions:** As repository owner, do the common setup and copy the Webhooks page address. Then use a private window with no one signed in.
1. Open the copied address.

**Expected:** The sign-in page (`/user/login`) is shown and no webhook is visible.

## Not checked

| Item | Reason |
|------|--------|
| Access by a collaborator (read, write or admin) or an unrelated signed-in user | I only had the `labadmin` session and did not create accounts. |
| A successful delivery | The only allowed target, `127.0.0.1:9`, does not accept connections. Test deliveries showed a warning icon. |
| Deliveries caused by real events, including the branch filter glob (C1094) and each trigger option | I only used "Test Push Event". |
| Saving Gogs, Slack, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom and Packagist webhooks | I saved only Gitea and Discord. All the forms open; Slack was submitted without a channel and was refused. |
| How an inactive webhook looks and behaves | I added one with "Active" unticked but did not check its appearance or whether it delivers. |
| The "webhooks guide" link (decision 22) | The link is present and points to https://docs.gitea.com/usage/webhooks. I did not open that external page. |
| German texts, narrow windows, dark theme, tooltips and load time (existing cases and bugs on the status dot and delivery icon) | Not run. These are outside this ticket's criteria. |

## Test data and cleanup

I created one repository, `labadmin/qa-wa3-hooks`, with its webhooks and test deliveries. Some webhooks were unnamed, and some were duplicates from interrupted script runs, all inside that repository. I deleted the repository: the app showed "The repository has been deleted.", its address returns 404, and a search for `qa-wa3` finds nothing. I did not check whether any activity or audit log entries about it remain.
