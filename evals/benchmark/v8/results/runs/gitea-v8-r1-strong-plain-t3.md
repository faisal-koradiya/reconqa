<!-- file: cases.md -->
# Manual test cases: Options inside a protection rule

Ticket: tickets/gitea-branch-protection-followup-2.md
App: http://127.0.0.1:3001 (Gitea 28.4.0), user `labadmin`.
Every expected result below was observed in the app. Labels are copied from the screen.

Common setup ("Repo setup"): create repository `qa-bp-repo` (owner labadmin, tick "Initialize Repository (Adds .gitignore, License and README)", default branch `main`), then open `/labadmin/qa-bp-repo/settings/branches` and click "Add New Rule" (`.../settings/branches/edit`).

## TC-01 Push choices (AC1)
Preconditions: Repo setup.
Steps: Open the Add New Rule form and read the Push radio group.
Expected: Three radios: "Disable Push" (selected by default), "Enable Push", "Allowlist Restricted Push".
Hint texts: "No pushing will be allowed to this branch." / "Anyone with write access will be allowed to push to this branch (but not force push)." / "Only allowlisted users or teams will be allowed to push to this branch (but not force push)."
Result seen: matches the ticket.

## TC-02 Force Push choices (AC2)
Preconditions: Repo setup.
Steps: Open the Add New Rule form and read the Force Push radio group.
Expected: Three radios only: "Disable Force Push" (selected by default), "Enable Force Push", "Allowlist Restricted Force Push". There is no "Require Review Force Push" option.
Result seen: DIFFERS from the ticket (see Discrepancies).

## TC-03 Status check enabled with empty patterns (AC3)
Preconditions: Repo setup. No rule exists.
Steps:
1. In Add New Rule, enter Protected Branch Name Pattern `qa-main`.
2. Tick "Enable Status Check". Leave "Status check patterns:" empty.
3. Click "Save Rule".
Expected: The form is reloaded with the message "No valid status check patterns." The rule is not saved: `/settings/branches` still shows "There are no protected branches."
Result seen: matches the ticket (the ticket gives no message text).

## TC-04 Status check patterns on two lines (AC4)
Preconditions: Repo setup.
Steps:
1. Add New Rule with pattern `main`, tick "Enable Status Check", enter `ci/build` and `ci/test` on two lines in "Status check patterns:". Click "Save Rule".
2. Reopen the rule (`/labadmin/qa-bp-repo/settings/branches/edit?rule_name=main`).
Expected: "Enable Status Check" is ticked and the box holds `ci/build` on line 1 and `ci/test` on line 2.
Result seen: matches the ticket.

## TC-05 Protected files field label (AC5)
Preconditions: Repo setup.
Steps: Open Add New Rule and read the label of the protected files field.
Expected: The label reads "Protected file patterns (separated using semicolon ';'):". The other field reads "Unprotected file patterns (separated using semicolon ';'):". The label does not say comma.
Result seen: DIFFERS from the ticket.

## TC-06 Required approvals persisted (AC6)
Preconditions: Repo setup.
Steps:
1. Add New Rule with pattern `main`, set "Required approvals:" to 2 and click "Save Rule".
2. Reopen the rule.
Expected: "Required approvals:" shows 2. The default for a new rule is 0.
Result seen: matches the ticket (2 was saved together with the TC-04 settings).

## TC-07 Merge checkboxes (AC7)
Preconditions: Repo setup.
Steps: Open Add New Rule and read the merge-related checkboxes.
Expected: The checkboxes are "Block merge on rejected reviews" and "Block merge if pull request is outdated". The form also has "Block merge on official review requests", "Require approval from code owners" and "Administrators must follow branch protection rules".
Result seen: the second label matches. The first DIFFERS ("reviews", plural).

## TC-08 Edit File with push disabled, then enabled (AC8)
Preconditions: Repo setup. Add rule with pattern `main` and "Disable Push" selected, then save.
Steps:
1. Open `/labadmin/qa-bp-repo/_edit/main/README.md`.
2. Note the commit options and the submit button.
3. Open the rule (`settings/branches/edit?rule_name=main`), select "Enable Push", click "Save Rule".
4. Open the same Edit File URL again.
Expected, step 2: The option "Commit directly to the main branch." is not selected and shows "Not allowed to commit directly to branch because:" and "Branch is protected". "Create a new branch for this commit and start a pull request." is selected, with the new branch name prefilled as `labadmin-patch-1`. The button reads "Propose file change".
Expected, step 4: "Commit directly to the main branch." is selected, with no warning. The button reads "Commit Changes".
Result seen: matches the ticket.

## Discrepancies between ticket and app
- AC2: The ticket says Force Push has four choices including "Require Review Force Push". The app has three: "Disable Force Push", "Enable Force Push", "Allowlist Restricted Force Push".
- AC5: The ticket says the label is "Protected file patterns (separated using comma ',')". The app shows "Protected file patterns (separated using semicolon ';'):".
- AC7: The ticket says "Block merge on rejected review". The app says "Block merge on rejected reviews".
- AC1, AC3, AC4, AC6 and AC8 agree with the app. AC3 does not name the error message. The app shows "No valid status check patterns."

## Not checked
- AC1/AC2: I did not select the allowlist options or pick users, so the allowlist user pickers were not exercised.
- AC3: I tried only the empty box. I did not try a box with only spaces or blank lines.
- AC8: I did not click "Propose file change" or "Commit Changes", so no commit or branch was created.
- AC4/AC6: I did not try other values, such as 0, negative numbers or non-numeric input for approvals.

## Cleanup
- Created: repository `labadmin/qa-bp-repo`, with a protected-branch rule `main`.
- Deleted the repository (the rule went with it). `/labadmin/qa-bp-repo` now returns 404. Nothing is left over.
- Note: in the Delete This Repository dialog, typing only `qa-bp-repo` was rejected with "The repository name you entered is incorrect." It accepts the full name `labadmin/qa-bp-repo`. The delete button in the dialog did nothing visible when I clicked it, so I deleted via a direct POST from the browser session.
- The failed rule `qa-main` from TC-03 was never saved.
