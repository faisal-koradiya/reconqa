---
name: test-summary
description: One page for a manager or the team that says what was tested, what passed and failed, which questions and bugs are open, and what was not tested, counted from ReconQA's own files. Use when the user runs /reconqa:test-summary, or asks for a test summary, test status, sign-off page or release test report.
argument-hint: "[release or sprint name] [cases files…]"
allowed-tools: Bash(node:*), Read, Glob
---

# Test summary

A script counts everything from the cases files, run reports, bug drafts, break tests, checked bug lists and missed bugs, so nothing is invented. Don't add numbers or a verdict of your own: whether to
release is the team's decision.

1. Which tickets? The user named a release or files: use those. More than five cases files and no hint: show the list once and ask which belong to it. Otherwise take all.
2. `node "${CLAUDE_PLUGIN_ROOT}/scripts/test-summary.mjs" --project . [--title "<release or sprint>"] [--since <YYYY-MM-DD>] [<cases.md> …]`
   writes `<output.reports>/test-summary-<date>.md` and the same as a web page (`.html`) that can be opened, printed or sent.
3. If it refuses, say what it found and where; the user changes the source file.
4. Show the first part (the counts and "Look at this first") and the path of the web page. Say what would make the picture better, only from the page: cases that
   were never run (`/reconqa:run-cases`), questions for the team, bugs without a draft (`/reconqa:draft-bug`).
5. Remind them to read it before sending it: names and customer details in the texts are not checked. Nothing was sent.
