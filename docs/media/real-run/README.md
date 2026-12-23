# The real-run video

`docs/media/real-run.gif` (and `real-run.mp4` here) is one real, interactive ReconQA session, recorded on 2026-12-13:

- **Command:** `/reconqa:write-cases tickets/gitea-issue-page.md` (the benchmark v6 ticket), ReconQA 0.5.0, Claude Sonnet, Gitea 28.4.0 on a local test server.
- **Recording:** the terminal output was captured byte for byte with `script` (`record.sh`) and replayed in xterm.js (`render.mjs`). Nothing is reordered or rewritten; two things about the account (the plan's name and a usage-limit line) are covered. Pauses are capped at 1.2 s and the whole run (about 2.5 minutes) is sped up to 45 s.
- **Trimmed:** the folder-trust question at the start and the idle wait at the end. The home folder name in paths was replaced with a placeholder of the same length.
- **What it shows:** ReconQA explores the issue page, reports the AC4 (pinned issue still listed) and AC6 (no "Other" reason) mismatches, removes a case for behaviour it never saw, is blocked by its own safety gate when it tries an unsafe browser command, deletes the 4 test issues it created, and Claude Code asks before running a shell command (the recording ends there).
- **Not found in this run:** the AC7 capital-letter difference, which the two benchmark runs reported.

The test cases file this run wrote: [cases-written-in-the-video.md](cases-written-in-the-video.md).

`docs/media/install.gif` (and `install.mp4` here) is a real setup in a fresh folder, sped up, with the same two things covered.
