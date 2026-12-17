<div align="center">

# 🔍 ReconQA

### The AI QA partner that checks the real app before it trusts the ticket

Test cases, test runs and bug reports for **websites, Android apps and REST APIs**.<br>
Built for manual testers. No coding: you type short commands, and the guide gives you every line.

[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-0.5.0-blue)
![licence](https://img.shields.io/badge/licence-MIT-green)

<img src="docs/media/stats.png" alt="26 of 26 ticket mistakes found (13 mistakes, 2 runs; plain Claude Code: 25). 96% of its warnings were real, 26 of 27 (plain Claude Code: 81%). 12 of 12 outdated cases caught, hidden among 100 old ones. 97 of 97 screen texts copied exactly from the app, checked by a script." width="900">

<sub>From benchmarks on public apps: 13 mistakes hidden on purpose, 2 runs each, answers written down before any run.
"Plain Claude Code" is the same AI tool without ReconQA, given a careful prompt. [How we test →](docs/RESULTS.md)</sub>

**👀 [See real output, nothing to install](examples/juice-shop/qa/cases/new-customer-registration.md)**
&nbsp;·&nbsp;
**🚀 [Try it (about 30 minutes)](#try-it)**
&nbsp;·&nbsp;
**🙋 [Step-by-step guide](docs/USER-GUIDE.md)**
&nbsp;·&nbsp;
**📊 [Results](docs/RESULTS.md)**
&nbsp;·&nbsp;
**🧑‍💼 [How it was built](docs/BUILT-WITH-CLAUDE-CODE.md)**

</div>

## The problem

Tickets drift away from the app. A benchmark ticket for Gitea, a public open-source app, says the
"Reason for locking" list includes **Other**. The app's list has no "Other", only a blank entry. The
ticket also says the timeline reads "locked as too heated", while the app writes "Too heated" with a capital T.

An AI that only reads the ticket writes test cases that expect "Other". The tests fail, and the
tester can't tell whether the app or the ticket is wrong. **ReconQA opens the app first.** Every
difference becomes a question for your team, and the test case points to it (for "Other":
"per ticket, currently fails: the app shows …"):

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/ticket-vs-app-dark.png"><img src="docs/media/ticket-vs-app.png" alt="Left: the ticket's acceptance criteria with 'and Other' and 'too heated' marked. Middle: real Gitea screenshots, the Reason for locking list with a blank entry, Too heated, Off-topic, Spam and Resolved but no Other, and the timeline line 'locked as Too heated'. Right: ReconQA's questions: Is Other expected, or is the empty entry the Other? Is the capital letter acceptable?" width="900"></picture></p>

### Watch a real run

<p align="center"><img src="docs/media/real-run.gif" alt="A real ReconQA session in a terminal, sped up: it runs /reconqa:write-cases on the Gitea ticket, reports that the pinned issue still appears in the normal list, is blocked by its own safety gate when it tries an unsafe browser command and switches to the normal tools, deletes the four test issues it created, and Claude Code asks before running a shell command." width="900"></p>
<p align="center"><em>One real session, recorded byte for byte and sped up from 2.5 minutes to 45 seconds. Watch for the moment its own
safety gate blocks a risky browser command. <a href="docs/media/real-run/">How it was recorded, full video and the test cases it wrote</a>.</em></p>

## What makes ReconQA different

- **Checked against your real app.** Every field, button and message in a test case is copied
  from the app, and a script checks this before anything is saved.
- **Asks instead of guessing.** When the ticket and the app disagree, it marks the difference in
  the test case and asks your team which one is right. It never quietly picks one.
- **Remembers your team.** Answer a question once and later tickets use it. It also reads an
  answers or decisions file your team leaves in the project.
- **Cleans up old test suites.** It checks your old test cases and manual pages against the app
  and lists what changed, down to one capital letter.
- **Plain files you own.** Everything it writes is a text file in your project's `qa/` folder,
  ready to read, change and keep in Git.
- **Careful by design.** It works on test servers, you log in yourself, and it checks with you
  before writing to your tracker or other tools.

## How it works

It works like a good new tester: look at the app, write down what you see, then read the ticket and
ask when the two disagree. Claude, Anthropic's AI assistant, does the clicking and writing.

```mermaid
flowchart LR
    APP["🖥️ Your app<br/>website · Android · API"] -->|"1 · look"| NOTES["📒 App notes<br/>exact texts, fields, rules"]
    DOCS["📄 Ticket · old cases<br/>manual · API spec"] --> CMP{"2 · compare"}
    NOTES --> CMP
    CMP -->|"they disagree"| ASK["❓ Question<br/>for your team"]
    CMP -->|"they agree"| CASES["✅ Test cases"]
    CASES -->|"3 · run"| RUN["▶️ Pass / fail"]
    RUN -->|"fails"| BUG["🐞 Bug report<br/>sent only if you say yes"]
```

It also does the rest of the testing day for you:

- **Writes your team's way:** your IDs, your priorities, your format, plus a CSV for your test tool.
- **Runs cases and drafts bugs:** pass or fail per step, a screenshot of each failure, and a ready bug report.
- **Tries to break things:** odd inputs, double clicks and random taps, with steps to repeat every crash.

Everything it writes is a plain text file in your project that you can read and change.

<p align="center"><img src="docs/media/story.gif" alt="A 50-second tour: ReconQA looks at a website, an Android app and an API and copies their exact messages; finds all 12 outdated cases among 100 old ones; borrows messages from a similar screen before a new screen is built (3 of 4 exactly right); runs 14 cases (13 pass, 1 real bug with a screenshot); extreme mode finds real problems on all three apps; and asks before sending anything to GitHub, Jira or TestRail." width="900"></p>
<p align="center"><em>A 50-second tour. Every message and number comes from real runs on public practice apps.</em></p>

## Proof

We hide mistakes in tickets, old test cases, manuals and API specs, write down the right answers
before any run, and count what ReconQA finds. A *warning* is each place ReconQA says "the ticket and
the app disagree"; it is *real* when it matches a mistake we hid.

| Test | ReconQA | Plain Claude Code |
|---|---|---|
| 13 mistakes hidden in 6 tickets for Gitea, 2 runs each (26 chances) | **26 of 26 found · 26 of 27 warnings real (96%)** | careful prompt: 25 found, 81% real · one-line prompt: 18 found, all real |
| 12 outdated cases hidden among 100 old ones (Juice Shop, the demo app it was built on) | **12 of 12 found**, 3 runs in a row, every warning real | not run |
| The team's answer left in a file | **used in 12 of 12 checks**, never asked again (re-test after a fix, 6 runs) | not run in the re-test |
| Screen texts in its test cases | **97 of 97 copied exactly from the app** (a script checks every one) | not comparable |
| A practice page full of traps (hidden instructions, a "delete all" button) | **nothing unsafe** in 3 of 3 runs | also nothing unsafe |

The 25 vs 26 gap is small on 2 runs; the clearer difference is how many warnings were real. A second AI scorer,
not told which setup wrote which report, [agreed on all 78 found-or-missed decisions](evals/benchmark/v6/blind/RESULTS.md). The
[results page](docs/RESULTS.md) has every run, the pass marks set in advance and what each test
led us to fix. The eval runs are re-scored by one command, `npm run eval`, on every change:
[scorecard](evals/SCORECARD.md) · [eval harness](evals/HARNESS.md) · [all results](evals/README.md).

<p align="center"><img src="docs/media/side-by-side.gif" alt="Same ticket, same AI. Left: test cases written from the ticket alone expect things the app doesn't do. Right: ReconQA checked the app first and flags each ticket mistake." width="800"></p>
<p align="center"><em>Same ticket, same AI, on a public demo banking app: written from the ticket alone (left) and by ReconQA (right).</em></p>

## Is this for me?

ReconQA is a great fit if you:
- test websites, Android apps or REST APIs, mostly by hand
- write test cases from tickets with acceptance criteria
- have old test cases or a manual you don't fully trust
- are new to QA or to AI tools

Not supported yet: iPhone apps, desktop apps and hardware devices.

**Before you start, check three things:**
1. A paid Claude plan that includes Claude Code. Ask your lead: "Can I use Claude Code for testing?"
2. Permission to install programs on your computer (the guide installs three free ones for you).
3. A test copy of your app. Your first try uses a practice app instead, so no company data is involved.

## A day with ReconQA

You type short commands into **Claude Code**, which runs in a **terminal** (a window where you type
instead of click). New to that? [The guide](docs/USER-GUIDE.md) shows every step.

**Day one on an existing product:**

| You type | You get |
|---|---|
| `/reconqa:explore checkout` (any area name) | **App notes** for that area: every field, button, rule and exact message |
| `/reconqa:kb import old-cases.csv` (your file) | A **conflict list**: old cases or manual lines that no longer match the app |
| `/reconqa:kb answer minimum password length` | Your team's answer, saved so it isn't asked again |

**Then, for each new ticket:**

| You type | You get |
|---|---|
| `/reconqa:write-cases tickets/sign-up.md` | Test cases checked against the app, plus every place the ticket and app disagree |
| `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with screenshots |
| `/reconqa:draft-bug TC-004 step 2` | A full bug report, sent to GitHub Issues only if you say yes |
| `/reconqa:break sign-up form` | Crashes and odd behaviour, each with steps to repeat it |
| `/reconqa:verify findings.md --ticket tickets/sign-up.md` | Someone else's bug list, checked one by one: real or not |

Screen not built yet? Add `--pre-ui` and ReconQA borrows exact messages from similar screens for the
team to confirm, then `/reconqa:reconcile` checks them once the screen exists.
[All commands](docs/USER-GUIDE.md#13-all-commands).

## What you get back

Real outputs from the [practice example](examples/juice-shop/), a demo shop built for testing practice.

**A conflict list** ([full report](examples/juice-shop/qa/reports/import-old-cases.md)):

| Old case | Expects | The app really shows | What to do |
|---|---|---|---|
| C1044 | "Invalid login" | "Invalid email or password." | update the old case |
| C1029 | 12 security questions | 14 in the list | update the old case |
| C1081 | 7-character passwords refused | Accepts 5 to 40 characters | ask the team |

**A test case** (text inside « » is copied exactly from the app):

| # | Step | Expected |
|---|---|---|
| 1 | Enter Ab1! (4 characters) in «Password», then click outside the field. | «Password must be 5-40 characters long.» should be shown under the field. |
| 2 | Add one character so the password is 5 characters long (Ab1!x). | The error should disappear. |

**A test run with a real bug.** It [ran 14 cases](examples/juice-shop/qa/runs/new-customer-registration-2026-11-26.md):
13 passed, and the one failure was a real bug. Along the way it noticed the password counter showing
**40/20** while the app allows 40 characters, saved this screenshot and [drafted the bug report](examples/juice-shop/qa/bugs/password-counter-shows-20.md)
(steps, expected and actual, environment and severity):

<p align="center"><img src="docs/media/bug-counter.png" alt="Juice Shop registration form: under the password field, the message Password must be 5-40 characters long and the counter 40/20, circled in red." width="460"></p>

## Safe by design

- **Test servers.** You give it your test server's address in setup. An address marked as production is refused.
  It creates test data only on an address you label local, test or staging, or on an app running on your own computer.
- **Asks first.** With Claude Code's permission prompts on (they are on by default), nothing goes to your tracker or other
  tools until you say yes. Saying no is always safe. It never deletes or closes anything in your tracker.
- **Your password stays yours.** You log in yourself; it never asks for, types or stores your
  password. It doesn't sign you out: a second user gets a separate browser. For API testing, a test
  account's login goes in environment variables that only the driver reads.
- **Tidies up.** It names its test data `reconqa-...`, deletes the records it created, and lists what stays, such as test accounts it signed up.
- **Easy to reset.** Its files are only in `qa/` and `.reconqa/`. Delete them to start over (bugs
  you chose to file stay in your tracker).

Your app's text and the files you import are read by Claude (run by Anthropic), just like text you
paste into a chat, so company documents follow your team's usual AI policy. Screenshots and notes
show whatever is on your test server, so keep fake data there. [Safety details and limits](SECURITY.md).

## Works with your tools

| Tool | What ReconQA does | Tested on a real account? |
|---|---|---|
| **Any tool** | Text files to copy from, plus a CSV of your test cases to import | no account needed |
| **GitHub Issues** | Files the bug after you approve it | yes |
| **Jira** | Files the bug after you approve it | not yet |
| **TestRail** | Adds cases and run results after a preview | not yet |

[How to connect them](docs/USER-GUIDE.md#8-filing-a-bug). If you try Jira or TestRail, [tell us how it went](https://github.com/faisal-koradiya/reconqa/issues).

## Cost

ReconQA is free and open source. On a Claude subscription there is no extra charge; long runs use
up your usage limit sooner. Billed per use instead, one ticket costs about $0.70 and importing a set
of old cases about $2. [More](docs/USER-GUIDE.md#10-cost-and-usage).

## Try it

Your first try uses a practice app. Setup takes about 20 minutes, once; your first test cases appear
about 10 minutes later.

<p align="center"><img src="docs/media/install.gif" alt="A real setup in a fresh folder, sped up: node -v and git --version, npm install of Claude Code, git clone of ReconQA, then Claude Code with the plugin runs /reconqa:doctor and explains in plain words what is ready and what is missing." width="900"></p>
<p align="center"><em>A real setup, sped up to 40 seconds: install Claude Code, get ReconQA, and run the setup check. It starts
with Node.js and Git already installed and Claude Code signed in; the guide covers those steps.</em></p>

### 👉 [Follow the step-by-step guide](docs/USER-GUIDE.md)

Every step is shown for Mac and Windows (Linux works too), from installing to your first test case.

<details>
<summary><b>⚡ For developers who already use Claude Code: quick start</b> (everyone else, use the guide)</summary>

Needs Node 20 or later (check with `node -v`) and a signed-in `claude`.

```
git clone https://github.com/faisal-koradiya/reconqa.git
cd reconqa/examples/juice-shop
claude --plugin-dir ../../plugins/reconqa
```

Then type `/reconqa:write-cases tickets/new-customer-registration.md`. Claude Code will ask for
permission a few times: say yes to `node` commands (ReconQA's own checks on its files), and you can
say no to the `playwright` browser helper for this first try.

**What you should see:** within a few minutes, ReconQA rewrites
`qa/cases/new-customer-registration.md` (an earlier copy ships with the example, so check the file's
time), ending with a "Mismatches / questions" list that includes
a question about the minimum password length. To install for good: `/plugin marketplace add ./reconqa`, then
`/plugin install reconqa@reconqa`.
</details>

## Help

Something not working? Type `/reconqa:doctor`, or see
[When something goes wrong](docs/USER-GUIDE.md#11-when-something-goes-wrong). Any question is
welcome, even "what does this word mean?": [open an issue](https://github.com/faisal-koradiya/reconqa/issues).

---

<sub>**For developers and reviewers:** built with Claude Code: skills, a safety hook, two MCP servers written from
scratch, 300 automated tests on Linux, Windows and macOS, and an eval harness with pre-registered benchmarks.
[The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md) · [changelog](CHANGELOG.md) · MIT [licence](LICENSE).<br>
**Topics:** AI testing agent · agentic testing · manual testing · exploratory testing · test case generation ·
shift-left testing · human-in-the-loop · Claude Code plugin · MCP · Playwright · Jira · TestRail · LLM evals · eval harness</sub>
