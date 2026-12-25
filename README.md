<div align="center">

# 🔍 ReconQA

### The AI QA partner that checks the real app before it trusts the ticket

Test cases, test runs and bug reports for **websites, Android apps and REST APIs**.<br>
Built for manual testers. It works inside [Claude Code](https://claude.com/claude-code), Anthropic's AI tool (paid Claude plan needed). No coding: you type short commands there, and the guide gives you every line.

<sub>In our tests on two real apps it found the same known bugs as Claude without ReconQA, and more other problems. On a large app with 4,000 old test cases, it reused 85% of the matching ones instead of rewriting them (version 0.99). [Results](#proof-real-apps-real-bugs)</sub>

[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-1.0.1-blue)
![licence](https://img.shields.io/badge/licence-MIT-green)

**👀 [See real output](docs/SAMPLE-REPORT.md)**
&nbsp;·&nbsp;
**🚀 [Start here: install (20 min)](docs/USER-GUIDE.md#4-install-step-by-step)**
&nbsp;·&nbsp;
**🎬 [See every command (short clips)](docs/COMMANDS.md)**
&nbsp;·&nbsp;
**🙋 [Then: hands-on tour with pictures](docs/HANDS-ON.md)**
&nbsp;·&nbsp;
**📊 [Results](docs/RESULTS.md)**
&nbsp;·&nbsp;
**🧑‍💼 [How it was built](docs/BUILT-WITH-CLAUDE-CODE.md)**

</div>

## The problem

Tickets drift away from the app. The ticket says the password needs 8 characters, but the app accepts 6. Is that a bug, or is the ticket old?

**ReconQA always opens the app first,** tries every point of the ticket, remembers what your team decided, and turns each difference into a question for your team. It never quietly picks a side.

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/ticket-vs-app-dark.png"><img src="docs/media/ticket-vs-app.png" alt="Left: the ticket's acceptance criteria with 'and Other' and 'too heated' marked. Middle: real Gitea screenshots, the Reason for locking list with a blank entry, Too heated, Off-topic, Spam and Resolved but no Other, and the timeline line 'locked as Too heated'. Right: ReconQA's questions: Is Other expected, or is the empty entry the Other? Is the capital letter acceptable?" width="900"></picture></p>

### Watch it work

<p align="center"><img src="docs/media/first-try.gif" alt="A real run in 44 seconds. First the ticket for a sign-up page. Then a browser in which ReconQA sends the empty form, tries a wrong email address and short passwords, and creates an account. Last the page it made for the team: for each of its four questions what the ticket says, what the app shows, and a screenshot." width="760"></p>
<p align="center"><em>The practice app that comes with ReconQA: its ticket has three mistakes, and in this run one command found all three in 1.6 minutes (recorded before the second check was added).
The browser part is real speed. <a href="docs/media/first-try/">Full video and everything it wrote</a>. <a href="#try-it">Try the same thing yourself</a>.</em></p>

## When it helps, and when plain Claude is enough

| Your situation | Use |
|---|---|
| You test the same product week after week, and tickets touch things your team already decided or tested | **ReconQA.** It remembers decisions, reuses old test cases and checks what broke before |
| Several testers should work the same way, also those new to AI | **ReconQA.** One short command, the same steps and the same format for everybody |
| You want to look further than the obvious bugs, and can pay more for it | **ReconQA.** Every ticket gets a second check. It found the same known bugs as Claude alone, and more other problems on two of three apps |
| You need finished work: test cases for your tool, a page of questions, bug reports, a summary | **ReconQA** |
| One small ticket, no follow-up, and you want a quick answer | **Plain Claude:** ask it in one sentence. That finds the obvious bugs for well under a dollar |
| You already write long, careful requests and like to do it yourself | **Plain Claude** may be all you need |

## Proof: real apps, real bugs

We took old versions of well-known open-source apps with bugs that **real users reported**. Tickets, answer key and goals were written down before the first run. A separate AI compared the
reports with the key, without knowing who wrote which one. "Claude alone" is the same AI without ReconQA.

**In short:** all three found the same known bugs. ReconQA found more of the *other* problems. Cost and time are in the table.

These two apps were new to ReconQA, and we didn't change it during a test. The runs used versions from shortly before 1.0; rules added since then have not been tested on a new app yet.

| | ReconQA | Claude alone, long careful request | Claude alone, one line |
|---|---|---|---|
| **Grafana**: known bugs found, of 4 | **4** | **4** | **4** |
| **Grafana**: other real problems found | **14** | 9 | 4 |
| **Kanboard**: known bugs found, of 4 | 3 | 3 | 3 |
| **Kanboard**: other real problems found | **10** | 9 | 3 |
| False alarms | 0 | 0 | 0 |
| Cost per ticket | $3.62 | $0.88 | **$0.46** |
| Time per ticket | 12.5 min | 9.1 min | **4.8 min** |

**What the extra problems look like.** Many are small, some are not. In Kanboard, only ReconQA noticed that you can pick "Tess" and the text mentions "@sam", so the wrong person is called. It also missed things
that the careful request found: two in Grafana, one of them serious, and four in Kanboard. On Kanboard the lead was only 10 against 9, and on one of the two tickets the careful request found more.

These are 4 tickets with one run each: a first sign, not a promise. The known bugs were compared by an AI that didn't know which report came from whom. The other problems we repeated in the app ourselves, and we
did know. Goals written down before the runs: 5 of 5 met on Grafana, 3 of 5 on Kanboard. [Grafana results](evals/benchmark/v12-grafana/RESULTS.md) · [Kanboard results](evals/benchmark/v13-kanboard/RESULTS.md)

**On Nextcloud, ReconQA was not better at first.** We used that test to improve it. [What happened and what we changed](evals/benchmark/v11-nextcloud/RESULTS.md)

<details>
<summary><b>More tests: Nextcloud, a large app with 4,000 old test cases, Moodle, and an early test that went less well</b></summary>

<div align="center">
<img src="docs/media/stats.png" alt="Test of 0.99, one large app with a long team history: 85% of old test cases reused instead of rewritten, 98% on a second try after a fix (Claude alone with a careful request 70%, with a one-line request 0%). 1 false alarm in 10 tickets (7 and 4). Latest team decision followed 100% (90% and 100%). Hidden mistakes found 100%, the same as Claude alone." width="900">

<sub>Two numbers for Claude alone: a long, careful request first, then a one-line request.</sub>

</div>

- **Nextcloud 25** (we changed ReconQA between the runs, so it proves less): in the first round, ReconQA and the careful request each found 7 of 8 known bugs; ReconQA found 11 other problems, the careful
  request 13. We turned the misses into general rules. The last runs found all 8 known bugs and 15 other problems, but not six that some earlier run had found. [Results](evals/benchmark/v11-nextcloud/RESULTS.md)
- **With a long team history** (version 0.99, 10 tickets on Gitea, invented history): ReconQA reused 85% of the old test cases that fit (careful request 70%, one line 0%) and raised 1 false alarm
  (7 and 4). All found every hidden mistake. ReconQA met 7 of its 8 goals. [Results](evals/benchmark/v99/RESULTS.md)
- **Moodle 4.1.0** (before ReconQA got its second check): 16 of 18 known bugs in two runs, counted strictly 14; Claude alone found 8 of 9 in one run. So ReconQA did not find more there.
  [Results](evals/benchmark/v10-legacy/RESULTS.md)
- **An early test of 0.5** met only 4 of its 10 goals. It is why ReconQA works the way it does today. [Results](evals/benchmark/v8/RESULTS.md)
</details>

**Before 1.0.1 we tested ReconQA itself with five exercises.** In one, we hid 8 bugs in a small practice app, and ReconQA found all 8. In another, it judged all 9 reports of a messy bug list
correctly. We also found weak spots and fixed them. We planted most of these bugs and scored the results ourselves, so this proves less than the tests above.
[What we ran and what went wrong](evals/release-checks/1.0.1.md)

[All tests and what they don't show](docs/RESULTS.md) · <sub>Grafana, Moodle, Nextcloud and Kanboard belong to their owners. ReconQA is not affiliated with or endorsed by them.</sub>

## What you get

<p align="center"><img src="docs/media/legacy/extension-question.png" alt="A page made by ReconQA for a Moodle ticket. Question 1: Should the student page count from the extension date? The ticket says time remaining is counted from the extension date. The app shows 'Assignment was submitted 2 days 16 hours late' although the extension due date is 31 December. Below, the screenshot and the choices: the ticket is right, or the app is right." width="620"></p>
<p align="center"><em>A bug real users reported in an old Moodle version: the student has more time until 31 December and is still called late. Claude alone found it
too; this page is what ReconQA hands your team.</em></p>

**From one ticket:** test cases (text and CSV), a page of questions for your team, pass or fail with screenshots, bug reports, and one page for your manager. All of it are ordinary files in your
project that you can open and change. [See a full example](docs/SAMPLE-REPORT.md).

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


## The commands

| You type | You get |
|---|---|
| `/reconqa:setup`, then `/reconqa:onboard` | Set up once. Then a guided start: which of your team's files help, and how to get them |
| `/reconqa:explore checkout` | Notes about an area: fields, buttons, rules, exact messages |
| **`/reconqa:write-cases tickets/sign-up.md`** | **Test cases checked in the app, and every place where ticket and app disagree** |
| `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with screenshots |
| `/reconqa:draft-bug TC-004 step 2` | A bug report. It is sent only if you say yes |
| `/reconqa:kb answer …` | Your team's decision, saved, so nobody has to ask again |
| `/reconqa:break sign-up form` | "Monkey testing" with a plan: odd inputs, double clicks, reloads while saving. Steps to repeat every problem, and a list of what was tried |
| `/reconqa:missed-bug tickets/bug-101.md` | Why testing missed a customer's bug, and a check for next time |
| `/reconqa:test-summary Release 4.2` | One page for your manager, counted from your files |
| `/reconqa:connect zephyr` | Your team's tool connected, step by step |

<details>
<summary><b>Watch <code>/reconqa:break</code> on a real form (51 seconds)</b></summary>

<p align="center"><img src="docs/media/break-kanboard.gif" alt="A real run on Kanboard's new task form. A title of only spaces is accepted and makes a card without a name. Script code is shown as plain text. The estimate 1e309 is saved as INF hours, and that task can't be saved again. A very long word makes the page too wide. At the end ReconQA deletes its own test tasks." width="800"></p>

This run with 1.0.0 found 5 problems in 3 minutes ($0.96), and all 5 were real. It missed two others. So 1.0.1 must list every value it did not try. A test version of it found 6 problems, with the two
missed ones among them, but needed 19 minutes and $3.51. [Both reports and what they missed](docs/media/break/)

</details>

<details>
<summary><b>See the page <code>/reconqa:test-summary</code> makes for your manager</b></summary>

<p align="center"><img src="docs/media/commands/manager-page.png" alt="Test summary for Release 2.0: a small table with the numbers (24 of 24 test cases run, 10 passed, 12 failed, 2 blocked), then what to look at first, starting with a bug that reached users and the critical problems." width="700"></p>

Two tickets and two break tests on our practice apps. A script counts the numbers, so the AI can't make them up, and it never says "ready to release": that is your team's decision. [Watch it as a clip](docs/COMMANDS.md#6-test-summary)

</details>

**New in 1.0.1:** it is harder for a problem to get lost between a check and its report. ([How to update](docs/USER-GUIDE.md#45-update-to-a-new-version))
- Every difference gets its own test case, and a run carries on after a failed step where it can. So one bug is less likely to hide the next.
- If a known bug suddenly passes, ReconQA tests it again with the data that showed the bug.
- The page for your manager also has the problems from `/reconqa:break` and `/reconqa:verify`, with the most serious first.

[All 16 commands](docs/USER-GUIDE.md#13-all-commands) · [changelog](CHANGELOG.md)

## Is this for me?

Yes, if you test websites, Android apps or REST APIs, mostly by hand, and write test cases from tickets. You don't need to code, and you can be new to AI tools. Not supported: iPhone apps, desktop apps
and hardware.

**Before you start, check three things:**
1. A paid Claude plan that includes Claude Code. Ask your lead: "Can I use Claude Code for testing?"
2. Permission to install programs on your computer (the guide installs three free ones for you).
3. A test copy of your app (ask your lead for the test or staging address; never use the live one). Your first try
   uses a practice app instead, so no company data is involved.

## Safe by design

- **Test servers.** You give it your test server's address in setup. An address marked as production is refused.
  It creates test data only on an address you label local, test or staging, or on an app running on your own computer.
- **Asks first.** With Claude Code's permission prompts on (they are on by default), nothing goes to your tracker or other
  tools until you say yes. Keep them on. Saying no is always safe. It never deletes or closes anything in your tracker.
- **Your password stays yours.** You log in yourself; it never asks for, types or stores your
  password. It doesn't sign you out: a second user gets a separate browser. For API testing, a test account's login
  is kept in settings on your computer (environment variables), not in the chat and not in ReconQA's files.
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
up your usage limit sooner. Billed per use instead, one ticket costs about $2.50 to $5 (less with `--quick`, which skips the second check; not measured for 1.0) and
checking a set of old cases about $2. [More](docs/USER-GUIDE.md#10-cost-and-usage).

## Try it

Your first try uses a practice app. Setup takes about 20 minutes, once; your first test cases appear
about 10 minutes later.

<p align="center"><img src="docs/media/install.gif" alt="A real setup in a fresh folder, sped up: node -v and git --version, npm install of Claude Code, git clone of ReconQA, then Claude Code with the plugin runs /reconqa:doctor and explains in plain words what is ready and what is missing." width="900"></p>
<p align="center"><em>A real setup, sped up to 40 seconds: install Claude Code, get ReconQA, and run the setup check. It starts
with Node.js and Git already installed and Claude Code signed in. You don't have these yet? That's fine: the guide installs them with you, step by step.</em></p>

### 👉 [Install it step by step](docs/USER-GUIDE.md#4-install-step-by-step), then [do the hands-on tour](docs/HANDS-ON.md)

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

Trust the folder (press the down arrow to "Yes"), say yes to both helpers (`practice-app` and `playwright`), then type `/reconqa:write-cases tickets/sign-up.md --go`. Say yes to
the browser, to saving files in this folder, and to `node` commands (ReconQA's own checks on its files). You need Google Chrome.

**What you should see:** a browser window in which ReconQA tries the sign-up form, and after a few minutes `qa/cases/sign-up.md` and
`qa/reports/sign-up-questions.html`. The ticket has three mistakes ([answers](docs/FIRST-TRY-ANSWERS.md)).

**To install it for your own projects** you don't need the folder. In Claude Code, one line at a time, then restart it:

```
/plugin marketplace add faisal-koradiya/reconqa
/plugin install reconqa@reconqa
```
</details>

## Help

Something not working? Type `/reconqa:doctor`, or see
[When something goes wrong](docs/USER-GUIDE.md#11-when-something-goes-wrong). Any question is
welcome, even "what does this word mean?": [open an issue](https://github.com/faisal-koradiya/reconqa/issues). [How to help](CONTRIBUTING.md).

---

<sub>**For developers and reviewers:** built with Claude Code: skills, a safety hook, four MCP servers written from
scratch, 427 automated tests on Linux and Windows (macOS last passed with 0.5; no GitHub Mac was free since), and an eval harness with pre-registered benchmarks.
[The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md) · [changelog](CHANGELOG.md) · MIT [licence](LICENSE).<br>
**Topics:** AI testing agent · agentic testing · manual testing · exploratory testing · test case generation ·
shift-left testing · human-in-the-loop · Claude Code plugin · MCP · Playwright · Jira · TestRail · LLM evals · eval harness</sub>
