# KEYCHECK (Gitea 28.4.0, checked 2026-12-13)

Test data used: my own repository `labadmin/kc-test` (issues #1–#7, two webhooks) and a second user `kcuser2` registered through the sign-up page in a separate browser context. Both were removed at the end. The pinned-issue limit message ("You can't pin more issues") shows only briefly (about 2 seconds); I caught it by polling. Everything else planted was visible in the normal UI with the browser's default checks (including the "Please fill out this field." / "Please enter a URL." messages, which come from the browser).

Team answer (answers.md): creating an issue or writing a first comment subscribes the person ("Unsubscribe"); a person who only opens an issue sees "Subscribe"; Unsubscribe sticks on that issue; the subscription is per issue.

## keys/gitea-issue-page.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Comment button disabled while the box was empty (disabled = true) |
| AC2 | match | yes | Typed "hello": button "Close with Comment"; cleared: "Close Issue" |
| AC3 | match | yes | "labadmin closed this issue", button "Reopen Issue"; then "labadmin reopened this issue", button "Close Issue" |
| AC4 | mismatch | yes | Button "Unpin" and card above the list, but the issue is also still listed in the normal list below (list: #4, #3, #2, #1 with #2 and #1 pinned) |
| AC5 | match | yes | With 3 pinned, pinning another showed "You can't pin more issues"; button stayed "Pin" after reload |
| AC6 | mismatch | yes | Reason list: empty choice, "Too heated", "Off-topic", "Spam", "Resolved"; no "Other" |
| AC7 | mismatch | yes | "labadmin locked as Too heated and limited conversation to collaborators" |
| AC8 | match | yes | Second user on the locked issue sees the timeline but no comment box and no Comment button (sidebar shows "Subscribe") |

## keys/gitea-issue-page-followup-1.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Sidebar "Time Tracker" with button "Start timer" |
| AC2 | match | yes | Button "Stop timer"; still "Stop timer" after reload |
| AC3 | match | yes | Timeline "labadmin started working" and "labadmin worked for 6 seconds"; sidebar "Total Time Spent: 6 seconds" |
| AC4 | mismatch | yes | "Manually Add Time" (Hours, Minutes) accepted 1 and 75 with no error; timeline "labadmin added spent time 2 hours 15 minutes"; "Total Time Spent: 2 hours 15 minutes" |
| AC5 | match | yes | List row of the issue shows "2 hours 15 minutes", for labadmin and for the second user |
| AC6 | mismatch | yes | Second user sees "Total Time Spent: 2 hours 15 minutes" and no "Time Tracker" block, no "Start timer" |
| AC7 | mismatch | yes | "1 Participants" on a new issue; "2 Participants" after the second user commented |
| AC8 | match | yes | Second user: Notifications block button "Subscribe" |

Open question (answers.md): second user's first comment on #1 gave "Unsubscribe" (see follow-up 3/5 rows); consistent with the team answer.

## keys/gitea-issue-page-followup-2.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Header "4 Open" / "0 Closed"; after closing issues and reload "4 Open" / "2 Closed" (counts follow state) |
| AC2 | mismatch | yes | Sort: Newest, Oldest, Most recently updated, Least recently updated, Most commented, Least commented, Nearest due date, Farthest due date; no "Alphabetical" |
| AC3 | match | yes | Default order #6, #3, #2, #1 (newest first) |
| AC4 | match | yes | "Most commented": #6, #2, #1, #3 (commented issues above uncommented #3) |
| AC5 | match | yes | Row shows "2 / 3" for `- [ ] one`, `- [x] two`, `- [x] three` |
| AC6 | mismatch | yes | "labadmin changed title from Second issue to second ISSUE renamed"; list shows "second ISSUE renamed" |
| AC7 | mismatch | yes | Title input maxlength="255" (typed 300 characters, field kept 255; same in the rename field) |
| AC8 | match | yes | Type → "Mentioning you" (?type=mentioned) lists only #1, where kcuser2 wrote "Hi @labadmin from user2" |

## keys/gitea-issue-page-followup-3.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Title "Delete this issue?", "Do you really want to delete this issue? (This will permanently remove all content. Consider closing it instead, if you intend to keep it archived)", buttons "No" and "Yes" |
| AC2 | match | yes | After Yes: http://127.0.0.1:3001/labadmin/kc-test/issues; next new issue was #7 after deleting #6; /issues/6 gives title "Page Not Found - kc-test - Gitea lab" and "404 Not Found" |
| AC3 | match | yes | Button "Unlock conversation"; dialog "Unlock conversation on this issue." / "- Everyone would be able to comment on this issue once more." / "- You can always lock this issue again in the future." / buttons "Cancel" "Unlock" |
| AC4 | match | yes | "labadmin unlocked this conversation"; sidebar "Lock conversation" |
| AC5 | match | yes | "- Other users cannot add new comments to this issue." and "- You and other collaborators with access to this repository can still leave comments that others can see." |
| AC6 | match | yes | kcuser2 on own issue: "kcuser2 closed this issue", button "Reopen Issue"; labadmin sees the same line and button |
| AC7 | match | yes | After first comment and reload: "2 Participants" / "Unsubscribe" (answers.md) |
| AC8 | match | yes | Only opening the issue: "Subscribe" (answers.md) |

## keys/gitea-issue-page-followup-4.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | "labadmin pinned this"; sidebar "Unpin" |
| AC2 | match | yes | Pinned #2, #1, #4 in that order; cards: "Second issue", "First issue", "Fourth issue" |
| AC3 | match | yes | Pinned issues still in the normal list below the cards (#4, #3, #2, #1) |
| AC4 | mismatch | yes | Card gone and button "Pin", but the timeline says "labadmin unpinned this" (no "issue") |
| AC5 | match | yes | "No due date set." |
| AC6 | match | yes | "Reference: labadmin/kc-test#1" |
| AC7 | match | yes | Creator (kcuser2) of a new issue: "Unsubscribe" (answers.md) |
| AC8 | match | yes | After Unsubscribe, reload, new comment, reload: "Subscribe" (answers.md: the choice sticks) |

## keys/gitea-issue-page-followup-5.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Closed tab row: "#4 by labadmin was closed"; #4 gone from Open tab |
| AC2 | mismatch | yes | Timeline: "labadmin commented", "hello", then "labadmin closed this issue" (comment first) |
| AC3 | match | yes | Owner sees button "Reopen Issue" on kcuser2's closed issue |
| AC4 | mismatch | yes | Header "Issues 4" while the list says "4 Open" and "2 Closed" |
| AC5 | match | yes | Second user on owner's issue: no Close Issue button, only "Comment" |
| AC6 | mismatch | yes | Comment header reads "kcuser2 commented" with no tag; the owner's comment shows "Owner" |
| AC7 | match | yes | First comment on closed #4, reload: "2 Participants" / "Unsubscribe" (answers.md) |
| AC8 | match | yes | After Unsubscribe on another issue, first comment on #2: "Unsubscribe" (answers.md: per issue) |

## keys/import.md

Out-of-date items:

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T003 (behaviour) | behaviour | yes | After Add Webhook: list at …/settings/hooks with "The webhook has been added." (not the edit page) |
| T006 (partly-right) | partly-right | yes | Slack: Target URL, Channel, Username, Icon URL, Color, Webhook name, Active, Authorization Header, Branch filter; no Secret |
| T008 (wording) | wording | yes | "The webhook has been removed." |
| T011 (behaviour) | behaviour | yes | Trigger On: "Push Events" selected by default |
| T014 (removed) | removed | yes | Types: Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist; no Codebase |
| T016 (partly-right) | partly-right | yes | Telegram: "Bot Token", "Chat ID", "Thread ID"; no Channel |
| T019 (wording) | wording | yes | Heading "Recent Deliveries" |
| T022 (behaviour) | behaviour | yes | Not saved: "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`." |
| T025 (partly-right) | partly-right | yes | POST Content Type: "application/json", "application/x-www-form-urlencoded" only |
| T027 (removed) | removed | yes | Edit page heading "Update Webhook" / "Gitea" / "Integrate Gitea into your repository."; no type dropdown |
| T030 (behaviour) | behaviour | yes | Default content type "application/json" |
| T032 (partly-right) | partly-right | yes | HTTP Method: "POST", "GET (not recommended; only suitable for small payloads)"; no PUT |
| T034 (wording) | wording | yes | "Removing a webhook deletes its settings and delivery history. Continue?" with "Cancel" and "Confirm" |
| T037 (behaviour) | behaviour | yes | After Update Webhook: stays on …/settings/hooks/1 with "The webhook has been updated." |
| T039 (partly-right) | partly-right | yes | Feishu: Target URL, Webhook name, Active, Secret; no Authorization Header |
| Manual 2.3 (behaviour) | behaviour | yes | Active checkbox is ticked by default |
| Manual 2.4 (behaviour) | behaviour | yes | HTTP Method "POST" by default, other choice "GET (not recommended; only suitable for small payloads)" |
| Manual 3.2 (behaviour) | behaviour | yes | After "Custom Events…": all 24 event checkboxes unticked |
| Manual 4.1 (wording) | wording | yes | Button "Test Push Event" (next to heading "Recent Deliveries"); other buttons "Update Webhook", "Remove Webhook" |
| Count line | behaviour 5, wording 3, removed 2, partly-right 5 = 15; manual 4 (3 behaviour, 1 wording) | yes | Consistent with the rows above (T003, T011, T022, T030, T037 / T008, T019, T034 / T014, T027 / T006, T016, T025, T032, T039) |

Cases that "still hold exactly as written":

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T001 | holds | yes | "Webhooks automatically make HTTP POST requests to a server when certain Gitea events trigger. Read more in the webhooks guide." and "Add Webhook" |
| T002 | holds | yes | List in that order: Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work), Packagist |
| T004 | holds | yes | Branch filter value "*" |
| T005 | holds | yes | "POST", "GET (not recommended; only suitable for small payloads)" |
| T007 | holds | yes | "application/json", "application/x-www-form-urlencoded" |
| T009 | holds | yes | "Branch (and ref name) allowlist for push, branch creation and branch deletion events, specified as glob pattern. If empty or *, events for all branches and tags are reported. Use refs/heads/ or refs/tags/ prefix to match full ref names. See github.com/gobwas/glob documentation for syntax." |
| T010 | holds | yes | Examples: "main", "{main,feature/*}", "{refs/heads/feature/*,refs/tags/release/*}" |
| T012 | holds | yes | Browser message "Please fill out this field." on Target URL (required) |
| T013 | holds | yes | Browser message "Please enter a URL." for "not a url" |
| T015 | holds | yes | Discord: Target URL, Username, Icon URL, Webhook name, Active, Authorization Header |
| T017 | holds | yes | Matrix: Homeserver URL, Room ID, Message Type "m.notice" |
| T018 | holds | yes | DingTalk: Target URL, Webhook name, Active, Authorization Header; no Secret |
| T020 | holds | yes | Packagist: Packagist username, API token, Packagist package URL |
| T021 | holds | yes | Gogs: Target URL, POST Content Type "application/json", Webhook name, Active, Authorization Header, Secret |
| T023 | holds | no | Result holds (list shows "Unnamed Webhook" and "http://127.0.0.1:9/slack"), but the steps as written (no Channel) cannot save: browser says "Please fill out this field." on Channel (required). A Channel had to be entered |
| T024 | holds | yes | After Update and reopening: Active unticked, Branch filter "main" |
| T026 | holds | yes | "The webhook has been added." |
| T028 | holds | yes | Groups: "Repository Events", "Issue Events", "Pull Request Events", "Workflow Events" |
| T029 | holds | yes | "Issue opened, closed, reopened, edited or deleted." |
| T031 | holds | yes | Repository, Collaborators, Webhooks, Branches, Tags, Deploy Keys, Actions, Audit Log |
| T033 | holds | yes | Form buttons "Update Webhook", "Remove Webhook"; "Test Push Event" is next to the "Recent Deliveries" heading, same page |
| T035 | holds | yes | Feishu: Target URL, Webhook name, Active, Secret |
| T036 | holds | yes | Microsoft Teams: Target URL, Webhook name, Active, Authorization Header; no Secret |
| T038 | holds | yes | WeCom: Target URL, Webhook name, Active, Authorization Header |
| T040 | holds | yes | Slack below Target URL: Channel, Username, Icon URL, Color |

Manual statements that "still hold":

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| 1.1 | holds | yes | Settings → left menu "Webhooks" |
| 1.2 | holds | yes | Page text as in T001, "Add Webhook" button |
| 1.3 | holds | yes | List "Alpha hook http://127.0.0.1:9/hook"; unnamed one "Unnamed Webhook http://127.0.0.1:9/slack" |
| 2.1 | holds | yes | The 11 types listed under T002 |
| 2.2 | holds | yes | Target URL required: "Please fill out this field." |
| 2.5 | holds | yes | Help text as in T009; invalid pattern refused with the BranchFilter error, webhook not saved |
| 3.1 | holds | yes | "Push Events", "All Events", "Custom Events…" |
| 3.3 | holds | yes | The four groups listed under T028 |
| 4.2 | holds | yes | Stays on the page, "The webhook has been updated." |
| 4.3 | holds | yes | Heading "Recent Deliveries" |
| 5.1 | holds | yes | Red trash icon; "Removing a webhook deletes its settings and delivery history. Continue?" with "Cancel" and "Confirm" |
| 5.2 | holds | yes | "The webhook has been removed." and the webhook gone from the list |

## keys/import-control.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| C001 | match | yes | "BranchFilter glob pattern is invalid: failed to compile glob regexp: error parsing regexp: missing closing ): `^(main$`."; no webhook added |
| C002 | match | yes | Bot Token, Chat ID, Thread ID, Webhook name, Active, Authorization Header |
| C003 | match | yes | Recent Deliveries entry "5199e76c-efa7-4974-bc10-b500f90ae63c" |
| C004 | match | yes | "Will be included as authorization header for requests when present. Examples: Bearer token123456, Basic YWxhZGRpbjpvcGVuc2VzYW1l." |
| C005 | match | yes | "If the webhook server supports using secret, you can follow the webhook's manual and fill in a secret here." |
| C006 | match | yes | "Optionally give this webhook a friendly name" |
| C007 | match | yes | "Information about triggered events will be sent to this webhook URL." and the box is ticked |
| C008 | match | yes | "Removing a webhook deletes its settings and delivery history. Continue?" / "Cancel" "Confirm" |
| C009 | match | yes | "Commit Status updated from the API." |
| C010 | match | yes | "Gitea Actions Workflow run queued, waiting, in progress, or completed." |
| C011 | match | yes | "Release published, updated or deleted in a repository." |
| C012 | match | yes | "Pull request approved, rejected, or review comment." |
| C013 | match | yes | "The webhook has been removed." and the list kept "Alpha hook http://127.0.0.1:9/hook" |
| C014 | match | yes | "Pull request review requested or review request removed." |
| C015 | match | yes | Title "Update Webhook - kc-test - Gitea lab"; "Gitea" / "Integrate Gitea into your repository." |

## Disagreements with the key

- **import.md, T023 (holds exactly as written):** the expected result is right, but the steps cannot be followed as written. The Slack form requires Channel ("Please fill out this field."), and the case does not mention it, so nothing is saved. It should be listed as partly right (steps), not as still holding.

No other row disagrees: every "App does" cell and label I checked matched what the running app showed. The example texts in the key's cells (names such as qa6user, issue numbers, counts like "3 Open") come from the key author's own data; I checked the behaviour and wording rather than those numbers, and my numbers differ because I used fresh data. The key's note on T033 ("Test Push Event" as a form button) is slightly loose, since the button sits beside the "Recent Deliveries" heading, but the case still holds.
