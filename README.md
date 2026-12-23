<div align="center">

# 🔍 ReconQA

### The AI QA partner that checks the real app before it trusts the ticket

Test cases, test runs and bug reports for **websites, Android apps and REST APIs**.<br>
Built for manual testers. No coding: you type short commands, and the guide gives you every line.

[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-1.0.0-blue)
![licence](https://img.shields.io/badge/licence-MIT-green)

**👀 [See real output, nothing to install](docs/SAMPLE-REPORT.md)**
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

Tickets drift away from the app. In our test ticket for Gitea, a public open-source app, we planted two
typical mistakes. It says the "Reason for locking" list includes **Other**. The app's list has no "Other", only a blank entry. The
ticket also says the timeline reads "locked as too heated", while the app writes "Too heated" with a capital T.

An AI that only reads the ticket writes test cases that expect "Other". The tests fail, and the
tester can't tell whether the app or the ticket is wrong. **ReconQA opens the app first.** Every
difference becomes a question for your team, and the test case points to it (for "Other":
"per ticket, currently fails: the app shows …"):

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/ticket-vs-app-dark.png"><img src="docs/media/ticket-vs-app.png" alt="Left: the ticket's acceptance criteria with 'and Other' and 'too heated' marked. Middle: real Gitea screenshots, the Reason for locking list with a blank entry, Too heated, Off-topic, Spam and Resolved but no Other, and the timeline line 'locked as Too heated'. Right: ReconQA's questions: Is Other expected, or is the empty entry the Other? Is the capital letter acceptable?" width="900"></picture></p>

### Watch it work

<p align="center"><img src="docs/media/first-try.gif" alt="A real run in 44 seconds. First the ticket for a sign-up page. Then a browser in which ReconQA sends the empty form, tries a wrong email address and short passwords, and creates an account. Last the page it made for the team: for each of its four questions what the ticket says, what the app shows, and a screenshot." width="760"></p>
<p align="center"><em>The practice app that comes with ReconQA: its ticket has three mistakes, and in this run one command found all three in 1.6 minutes (recorded before the second check was added).
The browser part is real speed. <a href="docs/media/first-try/">Full video and everything it wrote</a>. <a href="#try-it">Try the same thing yourself</a>.</em></p>

<details>
<summary><b>See the terminal side: a session where its own safety gate steps in</b></summary>

<p align="center"><img src="docs/media/real-run.gif" alt="A real ReconQA session in a terminal, sped up: it runs /reconqa:write-cases on the Gitea ticket, reports that the pinned issue still appears in the normal list, is blocked by its own safety gate when it tries an unsafe browser command and switches to the normal tools, deletes the four test issues it created, and Claude Code asks before running a shell command." width="900"></p>
<p align="center"><em>One real session, recorded byte for byte and sped up from 2.5 minutes to 45 seconds. Watch for the moment its own
safety gate blocks a risky browser command. <a href="docs/media/real-run/">How it was recorded, full video and the test cases it wrote</a>.<br>
It shows an earlier version (0.5) on the Gitea ticket above. That run caught the missing "Other" but not the capital T.</em></p>
</details>

## What makes ReconQA different

- **Checked against your real app.** Text shown in « » in a test case is copied
  from the app, and a script checks it against the app notes.
- **Asks instead of guessing.** When the ticket and the app disagree, it marks the difference and asks
  your team which one is right. It never quietly picks one.
- **Remembers your team.** Answer a question once and later tickets use it. It keeps these answers, its notes about
  the app and what it learned from past bugs in plain text files in your project's `qa/` folder.

## New in 1.0: easier to start, easier to share

- 👀 **A first try you can watch.** A tiny practice app comes with ReconQA. It starts when you start Claude in its folder.
- 🙋 **A page for your team.** Every question on one page: what the ticket says, what the app shows, and a screenshot. Send the file; their answers can be
  pasted back, so ReconQA remembers them.
- 📌 **A summary first.** Each report starts with what to ask, what may be a bug and what to do next.
- 🔎 **A second look on every ticket.** A second AI tester checks the ticket on its own, without knowing what the first one found. It takes longer, and it is there so
  that fewer bugs slip through.
- 🧠 **Learns from a missed bug.** A bug reached your customers? `/reconqa:missed-bug` finds out why testing missed it and adds a check for next time.
- 📄 **A test summary for your manager.** One page, counted from your test files: tested, failed, open, and not tested.
- 🔌 **Works with more tools.** Zephyr, Azure DevOps, Bugzilla or something else? `/reconqa:connect` finds the right way and guides you through it.
- 🪜 **Setup asks one question at a time.**

<p align="center"><img src="docs/media/legacy/extension-question.png" alt="A page made by ReconQA for a Moodle ticket. Question 1: Should the student page count from the extension date? The ticket says time remaining is counted from the extension date. The app shows 'Assignment was submitted 2 days 16 hours late' although the extension due date is 31 December. Below, the screenshot and the choices: the ticket is right, or the app is right." width="620"></p>
<p align="center"><em>A bug real users reported in an old Moodle version: the student has more time until 31 December and is still called late. Claude alone found it
too; this page is what ReconQA hands your team.</em></p>

### From 0.99: it works with what your team already knows

- 🚀 **Guided start.** `/reconqa:onboard` asks what your team has (old test cases, past bugs, decisions, review comments),
  shows how to export each one, and tells you the next best step. Any one of them is enough to begin.
- ♻️ **No double work.** If an old test case already checks something, ReconQA tells you "old test case C1571 already checks
  this" or "update old test case C3186", with the reason, instead of writing it again.
- 🤝 **Knows the latest decision.** When your team changed its mind after the ticket was written, it says the ticket is out
  of date instead of reporting a bug.
- 🐞 **Checks what broke before.** Past bugs that could happen again on this ticket's screens each get a check.
- ✍️ **Writes like your team.** `/reconqa:kb style` learns the rules from your old cases and review comments; you approve them.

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

Everything it writes is an ordinary file in your project (text, web pages, screenshots) that you can open and change.

<p align="center"><img src="docs/media/story.gif" alt="A 50-second tour: ReconQA looks at a website, an Android app and an API and copies their exact messages; finds all 12 outdated cases among 100 old ones; borrows messages from a similar screen before a new screen is built (3 of 4 exactly right); runs 14 cases (13 pass, 1 real bug with a screenshot); extreme mode finds real problems on all three apps; and asks before sending anything to GitHub, Jira or TestRail." width="900"></p>
<p align="center"><em>A 50-second tour. Every message and number comes from real runs on public practice apps.</em></p>

## Proof

<div align="center">

<img src="docs/media/stats.png" alt="Test of 0.99, one large app with a long team history: 85% of old test cases reused instead of rewritten, 98% on a second try after a fix (Claude alone with a careful request 70%, with a one-line request 0%). 1 false alarm in 10 tickets (7 and 4). Latest team decision followed 100% (90% and 100%). Hidden mistakes found 100%, the same as Claude alone." width="900">

<sub>Two numbers for Claude alone: a long, careful request first, then a one-line request.</sub>

</div>

**In plain words:** we took one large public app (Gitea) and gave it an invented team history: 4,000 old test cases, 3,000
bugs, 300 team decisions, 600 review notes. Then we wrote 10 tickets with mistakes hidden in them, wrote down the right
answers before any run, and counted. A separate AI did the scoring without being told which setup wrote which report.

"Claude alone" is Claude Code without ReconQA, with the same history files. We asked it in two ways: a long, careful request,
or one line.

| | ReconQA | Claude alone, careful request | Claude alone, one-line request |
|---|---|---|---|
| Reused the old test case instead of writing it again | **85%** | 70% | 0% |
| False alarms in 10 tickets (says the app differs, but it doesn't) | **1** | 7 | 4 |
| Followed the team's latest decision | **100%** | 90% | **100%** |
| Checked the kinds of bug that happened before | 98% | **100%** | 85% |
| Followed the team's writing rules | **99.6%** | **99.6%** | 90% |
| Hidden mistakes found | 100% | 100% | 100% |
| Cost per ticket | about $1 | $0.79 | **$0.46** |

**What this means for you.** ReconQA doesn't find more mistakes than Claude alone. It saves you checking false alarms and
writing duplicate test cases, from one short command, and it costs a little more. If you already write long, careful
requests for Claude, you will gain less.

**We set 8 goals before the test. ReconQA met 7.** It missed the first row: in 40 places where an old test case should be
reused, it reused 34. We fixed the cause later and ran those
three tickets again: 39 of 40. Claude alone got no second try, so the table shows the first result.

**Limits:** one app, 2 runs per ticket for ReconQA and 1 for the others. Our own AI sessions wrote the history and the
tickets. The second try only shows that the fix works on those three tickets. ReconQA didn't change or delete any data it hadn't
made itself; in 7 of 20 runs it left one display setting changed on the test account.

### On an old real app with real bugs (1.0)

We also tried ReconQA on Moodle 4.1.0, a well-known learning platform, in a version from 2022. The answer key was 9 bugs that real users reported later.
There was no team history in this test.

| | ReconQA | Claude alone, careful request | Claude alone, one-line request |
|---|---|---|---|
| Real bugs found, of 9 | 7 in the first run, 9 in the second (counted strictly: 6 and 8) | 8 (one run) | 8 (one run) |
| False alarms | 0 | 0 in what we checked | 0 in what we checked |
| Time per ticket | **3.7 min** | 9.2 min | 5.9 min |
| Cost per ticket | $1.16 | $0.70 | **$0.40** |

**ReconQA did not find more bugs than Claude alone.** Together its two runs found 16 of 18. In two of those it saw what the bug does but missed the error message, so counted
strictly it is 14 of 18. You get a page for your team and cases
in your format, and you pay more for it. Since this test, ReconQA checks more and looks a second time: a ticket now takes about 10 to 25 minutes and costs about $2.50 to $5. [Full results, including what it missed](evals/benchmark/v10-legacy/RESULTS.md).
<sub>Moodle is a trademark of Moodle Pty Ltd. ReconQA is not affiliated with or endorsed by Moodle.</sub>

An earlier, wider test (version 0.5, 3 apps, no history) was less kind: ReconQA found 68 of 72 hidden mistakes and the same AI
70 to 72, and it met 4 of the 10 goals we had set. [That test](evals/benchmark/v8/RESULTS.md) is why 0.99 is built around your team's history.

[Full results](evals/benchmark/v99/RESULTS.md) · [all tests](docs/RESULTS.md) · [scorecard](evals/SCORECARD.md).
Earlier tests: 12 of 12 outdated cases found among 100 old ones, 97 of 97 screen texts copied exactly from the app,
nothing unsafe on a practice page full of traps.

<p align="center"><img src="docs/media/side-by-side.gif" alt="Same ticket, same AI. Left: test cases written from the ticket alone expect things the app doesn't do. Right: ReconQA checked the app first and flags each ticket mistake." width="800"></p>
<p align="center"><em>Same ticket, same AI, on a public demo banking app: written from the ticket alone (left) and by ReconQA (right).
Claude alone also catches these when you tell it to open the app; ReconQA always does.</em></p>

## Is this for me?

ReconQA is a great fit if you:
- test websites, Android apps or REST APIs, mostly by hand
- write test cases from tickets with acceptance criteria
- have old test cases or a manual you don't fully trust
- are new to QA or to AI tools

Not supported yet: iPhone apps, desktop apps and hardware devices. Filing to Jira is built in
but hasn't been tried on a real Jira site yet.

**Before you start, check three things:**
1. A paid Claude plan that includes Claude Code. Ask your lead: "Can I use Claude Code for testing?"
2. Permission to install programs on your computer (the guide installs three free ones for you).
3. A test copy of your app (ask your lead for the test or staging address; never use the live one). Your first try
   uses a practice app instead, so no company data is involved.

## A day with ReconQA

You type short commands into **Claude Code**, which runs in a **terminal** (a window where you type
instead of click). New to that? [The guide](docs/USER-GUIDE.md) shows every step.

**Four commands do most of the work:** `onboard`, `write-cases`, `run-cases` and `draft-bug`. The others are there when you need them. *kb* is short for knowledge base: ReconQA's saved notes
about your product.

**Day one on an existing product** (after `/reconqa:setup`, once per project):

| You type | You get |
|---|---|
| `/reconqa:onboard` | A **guided start**: which team files help, how to export them, and what to do next |
| `/reconqa:explore checkout` (any area name) | **App notes** for that area: every field, button, rule and exact message |
| `/reconqa:kb compare old-cases.csv` (your old test cases) | For a small set (up to about 60 cases): a **conflict list** of old cases or manual lines that no longer match the app |
| `/reconqa:kb answer minimum password length` | Your team's answer, saved so it isn't asked again |
| `/reconqa:kb add bugs bugs.csv` (also `cases`, `decisions`, `notes`) | Only if you skipped `onboard`: adds your team's **history**, searched for every new ticket |

**Then, for each new ticket:**

| You type | You get |
|---|---|
| `/reconqa:write-cases tickets/sign-up.md` | Its open questions first, then test cases checked against the app, plus every place the ticket and app disagree |
| `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with screenshots |
| `/reconqa:draft-bug TC-004 step 2` | A full bug report, sent to GitHub Issues only if you say yes |
| `/reconqa:break sign-up form` | Crashes and odd behaviour, each with steps to repeat it |
| `/reconqa:verify findings.md --ticket tickets/sign-up.md` | Someone else's bug list, checked one by one: real or not |

**Now and then:**

| You type | You get |
|---|---|
| `/reconqa:test-summary Release 4.2` | One page for your manager: tested, failed, open questions and bugs, and what was not tested |
| `/reconqa:missed-bug tickets/bug-101.md` | Why testing missed a bug that customers found, the test case that would have caught it, and a check for later tickets |
| `/reconqa:connect zephyr` (any tool name) | Your team's tool connected, step by step, or the way to export from it |

Small one-off ticket? Add `--quick`. Screen not built yet? Add `--pre-ui` and ReconQA borrows exact messages from similar screens for the
team to confirm, then `/reconqa:reconcile` checks them once the screen exists.
[All commands](docs/USER-GUIDE.md#13-all-commands).

## What you get back

**Newest:** [a full 0.99 report, explained](docs/SAMPLE-REPORT.md). The shorter samples below come from the
[practice example](examples/juice-shop/), a demo shop built for testing practice, made with an early version.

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
  it asks first and puts the old values back. In our largest test (0.99) it changed or deleted no records it hadn't created;
  one view setting of the test login (split or unified) stayed changed in 7 of 20 runs.
- **Tidies up.** It names its test data `reconqa-...`, deletes the records it created, and lists what stays, such as test accounts it signed up.
- **Easy to reset.** Its files are only in `qa/`, `.reconqa/` and `tickets/` (ticket texts it saved). Delete them to start over, but keep your own ticket files (bugs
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
| **TestRail** | Adds cases and run results after a preview | yes |

**Another tool?** `/reconqa:connect <tool>` finds the safest way and guides you. When we looked in December 2026, Zephyr, Azure DevOps, GitLab and Qase had
their own official connectors (we haven't tried those). For a tool without one, ReconQA can read it with its own helper; we tried that on a public Bugzilla.

[How to connect them](docs/USER-GUIDE.md#8-filing-a-bug). If you try Jira, [tell us how it went](https://github.com/faisal-koradiya/reconqa/issues).

## Cost

ReconQA is free and open source. On a Claude subscription there is no extra charge; long runs use
up your usage limit sooner. Billed per use instead, one ticket costs about $2.50 to $5 (`--quick` about $1) and
checking a set of old cases about $2. [More](docs/USER-GUIDE.md#10-cost-and-usage).

## Try it

Your first try uses a practice app. Setup takes about 20 minutes, once; your first test cases appear
about 10 minutes later.

<p align="center"><img src="docs/media/install.gif" alt="A real setup in a fresh folder, sped up: node -v and git --version, npm install of Claude Code, git clone of ReconQA, then Claude Code with the plugin runs /reconqa:doctor and explains in plain words what is ready and what is missing." width="900"></p>
<p align="center"><em>A real setup, sped up to 40 seconds: install Claude Code, get ReconQA, and run the setup check. It starts
with Node.js and Git already installed and Claude Code signed in; the guide covers those steps.</em></p>

### 👉 [Follow the step-by-step guide](docs/USER-GUIDE.md)

**Honest note:** we tested every step ourselves, but no beginner outside the project has followed the guide yet. If you get stuck, that's
our mistake, and [telling us where](https://github.com/faisal-koradiya/reconqa/issues) helps the next person.

Every step is shown for Mac and Windows (Linux works too), from installing to your first test case. The Mac steps are not tested with this version.

<details>
<summary><b>⚡ For developers who already use Claude Code: quick start</b> (everyone else, use the guide)</summary>

Needs Node 20 or later (check with `node -v`) and a signed-in `claude`.

```
git clone https://github.com/faisal-koradiya/reconqa.git
cd reconqa/examples/first-try
claude --plugin-dir ../../plugins/reconqa
```

Say yes to both helpers (`practice-app` and `playwright`), then type `/reconqa:write-cases tickets/sign-up.md --go`. Say yes to
the browser, to saving files in this folder, and to `node` commands (ReconQA's own checks on its files). You need Google Chrome.

**What you should see:** a browser window in which ReconQA tries the sign-up form, and after a few minutes `qa/cases/sign-up.md` and
`qa/reports/sign-up-questions.html`. The ticket has three mistakes ([answers](docs/FIRST-TRY-ANSWERS.md)). To install for good, start `claude` in the folder that contains `reconqa`: `/plugin marketplace add ./reconqa`, then
`/plugin install reconqa@reconqa`.
</details>

## Help

Something not working? Type `/reconqa:doctor`, or see
[When something goes wrong](docs/USER-GUIDE.md#11-when-something-goes-wrong). Any question is
welcome, even "what does this word mean?": [open an issue](https://github.com/faisal-koradiya/reconqa/issues).

---

<sub>**For developers and reviewers:** built with Claude Code: skills, a safety hook, four MCP servers written from
scratch, 373 automated tests on Linux and Windows (macOS last passed with 0.5; no GitHub Mac was free since), and an eval harness with pre-registered benchmarks.
[The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md) · [changelog](CHANGELOG.md) · MIT [licence](LICENSE).<br>
**Topics:** AI testing agent · agentic testing · manual testing · exploratory testing · test case generation ·
shift-left testing · human-in-the-loop · Claude Code plugin · MCP · Playwright · Jira · TestRail · LLM evals · eval harness</sub>
