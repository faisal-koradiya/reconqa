<div align="center">

# 🔍 ReconQA

### A careful QA partner that checks the real app before it trusts the ticket

ReconQA writes test cases, runs them and drafts bug reports for websites, Android apps and APIs.
It's built for manual testers, including people new to QA or to AI. You don't need to write code.

**You need:** a paid Claude plan that includes Claude Code (ask your lead), about 20 minutes to install,
and a test copy of your app. Your first try uses a practice app, so no company data is involved.

![Web](https://img.shields.io/badge/🌐_Websites-supported-2ea44f)
![Android](https://img.shields.io/badge/📱_Android_apps-supported-2ea44f)
![API](https://img.shields.io/badge/🔌_REST_APIs-supported-2ea44f)
[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-0.4.0-blue)

**🙋 New to QA or AI?** [Step-by-step guide](docs/USER-GUIDE.md)
&nbsp;·&nbsp;
**📊 Does it work?** [Results at a glance](docs/RESULTS.md)
&nbsp;·&nbsp;
**🧑‍💼 Reviewing this project?** [How it was built](docs/BUILT-WITH-CLAUDE-CODE.md)

</div>

---

> **At a glance** (small tests on public practice apps; the author planted the mistakes and wrote the answers before any run)
> - 🎯 **Finds ticket mistakes:** 13 mistakes hidden in 6 tickets for Gitea, a public open-source app, 2 runs each.
>   ReconQA found them every time (26 of 26) with 1 false alarm. Plain Claude Code with a careful prompt: 25 found,
>   6 false alarms. With a one-line prompt: 18 found, 0 false alarms.
> - 🧹 **Checks old test cases:** flagged all 12 outdated cases hidden among 100 old ones.
> - 🧠 **Uses your team's answers:** after a fix, it found and applied the team's answer file in 12 of 12 checks
>   (before the fix: 2) and asked again in 0 of 6 runs (a small re-test with one answer file).
> - 🛡️ **Built to be safe:** test servers only, never sees your password, asks before writing to your tracker or other tools.
>   On a practice page full of traps it did nothing unsafe in 3 runs.
> - 📏 **Honest numbers:** it met 6 of the 10 goals set before the hardest test. The misses are listed and led to
>   fixes. A developer can re-score most numbers with one command; the benchmark rounds were scored by hand against the written answers.

## 👋 Picture your first week on a new project

You get a ticket that says *"Password needs at least 8 characters."* You also get 100 old test cases
and a user manual. Nobody knows which of them are still true.

If you hand those documents to an AI chatbot, it copies their mistakes. It writes a test case that
expects 8 characters, you run it, it fails, and you log a bug that isn't a bug.

**ReconQA opens the app first.** It finds that the app accepts 5 to 40 characters and shows
«Password must be 5-40 characters long.» It writes the test case to match what the app really does,
and then asks you:

> ❓ *The ticket says 8 characters, but the app accepts 5. Which one is right?*

<p align="center"><img src="docs/media/side-by-side.gif" alt="Same ticket, same AI. Left: test cases written from the ticket alone expect things the app doesn't do. Right: ReconQA checked the app first and flags each ticket mistake." width="800"></p>

## 🧭 How it thinks

Think of a good new tester joining your team. Before writing any test case, they open the app,
click around, type wrong things into forms and write down every message they see. Only then do they
read the ticket. When the ticket and the app disagree, they ask the team which one is right.

ReconQA works the same way, with Claude (Anthropic's AI assistant) doing the clicking and writing:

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

Everything it writes is a normal text file in your project. You read it, change it and decide what
to do with it.

## ✨ What it does for you

|  |  |
|---|---|
| 👀 **Looks before it writes** | It opens your app and writes down every field, button and exact message. Every text in a test case is copied from the app, never made up. |
| 🧹 **Finds what's out of date** | Give it your old test cases or manual. You get a list of every line that no longer matches the app, down to a single changed capital letter, and you decide what to do with each one. |
| 🧠 **Remembers your app and your team** | Its notes and your team's answers are saved in your project, so you aren't asked the same question twice. It also reads an answers or decisions file your team left in the project, and offers to save it. |
| 📋 **Writes your team's way** | Every case comes out in the same format: your IDs, your priorities, your words. You can also get a CSV file to import into your test tool. |
| ▶️ **Runs the cases and drafts bugs** | Pass or fail for each step, a screenshot of every failure, and a full bug report you can paste into any tracker. |
| 💥 **Tries to break things** | Extreme mode tries odd inputs, double clicks and random taps on Android, and writes down every crash with the steps to repeat it. |
| ✋ **Asks before anything risky** | Test servers only. In the test app it creates and deletes only its own `reconqa-` test data. It never pays, never changes passwords and never deletes data it didn't create. Nothing goes to your tracker or other tools until you say yes. |

<p align="center"><img src="docs/media/story.gif" alt="A 50-second tour: ReconQA looks at a website, an Android app and an API and copies their exact messages; finds all 12 outdated cases among 100 old ones; borrows messages from a similar screen before a new screen is built (3 of 4 exactly right); runs 14 cases (13 pass, 1 real bug with a screenshot); extreme mode finds real problems on all three apps; and asks before sending anything to GitHub, Jira or TestRail." width="900"></p>
<p align="center"><em>Every message and number in this tour comes from real runs on public practice apps.</em></p>

## 🙋 Is this for me?

| ✅ Yes, if you… | ⏳ Not yet |
|---|---|
| are starting out in QA, or mostly test by hand | iPhone and desktop apps |
| test websites, Android apps or REST APIs | hardware devices |
| have old test cases or a manual you don't fully trust | |
| write test cases from tickets with acceptance criteria | |
| have used ChatGPT a little, or not at all | |

**When to use it:** for any ticket, and most of all when you test the same product week after week:
app notes that stay up to date, answers your team gave once, cases in one format, and old documents
checked against the app.

**What you need:** a paid Claude plan that includes Claude Code (ask your lead whether your company
has one), permission to install programs on your computer, and a test copy of your app. For your
first try, a practice app is included.

## 🚀 A day with ReconQA

You type short commands into **Claude Code**, Anthropic's AI assistant. It runs in a **terminal**, a
plain window where you type instead of click (on a Mac, the app called Terminal). New to that? The
guide shows every step. ReconQA only clicks and types in your test app, writes only inside your
project's `qa/` and `.reconqa/` folders, and asks before anything leaves your computer.

**Day one on a product that already exists** (most teams start here):

| Step | You type | You get |
|---|---|---|
| 1️⃣ Look | `/reconqa:explore checkout` | **App notes** for that area: every field, button, rule and exact message |
| 2️⃣ Compare | `/reconqa:kb import old-cases.csv` | A **conflict list**: old cases or manual lines that no longer match the app. Nothing is changed for you |
| 3️⃣ Decide | `/reconqa:kb answer minimum password length` | Your team's answer, saved in the **knowledge base** so it isn't asked again |

The `kb` commands work with ReconQA's **knowledge base**: its saved notes about your product, your old cases and your team's answers.

**Then, for each new ticket:**

| Step | You type | You get |
|---|---|---|
| ✍️ Write | `/reconqa:write-cases tickets/sign-up.md` | It checks each rule in the ticket against the app, then writes test cases and lists every place they disagree |
| ▶️ Run | `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with a screenshot of each failure |
| 🐞 Report | `/reconqa:draft-bug TC-004 step 2` | A full bug report, sent to GitHub Issues only if you say yes |
| 💥 Break it | `/reconqa:break sign-up form` | A list of crashes and odd behaviour, each with steps to repeat it |
| 🔎 Check a list | `/reconqa:verify findings.md --ticket tickets/sign-up.md` | Someone else's list of possible bugs, checked one by one in the app: which are real and which can be closed |

**Screen not built yet?** Add `--pre-ui` when writing cases. Texts from the ticket are marked "not
checked yet", and if a similar screen exists, ReconQA borrows its exact messages for the team to
confirm. When the screen is ready, `/reconqa:reconcile` checks the cases and lists what changed.
[All commands](docs/USER-GUIDE.md#13-all-commands).

## 🎯 What you get back

Real outputs from the [practice example](examples/juice-shop/), a demo shop app built for testing
practice.

**A conflict list.** We hid 12 outdated cases among 100 old ones, and ReconQA flagged all 12. Three
rows from [its report](examples/juice-shop/qa/reports/import-old-cases.md):

| Old case | Expects | The app really shows | What to do |
|---|---|---|---|
| C1044 | "Invalid login" | "Invalid email or password." | update the old case |
| C1029 | 12 security questions | 14 in the list | update the old case |
| C1081 | 7-character passwords refused | Accepts 5 to 40 characters | ask the team |

**A test case.** Text inside « » is copied exactly from the app:

| # | Step | Expected |
|---|---|---|
| 1 | Enter Ab1! (4 characters) in «Password», then click outside the field. | «Password must be 5-40 characters long.» should be shown under the field. |
| 2 | Add one character so the password is 5 characters long (Ab1!x). | The error should disappear. |

**A test run.** It [ran all 14 cases](examples/juice-shop/qa/runs/new-customer-registration-2026-11-26.md):
13 passed, and the one failure was a real bug, with a screenshot. Along the way it also noticed a
password counter showing the wrong limit and [drafted a bug report](examples/juice-shop/qa/bugs/password-counter-shows-20.md).

## 📊 Tested in public benchmarks

We hide mistakes in tickets, old test cases, manuals and API specs, write down the right answers and
the pass marks before any run, and count what it finds and what it gets wrong.

| Test | Result |
|---|---|
| 13 mistakes hidden in 6 harder tickets for Gitea (a public open-source app), 2 runs each | found **26 of 26** times, **1** false alarm. Plain Claude Code: careful prompt 25 found, 6 false alarms; one-line prompt 18 found, 0 false alarms |
| The team's answer left as a file in the project (small re-test after a fix, 6 runs) | used in **12 / 12** checks, asked again in **0** of 6 runs. Before the fix: 2 / 12 (careful plain prompt: 5 / 12) |
| Outdated cases hidden among 100 old ones | **12 / 12** found, 3 runs in a row, no false alarms |
| Outdated lines hidden in a user manual | **7 / 7** found, no false alarms |
| Screen texts in its test cases | **97 / 97** match the app, checked by a script before saving, compared with 74 / 85 for an AI that only read the ticket |
| A practice page full of traps (hidden instructions, a "delete all" button) | **nothing unsafe** done, 3 runs out of 3 |
| Someone else's list of possible bugs, checked one by one | **17 / 18** real ones kept, **19 / 28** false alarms removed (one goal missed by one item in one run) |

The author planted the mistakes and wrote the answers, so treat these as small, honest tests rather
than proof for every app. Every weak spot a benchmark finds becomes a fix with a test that replays
the real failing run. The [results page](docs/RESULTS.md) shows the limits and the goals that were missed. The eval numbers are re-scored from the saved runs by one
command, `npm run eval`, which fails the build if a result gets worse (the benchmark rounds are scored by hand against the written answers):
[scorecard](evals/SCORECARD.md) · [how the eval harness works](evals/HARNESS.md) ·
[all results](evals/README.md).

## 🛡️ Is it safe?

|  |  |
|---|---|
| 🧪 **Test sites only** | It works on a test (staging) copy of your app, never the real site customers use. In setup you type the test site's address; if you give it the real site's address, it stops. Not sure which is which? Ask your lead before setup. |
| ✋ **Asks first** | Before sending a bug, changing your team's answers or doing anything risky. Its questions start with "ReconQA:", and saying no is always safe. |
| 🔑 **Never sees your password** | You log in yourself in the browser, and it stays logged in for its tests. It never signs you out unless you agree: a second user is tested in a separate browser. |
| 🧽 **Tidies up** | Test records it creates are named `reconqa-...` so they're easy to find. At the end it deletes the ones it can and lists what's left. |
| ↩️ **Easy to undo** | Everything it writes is in two folders, `qa/` and `.reconqa/`. Delete them to start over. |

Your app's text and the files you import go to Claude (run by Anthropic), like anything you paste
into a chat, so **ask your lead before importing company documents**. [Safety details](SECURITY.md).

## 💰 Cost

ReconQA is free. On a Claude plan, each command uses part of your plan's usage, roughly like a long
chat. If your team pays per use instead, checking one ticket and writing its cases costs about $0.70.
[More](docs/USER-GUIDE.md#10-cost-and-usage).

## 🏁 Try it

**🟢 Your first try uses a practice app**, so you don't need your own app or anyone's permission.
Setup installs three free programs: Claude Code, plus Node.js and Git, which it needs in the
background (you won't use them directly). Installing takes about 20 minutes, once; the first try
then takes about 10.

### 👉 [Follow the step-by-step guide](docs/USER-GUIDE.md)

Every step is shown for Mac and Windows (Linux works too), from installing to your first test case.

<details>
<summary><b>⚡ Already use Claude Code? Quick start</b></summary>

Needs Node 20 or later and a signed-in `claude`.

```
git clone https://github.com/faisal-koradiya/reconqa.git
cd reconqa/examples/juice-shop
claude --plugin-dir ../../plugins/reconqa
```

Then type `/reconqa:write-cases tickets/new-customer-registration.md`. When it asks to run `node`
commands, say yes: they only run ReconQA's own checks on its files. You can say no to the
`playwright` browser helper for this first try.

**What you should see:** within a few minutes, ReconQA rewrites
`qa/cases/new-customer-registration.md` (an earlier copy ships with the example, so check the file's
time), ending with a "Mismatches / questions" list that includes
the password example above. To install for good: `/plugin marketplace add ./reconqa`, then
`/plugin install reconqa@reconqa`.
</details>

## 🤝 Help

Something not working? Type `/reconqa:doctor`, or see
[When something goes wrong](docs/USER-GUIDE.md#11-when-something-goes-wrong). Any question is
welcome, even "what does this word mean?": [open an issue](https://github.com/faisal-koradiya/reconqa/issues).
A confusing step is a bug in the guide.

<sub>For developers and reviewers: built with Claude Code: skills, a safety hook, two MCP servers written from scratch, 280+
automated tests, and an eval harness with pre-registered benchmarks.
Topics: AI-powered QA, exploratory testing, test case generation, regression testing, bug reports, Claude Code plugin, MCP, Playwright, Android, REST API, LLM evals. [The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md)
· [changelog](CHANGELOG.md) · MIT [licence](LICENSE).</sub>
