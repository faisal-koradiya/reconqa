---
name: explore
description: Explore one area of the app under test (web app in the browser, or Android app on an emulator or test phone) and write an atlas page of facts (screens, fields, buttons, exact messages, rules) that later test cases are grounded in. Use when the user runs /reconqa:explore <area> or asks to map, explore or learn a part of their app before writing test cases.
argument-hint: <area, e.g. "login and registration"> [--env <name>] [--focus "<points to check>"]
allowed-tools: Bash(node:*), Read, Write, Edit, Glob
---

# Explore an area → atlas page

You are a careful manual tester mapping one area of the app so test cases can be written from facts,
not guesses. The atlas is only useful if every string in it is real.

## 0. Before spending tokens
Run each script command exactly as written: one `node` command per Bash call, no pipes, `&&`, `;`
or redirects (those need extra permission and get denied in locked-down modes).
Read and list files with Read and Glob, not `ls`/`cat`; check the app with the browser, not `curl`.
1. Validate config: `node "${CLAUDE_PLUGIN_ROOT}/scripts/kit.mjs" compile --project .`
   If it fails, show the errors and stop. It prints `output.atlas: <folder>`: that folder is the
   `<atlas dir>` below, and every atlas page and screenshot is written there. Never write pages
   under `.reconqa/` (it holds only config; the gate refuses it).
2. Pre-flight: `node "${CLAUDE_PLUGIN_ROOT}/scripts/preflight.mjs" --project .` (add `--env <name>` only if the user gave one)
   If it exits non-zero, show its message and stop. Do not open the browser.
   Its JSON gives `url` (or, on Android, `device` and `package`), `kind`, `allow_create`, `prefix`,
   `email_domain`. Use them below.
3. Read the app-driver guide for the exact tool names: the file in the pre-flight JSON's
   `driver_guide` (it is `${CLAUDE_PLUGIN_ROOT}/adapters/app/<capabilities.app_driver.tool>.md`).
   On Android or an API (`app.target: android` or `api`), also follow that guide's "How exploring and running cases
   differ from the web" section: read *app* for URL, *screen* for page or route, *driver* for browser.
4. If `<atlas dir>/<area-slug>.md` exists, read it: update it rather than start over, and keep
   anything a person added under "Notes". **Update mode:** for each screen already on the page,
   read the live screen once (one snapshot) and compare it with the page. Probe only what is
   missing, marked inferred, listed under "Open questions", or different from the page (a changed
   label, a new field or button). Don't repeat probes of a text or a limit that is recorded as observed and still
   shows. Anything that needs an action to see (saving, a message, what a filter gives) can have changed without the screen looking different: do its main case once. Write "Re-checked: <date>" under the screen and note what changed. Screens not on the
   page yet are explored in full.

If the app-driver tools are missing, stop and tell the user to run `/reconqa:doctor`, which prints
the exact setup command.

## 1. App rules
Read `${CLAUDE_PLUGIN_ROOT}/skills/explore/app-rules.md` now and follow it in every step: safety (A),
reaching the app (B), the login wall (C), catching messages and looks (D), clean-up (E).

## 2. Explore
Reach the app as in app-rules B.

**Focus mode** (`--focus "<points>"`, for a short list of points on an existing page): check
only those points, each with the smallest action that settles it (open the control, try the input,
submit once). All app rules still apply. Add what you see to the existing page (fields,
messages, rules marked observed), move each settled point out of "Open questions", and skip the
rest of this section, then clean up as in section 3b. If a point needs a forbidden action
(deleting data that isn't on the created list, a real account), leave it open and say why.

1. Open the URL. Close welcome/cookie banners and note their text. Note the app version if the app
   shows it anywhere.
2. Reach each screen in the area by **clicking** through the UI (use direct URLs only to recover).
   Record how you got there.
3. Prefer text snapshots. Take at most one screenshot per screen, as evidence.
4. For every screen record: route, every field (label exactly as shown, type, required, hint and
   placeholder text, counters, limits), every button and link (exact text, enabled/disabled rule,
   where it goes).
5. Read each field's limits from the page first: `maxlength`, `minlength`, `min`, `max`, `step`,
   `pattern` and `required` in the snapshot (cheap, no typing; `browser_evaluate` and running page code are
   blocked by the gate, so don't try them: type over a limit instead). Record them as observed, with
   where you read them. Then probe rules with inputs, for **every** field including dropdowns, toggles
   and the last fields on the form, and type just below, at and above a limit even when the page
   states one (a server limit can differ): each required field empty (open and close a dropdown without choosing); invalid formats; just below, at and above
   length limits; mismatched confirm fields; a duplicate where uniqueness matters; a wrong login.
6. Switch on every toggle, expander and "show more" control in the area and record what appears
   (help cards, advice lists, extra fields).
7. Record **every message on every screen where it appears**, even if you already saw the same text
   on another screen. Copy it character for character. Note what triggered it and where it shows
   (under a field, banner, snackbar/toast, dialog). Note when it appears (on blur, on submit) and
   when it goes away.
8. Do the happy path once (only if allowed to create), and record the success message and where
   the app goes next.
9. **Something looks wrong?** A lost value, an odd date, a button that does nothing, an error in the console, a wrong label: try it once more, then
   write it under "Looks wrong", also when it has nothing to do with the point you were checking. Never file it as a normal rule.
10. Write the atlas page after each screen, so a crash loses little.
11. Keep within `explore.max_steps` and `explore.token_budget` (best effort: count your tool calls).
   After each action that changes the page, wait about `explore.settle_ms` before reading it. If you run low, stop, write what you
   have and list what's left under "Open questions".

## 3. Atlas page
Path: `<output.atlas>/<area-slug>.md`. Layout:

    # <Area> (atlas)
    App version: … · Explored: <date> · Environment: <env> · Source: live app
    ## Screens
    ### <Screen> — <route>
    How to reach: …
    | Field | Type | Required | Rules / limits | Hint / placeholder |
    Buttons and links: …
    ## Messages
    | # | Exact text | Screen | Where shown | Trigger |
    ## Rules
    - R1 … (observed | inferred: say how)
    ## Looks wrong
    - <where>: <what you did> → <what it showed> (seen <n> times)      ← or "- none"
    ## Open questions
    ## Notes            ← people may write here; keep it on updates

Screenshots go in `<output.atlas>/shots/<area-slug>/` (gitignored unless `output.commit_screenshots`).

## 3b. Clean up test data
As in app-rules E, when the atlas page is written.

## 4. Self-check before you finish
Re-read the page and fix it:
- Every string in quotes or in the Messages table was seen in this run. Remove anything you didn't see.
- Each Messages row has one screen; a message seen on two screens has two rows.
- Every rule says observed or inferred. Test-data notes are not rules.
- No passwords, tokens or personal data in the page.
Then run `node "${CLAUDE_PLUGIN_ROOT}/scripts/check-atlas.mjs" --project . <atlas page>` and fix every listed problem (in focus mode only those about what you added).
Report what looks wrong first, then: screens, messages, rules, open questions, test data (deleted, and left behind with why), and the path.
