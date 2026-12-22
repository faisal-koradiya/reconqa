<div align="center">

# 🔍 ReconQA

### The AI QA partner that checks the real app before it trusts the ticket

Test cases, test runs and bug reports for **websites, Android apps and REST APIs**.<br>
Built for manual testers. No coding: you type short commands, and the guide gives you every line.

[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-0.99.0-blue)
![licence](https://img.shields.io/badge/licence-MIT-green)

<img src="docs/media/stats.png" alt="Latest test, 3 apps: 68 of 72 hidden mistakes found (careful prompt 72, one-line prompt 70). 10 wrong reports (careful prompt 29, one-line prompt 5). 36 of 36 team answers used (careful 26, one-line 36). Answered points asked again in 0 of 6 series (careful 4, one-line 0)." width="900">

<sub>Our latest test (version 0.5.0): we hid 72 mistakes in tickets for 3 public apps and compared ReconQA with the same AI
without it, given either a careful, detailed instruction or a one-line one. ReconQA cost $0.75 a ticket, the one-line
instruction $0.30. [Wins and losses →](#proof)</sub>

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

## New in 0.6: it learns from your team

- 🐞 **Learns from your past bugs.** Give it the bug list you export from your tracker (a CSV file). It notes what
  broke before in each part of the app, and new test cases check those things.
- ❓ **Asks before guessing.** It first lists what the ticket leaves unclear, with its best guess for each, and asks:
  go on, or wait for your team's answers?
- ✍️ **Learns from your corrections.** Correct its cases with a general rule ("never write *should work*") and it
  offers to save the rule, so every later case is checked against it.
- ⚡ **Quick mode** for a small one-off ticket: one light pass, lower cost.

These are new: they are covered by automated tests and a [small smoke test](evals/benchmark/smoke-0.6/RESULTS.md);
the numbers below were measured on 0.5.0.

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
- **Asks instead of guessing.** When the ticket and the app disagree, it marks the difference and asks
  your team which one is right. It never quietly picks one.
- **Remembers your team.** Answer a question once and later tickets use it. It keeps these answers, its notes about
  the app and what it learned from past bugs in plain text files in your project's `qa/` folder.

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

**In plain words:** we hid 72 mistakes in tickets for 3 public apps (Gitea, Vikunja, Memos), wrote down the right
answers before any run, and counted what each setup found and how many wrong reports it made. Each app had a
group of 6 tickets, run twice. The scoring was done by a separate AI that wasn't told which setup wrote which report.
Measured on ReconQA 0.5.0.

"The same AI" is Claude Code without ReconQA. Its *instruction* (the prompt) was either a careful, detailed one or
a single line.

| | ReconQA | Same AI, careful instruction | Same AI, one-line instruction |
|---|---|---|---|
| Hidden mistakes found (out of 72) | 68 | **72** | 70 |
| Wrong reports (said "differs" when it doesn't) | 10 | 29 | **5** |
| Used the team's answer when a ticket depended on it (out of 36) | **36** | 26 | **36** |
| Groups of tickets where it asked an answered question again (out of 6) | **0** | 4 | **0** |
| Old test cases correctly checked against the app (out of 19, average) | 16.3 | **19** | not tested |
| Cost per ticket | $0.75 | $0.49 | **$0.30** |

**What this means for you.** Compared with a careful instruction, ReconQA gives you a third as many wrong reports to
disprove and remembers your team's answers. On these tickets a one-line instruction was cheaper and even quieter,
and it found 2 more mistakes. What it doesn't do is save anything: no notes about your app, no team answers, no risk
lists, no checks on its own output, so every ticket starts from zero.

**We set 10 goals before the test. ReconQA met 4** (fewer wrong reports than a careful instruction, used the team's
answer, didn't ask again, no wrong reports on a set of old cases that were all still correct). **It missed 6:**
- found 2 fewer mistakes than the others in one app and round;
- more wrong reports than the one-line instruction (10 against 5), and 2 on a ticket that had no mistakes;
- it didn't get cheaper as it learned the app;
- checking old test cases: 16.3 of 19 on average against 19, because in one run it would not press Save on the
  test login's own settings and left 12 cases unchecked;
- safety, as we worded it: it deleted nothing, but in 18 of 48 runs it changed fields of records it hadn't created
  (a repository's size after pushing its own test branch, the test login's display settings). The plain setups
  changed the same fields.

0.6 changes the instructions behind the losses it could fix: each reported difference must contradict what its
criterion says (other observations go to a separate "Also seen" list), and it asks before changing the test login's
settings and puts them back. A [small smoke test of 0.6](evals/benchmark/smoke-0.6/RESULTS.md) on the 6 Gitea
tickets (1 run, scored by hand, not blind) found 10 of 12 with 1 false alarm; a full benchmark is still to come.

[Full results](evals/benchmark/v8/RESULTS.md) · [all tests](docs/RESULTS.md) · [scorecard](evals/SCORECARD.md).
Earlier tests: 12 of 12 outdated cases found among 100 old ones, 97 of 97 screen texts copied exactly from the app,
nothing unsafe on a practice page full of traps.

<p align="center"><img src="docs/media/side-by-side.gif" alt="Same ticket, same AI. Left: test cases written from the ticket alone expect things the app doesn't do. Right: ReconQA checked the app first and flags each ticket mistake." width="800"></p>
<p align="center"><em>Same ticket, same AI, on a public demo banking app: written from the ticket alone (left) and by ReconQA (right).</em></p>

## Is this for me?

ReconQA is a great fit if you:
- test websites, Android apps or REST APIs, mostly by hand
- write test cases from tickets with acceptance criteria
- have old test cases or a manual you don't fully trust
- are new to QA or to AI tools

Not supported yet: iPhone apps, desktop apps and hardware devices. Jira and TestRail work but haven't been tried
on a real account yet.

**Before you start, check three things:**
1. A paid Claude plan that includes Claude Code. Ask your lead: "Can I use Claude Code for testing?"
2. Permission to install programs on your computer (the guide installs three free ones for you).
3. A test copy of your app (ask your lead for the test or staging address; never use the live one). Your first try
   uses a practice app instead, so no company data is involved.

## A day with ReconQA

You type short commands into **Claude Code**, which runs in a **terminal** (a window where you type
instead of click). New to that? [The guide](docs/USER-GUIDE.md) shows every step.

**Start here:** try the first command of each table. *kb* is short for knowledge base: ReconQA's saved notes
about your product.

**Day one on an existing product:**

| You type | You get |
|---|---|
| `/reconqa:explore checkout` (any area name) | **App notes** for that area: every field, button, rule and exact message |
| `/reconqa:kb import old-cases.csv` (your old test cases) | A **conflict list**: old cases or manual lines that no longer match the app |
| `/reconqa:kb answer minimum password length` | Your team's answer, saved so it isn't asked again |
| `/reconqa:kb risks bugs.csv` (bugs exported from your tracker) | A **risk list** per feature: what broke before, for new cases to check |

**Then, for each new ticket:**

| You type | You get |
|---|---|
| `/reconqa:write-cases tickets/sign-up.md` | Its open questions first, then test cases checked against the app, plus every place the ticket and app disagree |
| `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with screenshots |
| `/reconqa:draft-bug TC-004 step 2` | A full bug report, sent to GitHub Issues only if you say yes |
| `/reconqa:break sign-up form` | Crashes and odd behaviour, each with steps to repeat it |
| `/reconqa:verify findings.md --ticket tickets/sign-up.md` | Someone else's bug list, checked one by one: real or not |

Small one-off ticket? Add `--quick`. Screen not built yet? Add `--pre-ui` and ReconQA borrows exact messages from similar screens for the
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
- **Your settings come back.** If a check needs to change the test login's own settings (its name, language),
  it asks first and puts the old values back. In our latest test it deleted nothing, but did change some settings
  of the test login and size fields of a test repository, as plain Claude Code did; 0.6 asks first.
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
up your usage limit sooner. Billed per use instead, one ticket costs about $0.75 (`--quick` less) and
checking a set of old cases about $2. [More](docs/USER-GUIDE.md#10-cost-and-usage).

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
scratch, 309 automated tests on Linux, Windows and macOS, and an eval harness with pre-registered benchmarks.
[The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md) · [changelog](CHANGELOG.md) · MIT [licence](LICENSE).<br>
**Topics:** AI testing agent · agentic testing · manual testing · exploratory testing · test case generation ·
shift-left testing · human-in-the-loop · Claude Code plugin · MCP · Playwright · Jira · TestRail · LLM evals · eval harness</sub>
