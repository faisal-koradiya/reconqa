# Key: gitea-profile-settings-followup-1 (Gitea 28.4.0). Checked in the app on 2026-12-13.

Method: Playwright on /user/settings. Error messages stay on the page (red flash box), caught after submit. Username tests were submitted with the invalid/reserved names only, so the real username was never changed.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | `ftp://example.test` → "Website is not a valid URL." | Error "Website is not a valid URL." | match |
| 2 | `https://example.test` saves with success message | "Your profile has been updated." | match |
| 3 | Two red notes appear when username is edited | Both notes shown after typing: "Note: Changing your username also changes your account URL." and "The old username will redirect until someone claims it." (hidden before typing) | match |
| 4 | `explore` → reserved error | `The username "explore" is reserved.` | match |
| 5 | `bad name` → long name-rule message | "Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden." | match |
| 6 | After a failed save the form keeps typed values | After the error the page reloads with the last saved values; typed `ftp://example.test` / `Keep me` were gone (fields showed https://example.test / Pune) | mismatch |
| 7 | Username accepts at most 30 characters | Typing 60 characters keeps 40 | mismatch |
| 8 | Error shown in red box at top of page | Red message box (class "ui negative message flash-message flash-error") at top of the page | match |
