- **AC4**: ticket says entering an invalid pattern shows "Invalid or unsafe regex pattern." The app does not show it while typing; it appears only after clicking **Add** (Add is enabled for `(`). Message text is identical.
- **AC7**: ticket says the tag has "a background in the chosen colour". The app uses a translucent tint (about 18% opacity of #ff0000), not the solid chosen colour.
- **AC5**: ticket implies every rule shows its colour as a hex code. A rule added with no colour (left at #ffffff) shows a disabled "Default" button instead of a hex code. Also the add-form colour resets to #ffffff after **Add** (not stated).
- **AC2**: ticket doesn't mention that **Clear** is disabled until a colour is chosen (and that it is disabled in the add form by default).
- **AC3**: matches (Add also disabled for whitespace-only input; not in ticket).
- Not in ticket: "Tag already exists." message for duplicates (case-sensitive: `QA-TAG` and `qa-tag` both allowed).
- Ticket "Where" says Account menu → Settings → Tags and a `QA-` prefix; I used the URL /setting#tags and lowercase `qa-` per test-data rules. AC1, AC6 and AC8 match the app.

