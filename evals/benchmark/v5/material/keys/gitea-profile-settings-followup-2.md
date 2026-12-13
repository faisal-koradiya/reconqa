# Key: gitea-profile-settings-followup-2 (Gitea 28.4.0). Checked in the app on 2026-12-13.

Method: Playwright on /user/settings. Tooltips read from the option/label tooltip text (data-tooltip-content, shown on hover). State was restored to defaults after testing.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Divider and heading "Privacy" below Location | Divider, then bold "Privacy" heading after Location | match |
| 2 | Dropdown Public, Limited, Private; default Public | Options Public, Limited, Private in this order; shows "Public" by default | match |
| 3 | Limited / Private tooltips | Limited: "Visible only to authenticated users"; Private: "Visible only to members of organizations you have joined" | match |
| 4 | Hide Email Address ticked by default | Unticked by default | mismatch |
| 5 | Tooltip says pushed commits are also rewritten | Tooltip: "This will hide your email address from your profile, as well as when you make a pull request or edit a file using the web interface. Pushed commits will not be modified. Use 1+labadmin@noreply.127.0.0.1 in commits to associate them with your account." (pushed commits are NOT modified) | mismatch |
| 6 | Hide Activity tooltip | "Makes the activity visible only for you and the admins" | match |
| 7 | Both stay ticked after save + reload | Both ticked after "Your profile has been updated." and reload | match |
| 8 | Email Address row disappears after saving with Hide Email ticked | Row still shown: "lab@example.test" | mismatch |
