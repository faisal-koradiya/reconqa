# App driver adapter: Playwright MCP

Tested with `@playwright/mcp` 0.0.85. Tool names below assume the server is installed as
`playwright` (prefix `mcp__playwright__`); if yours differs, set `capabilities.app_driver.server_prefix`.

Recommended server flags: `--isolated --allowed-origins "<app url>;<each app.extra_origins>"` (keeps
the browser on your app; a separate API host must be listed or every API call is blocked),
`--image-responses omit` (screenshots go to files, not into the conversation; saves tokens),
and `--output-dir` outside the atlas folder (it also collects snapshots and console logs).
Add `--headless` for unattended runs, `--storage-state <app.auth.browser_state>` for a logged-in start.

Add it to a project (local scope, run in the project folder):

    claude mcp add playwright -- npx -y @playwright/mcp@0.0.85 --isolated --headless \
      --allowed-origins "http://localhost:3000" --image-responses omit --output-dir .playwright-output

Add `--storage-state .reconqa/auth/state.json` once that file exists (a logged-in start).
**Second-user browser (optional).** Checks that need a second user, or the signed-out screens, run in a
second Playwright server named `playwright2` that never loads the saved login, so the first browser is
never signed out (signing out would end the saved session on the server). Add it the same way, with the
same flags but **without** `--storage-state` (`/reconqa:doctor` prints the exact command):

    claude mcp add playwright2 -- npx -y @playwright/mcp@0.0.85 --isolated --headless \
      --allowed-origins "http://localhost:3000" --image-responses omit --output-dir .playwright-output/second

Its tools are `mcp__playwright2__browser_*`, checked by the same tool map. Without it, those checks stay open.

To avoid a prompt on every browser step, allow its tools in `.claude/settings.local.json`:
`{"permissions": {"allow": ["mcp__playwright__*", "mcp__playwright2__*"]}}` (use your prefix if you named the server differently). Example: `examples/juice-shop/.mcp.json`.

**Time limit.** A browser call has no time limit of its own: when a page freezes, one call can wait for hours. Set two minutes in
`.claude/settings.local.json`: `{"env": {"MCP_TOOL_TIMEOUT": "120000"}}` (all MCP servers), or `"timeout": 120000` on each browser
server in `.mcp.json`. `/reconqa:doctor` checks it.

| Need | Tool |
|---|---|
| Open a URL | `browser_navigate` |
| Read the page as text (preferred) | `browser_snapshot` |
| Click / type / choose / press | `browser_click`, `browser_type`, `browser_select_option`, `browser_press_key` |
| Fill several fields | `browser_fill_form` |
| Evidence screenshot | `browser_take_screenshot` (give a `filename`) |
| Wait for text or time | `browser_wait_for` |
| Console errors | `browser_console_messages` |
| Close | `browser_close` |

**Type like a user: click first.** `browser_type` puts text into a field without clicking it, which no user can do. Click the field
(`browser_click`), then type. Close an open menu or dialog first, unless the check is about it. Without the click, a page can react in
ways no user ever sees, and one real app froze completely.

**Read what was really saved.** When no screen shows the saved value, find the request in `browser_network_requests`, then call
`browser_network_request` with its `index` and `"part": "request-body"` (what was sent) or `"part": "response-body"` (what was saved).
On a test app this needs no question. Always give `part`: without it the login headers come along, so the gate asks. Only for requests about
your own test data, never for sign-in, token, session or password requests.

**Upload a file.** Make it with `node "<plugin>/scripts/test-file.mjs" <test-data name>.txt` (also .csv, .png, .pdf; `--size 12MB` for size limits,
`--text "…"`); `<plugin>` is the folder three levels above this guide. It prints the full path. Click the app's upload button, then
`browser_file_upload` with that path in `paths`. On a test app this needs no question; any other file on this computer does. An upload that a
criterion names has to be tried, not left open. To close a file window, call `browser_file_upload` without `paths`.

**When the browser stops answering.** One call that times out: look once (`browser_snapshot`). Second time-out in a row: that browser
is gone, and closing it or opening a tab doesn't bring it back. Make no more calls to it. Then:
1. Is it the app? With the other browser, if it may do this step, repeat the last step the way a user does it. It freezes again: that is a
   difference to report (exact steps, "the page stops responding"). It doesn't: don't report it.
2. Finish what the other browser can still check, as its own user.
3. Write the result with what was checked. List every check that was not done, with the reason "the browser stopped answering", and the
   test data that is still there. Never leave without a result, and never count an unchecked point as passed.
4. Tell the user: type `/mcp`, choose this browser, Reconnect, then run the same command again.

Safety notes: tools that read cookies, storage or full request headers are asked by the ReconQA
gate (they can show login tokens). Keep `--output-dir` outside the project or gitignored: traces,
videos and snapshots can contain personal data. When a page asks "are you sure?" before deleting
or paying, dismiss the dialog (`browser_handle_dialog` with accept false) unless the step is allowed.
