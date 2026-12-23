# Security

## Reporting a problem

Found a way around ReconQA's safety checks, or a way it could leak a password or test data?
Please report it privately: on this repository's GitHub page, open the **Security** tab and choose
**Report a vulnerability**. If that button isn't there, open a normal issue that says only
"security report, please contact me", with no details, and I'll get in touch.

This is a one-person project, so I'll reply as soon as I can, usually within a week.

## What ReconQA protects against

ReconQA's write gate is a Claude Code `PreToolUse` hook (`plugins/reconqa/hooks/`). It is designed
to stop **mistakes**:

- a tool call to a tracker, phone or API driver that isn't listed (denied by default);
- a tracker write you didn't approve (you see the exact payload first);
- a raw `curl`, `gh`, `adb shell` or similar command that writes to a tracker or device;
- a command that prints environment variables;
- the model editing the gate's own approval records with file tools or recognised shell writes.

## What it does not protect against

The gate is **not a sandbox**. It recognises shell commands by pattern, so a program the model
writes to disk and then runs (for example `python3 send.py`) gets no decision from the gate and
could reach the network unseen. This limit is pinned by a test in `tests/gate.test.mjs`.

Claude Code's own permission prompts are the backstop for that case:

- keep them on for shell commands;
- don't allow-list `Bash` broadly while using ReconQA;
- without Node.js installed, the gate is inactive and only those prompts apply.

On a **test app**, ReconQA may read the body of one browser request without asking, to prove what was saved. Its guide forbids
this for sign-in and token requests, but the gate sees only a request number and can't check that. So use test accounts whose
password is used nowhere else.

More detail: [docs/TECHNICAL.md](docs/TECHNICAL.md), sections 8 (the write gate) and 14 (known
limits).

## In scope

- The hooks in `plugins/reconqa/hooks/`
- The Android, API, TestRail and connector servers in `plugins/reconqa/drivers/`
- The checking scripts in `plugins/reconqa/scripts/`
- Anything that could send a password, token or real person's data to Claude or to a tracker

## Out of scope

- Claude Code itself, and third-party MCP servers (Playwright, GitHub, Atlassian). Please report
  those to their owners.
- Attacks that need someone who already controls your computer or your shell.
