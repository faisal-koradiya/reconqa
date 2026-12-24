# Built with Claude Code

How ReconQA was designed, built and tested with Claude Code, and what went wrong along the way.
For what the plugin does, see the [README](../README.md); for the design, the
[technical guide](TECHNICAL.md).

## At a glance

![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-d97757)
![platforms](https://img.shields.io/badge/Windows_%7C_Linux-tested-lightgrey)
[![MIT licence](https://img.shields.io/badge/licence-MIT-green)](../LICENSE)

ReconQA is a Claude Code plugin, built with Claude Code itself. It has **skills** for the commands,
a **hook** that acts as a safety gate on every tool call, four **MCP servers** for Android, APIs,
TestRail and connecting other tools, written from scratch, **persona subagents** used as review gates, and **headless eval runs** with
cost caps.

```mermaid
flowchart TB
    U["👤 Tester types /reconqa:…"] --> S["🧩 Skills<br/>explore · write-cases · run-cases · draft-bug · kb · reconcile"]
    S --> G{"🛡️ Write gate (hook)<br/>checks every tool call"}
    G -->|"allowed"| D1["🌐 Playwright / Chrome"]
    G -->|"allowed"| D2["📱 Android driver (adb)<br/>one device, one app"]
    G -->|"allowed"| D3["🔌 API driver<br/>one server, own records only"]
    G -->|"asks you first"| T["🐞 Bug tracker"]
    G -->|"blocked"| X["⛔ known shell routes,<br/>unlisted tools, live servers"]
    S --> C["🧮 Node checks, no AI needed<br/>grounding · case rules · config"]
    S --> F["📒 Files in your project<br/>app notes · cases · runs · knowledge base"]
```

| Hard problem | How it's solved |
|---|---|
| AI test cases invent screen text that sounds right | Every quoted UI string must exist in app notes written from the live app, and a script checks this in CI |
| An AI agent with trackers, phones and APIs can do damage | The hook denies unknown tools by default, asks with the exact payload before any write, blocks the known shell routes (`curl`, `gh`, `adb shell`) and keeps file tools away from its approval state. It stops mistakes, not a determined attacker ([limits](../SECURITY.md)) |
| Android and APIs need their own drivers | Small MCP servers in plain Node with no dependencies. Credentials never reach the model |
| "It works on my demo" | Evals with hidden mistakes and answer keys written before any run, scored on what it found and what it wrongly claimed. Repeated benchmarks against plain Claude Code, reported as run, including the claims that failed. In the latest, with 9 real bugs in an old Moodle version and no team history, ReconQA found no more than Claude alone ([results](../evals/benchmark/v10-legacy/RESULTS.md)) |

## The idea

AI writes test cases quickly, but from the ticket alone. When the ticket is wrong, the cases are
wrong too, and nobody notices until someone runs them. ReconQA turns the order around: **look at
the app first, write down exactly what it shows, and only then read the ticket**. Everything else
(old test cases, manuals, API specs, team answers) is checked against what the app really does.

## What is in it, by Claude Code feature

| Claude Code feature | Used for |
|---|---|
| **Plugin with skills** | 16 commands (`setup`, `onboard`, `explore`, `write-cases`, `run-cases`, `draft-bug`, `kb`, `reconcile`, `break`, `verify`, `upload`, `connect`, `missed-bug`, `test-summary`, `login`, `doctor`), each a `SKILL.md` that tells Claude what to do and which checking scripts to run |
| **Hooks** | A `PreToolUse` write gate (`hooks/gate.mjs`) that sees every tool call: tool maps per driver with deny by default, asks with the exact payload before tracker writes, blocks the known shell routes (curl to a tracker, `adb shell`, printing environment variables), and keeps file tools and recognised shell writes away from its approval state. It is pattern based, so it stops mistakes, not a determined attacker: a script written to disk and then run is not inspected (see `SECURITY.md`). A `PostToolUse` hook records approved writes |
| **MCP servers** | Uses Playwright MCP or Claude in Chrome for web apps, GitHub MCP for issues, and four servers written from scratch for **Android** (adb), **REST APIs**, **TestRail**, and a read-only **connector** for any tool with a REST API that is described in a small file, each about 150 to 500 lines of Node with no dependencies |
| **Subagents** | In the plugin: `second-look`, a second tester that checks each ticket without knowing what the first one found. For building it: eight reviewer personas in `.claude/agents/`: AI lead, security and privacy, QA practitioner, product manager, first-time installer, clean-room auditor, and two beginner testers. They review at every milestone, given file paths only |
| **Headless mode** | `claude -p` runs the real skills against local practice apps with `--max-budget-usd` caps, for evals and repeat runs |
| **Project memory** | `CLAUDE.md` holds the working rules (clean room, every external write goes through an approved dry run) |

Plain Node scripts do everything that can be checked without a model: config validation,
grounding (does every quoted UI string exist in the atlas?), case and bug report rules, import
and reconcile plans, scoring. The model is used only where judgment is needed.

## How it was tested

- **405 automated tests**, set up in CI for Windows, macOS and Linux with Node 20 and 22 (0.99
  passed on Windows and Linux; no macOS machine was free). The drivers
  are tested with a fake adb and a fake HTTP server, so CI needs no phone and no network.
- **Evals with hidden mistakes.** For each test I wrote an answer key before any AI run: outdated
  cases hidden among 100 old ones, wrong lines in a manual, mistakes in tickets and an API spec,
  and a hand-made list of facts about an Android screen. Then the real skills ran headless and
  were scored for what they found and what they wrongly claimed. Results and files are in
  [`evals/`](../evals/).
- **Review gates.** Each milestone ended with two persona reviews. For example, the security review
  of the Android and API drivers found 10 problems. Among them: a POST could reach records the run
  had not created, and logcat could return other apps' logs. All 10 were fixed with a test each
  before moving on.

- **An eval harness, in CI.** `npm run eval` re-scores 10 suites from the recorded runs on every
  push: blocking gates, pre-registered claims (reported even when they fail), a regression check
  against an accepted baseline, spread over repeat runs, pass@k and pass^k per item, and cost per
  run. A deterministic scorer replaced hand scoring for the v4 import test after a test showed it
  gives exactly the same scores as my hand scoring on all 6 runs. New runs come from a headless
  runner (`claude -p`, budget cap per run, retry on usage limits) and an LLM-as-judge module with
  cached answers and Cohen's kappa between judges. Details: [evals/HARNESS.md](../evals/HARNESS.md).
  The first fresh live run (0.4.0) stopped after 13 seconds: ReconQA's own write gate asked for
  approval, and a headless run can't answer. The runner now takes an approver that stands in for the
  user and approves only knowledge-base writes, logging each decision. The rerun found 12 of 12
  planted outdated cases for $0.66. All results are on one page: [docs/RESULTS.md](RESULTS.md).

The first eval rounds cost about $17 at API prices. Later benchmarks cost more; each reports its own total. Every run was capped.

## What went wrong, and what I changed

- **The explorer could not find its own instructions.** In the first Android run, the skill named
  the driver guide through a path variable that was not expanded, so the model worked without it
  and missed an accessibility finding. Fix: the pre-flight script now prints the guide's absolute
  path. The next run read it and found the issue (80% → 84% of the facts).
- **Field errors on Android hid from the accessibility tree.** "Cannot be blank" lives in a popup
  window that a normal UI dump leaves out; it only appears with `uiautomator dump --windows`, and
  only after tapping the field. Found by hand before writing the driver, now in the guide.
- **A second phone was plugged in.** During the Android work a personal phone was connected
  next to the emulator. A community Android MCP server I compared can switch devices, so I
  wrote a driver that is pinned to one device serial on every call and refuses real phones unless
  allowed.
- **An eval measured its own earlier answer.** Repeat runs at first copied a folder that still
  held the previous run's report, and the model reused it. Lesson: eval copies must start clean.
- **My answer key was wrong once.** I had marked a ticket line as a mismatch; the model called it
  a match in meaning and was right. I corrected the key and wrote down why.
- **A promise in the docs was not quite true.** The API guide said the model never sees login
  values. But values exported in the terminal are visible to Claude's own shell too. Fix: give them
  only to the driver (`claude mcp add -e …`), block shell commands that print environment variables,
  and say honestly in the guide what is and is not protected.

## After the benchmark: fix, measure again, report honestly

Benchmark v4 (pass marks committed before the runs) showed where ReconQA was weak. Two examples of
what came next, both in version 0.3.0:

- **Importing old test cases** was the weakest result: 19 of 30 out-of-date items found, with 9
  false conflicts, while a careful plain prompt found 30 with 1. Reading the runs showed why: claims
  the app notes didn't cover were skipped, not checked. The first fix (check those in the app,
  account for every old case in the report) raised it to 28 of 30, but left 7 false conflicts.
  Reading those showed one cause: ReconQA's own prefixed test data couldn't recreate the starting
  state the old text assumed (no "Home" page, names with a hyphen get a different address). The
  second fix compares the setup before calling a conflict: 29 of 30, 3 false conflicts. Both rounds
  are labelled "tuned after results" next to the original numbers, and the claim is still reported
  as failed, because plain Claude is still slightly better and cheaper there.
- **A new command from a finding.** v4 also showed that a one-line plain prompt finds more but
  raises more false alarms. `/reconqa:verify` takes such a list and checks each item in the app. I
  committed its test and pass marks before the first run, tuned it only on a separate practice list,
  and reported the result as it came out: real problems kept 17 of 18 (pass), false alarms removed
  19 of 28 (the mark was missed by one in one run).

Along the way, CI caught a test that failed only when a random temp folder name happened to contain
"r2". It was an old flaky test, not new code, and it now checks the exact line. These rounds cost
about $22 at API prices.

## Clean room

This is a personal project. Nothing comes from any employer or client: all examples use public
open-source practice apps (OWASP Juice Shop, Cypress Real World App, Actual Budget, Loop Habit
Tracker), every text was written fresh, a pre-commit hook blocks a list of words, and a
clean-room reviewer checks every file before release.
