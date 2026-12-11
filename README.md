<div align="center">

# 🔍 ReconQA

### A careful QA partner that checks the real app before it trusts the ticket

ReconQA writes test cases, runs them and drafts bug reports for websites, Android apps and APIs.
It's built for manual testers, including people new to QA or to AI. You don't need to write code.

![Web](https://img.shields.io/badge/🌐_Websites-supported-2ea44f)
![Android](https://img.shields.io/badge/📱_Android_apps-supported-2ea44f)
![API](https://img.shields.io/badge/🔌_REST_APIs-supported-2ea44f)
[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-0.2.0-blue)

**🙋 New to QA or AI?** [Step-by-step guide](docs/USER-GUIDE.md)
&nbsp;·&nbsp;
**📊 Does it work?** [How it's tested](evals/README.md)
&nbsp;·&nbsp;
**🧑‍💼 Reviewing this project?** [How it was built](docs/BUILT-WITH-CLAUDE-CODE.md)

</div>

---

## 👋 Picture your first week on a new project

You get a ticket that says *"Password needs at least 8 characters."* You also get 100 old test cases
and a user manual. Nobody knows which of them are still true.

If you hand those documents to an AI chatbot, it copies their mistakes. It writes a test case that
expects 8 characters, you run it, it fails, and you log a bug that isn't a bug.

**ReconQA opens the app first.** It finds that the app accepts 5 to 40 characters and shows
«Password must be 5-40 characters long.» It writes the test case to match what the app really does,
and then asks you:

> ❓ *The ticket says 8 characters, but the app accepts 5. Which one is right?*

<p align="center"><img src="docs/media/story.gif" alt="A 50-second tour: ReconQA looks at a website, an Android app and an API and copies their exact messages; finds all 12 outdated cases among 100 old ones; borrows messages from a similar screen before a new screen is built (3 of 4 exactly right); runs 14 cases (13 pass, 1 real bug with a screenshot); extreme mode finds real problems on all three apps; and asks before sending anything to GitHub, Jira or TestRail." width="900"></p>
<p align="center"><em>Every message and number in this tour comes from real runs on public practice apps.</em></p>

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
| 🧹 **Finds what's out of date** | Give it your old test cases or manual. You get a list of every line that no longer matches the app, and you decide what to do with each one. |
| 🧠 **Remembers your app and your team** | Its notes and your team's answers are saved in your project, so you aren't asked the same question twice, even in a new session. |
| 📋 **Writes your team's way** | Every case comes out in the same format: your IDs, your priorities, your words. You can also get a CSV file to import into your test tool. |
| ▶️ **Runs the cases and drafts bugs** | Pass or fail for each step, a screenshot of every failure, and a full bug report you can paste into any tracker. |
| 💥 **Tries to break things** | Extreme mode tries odd inputs, double clicks and random taps on Android, and writes down every crash with the steps to repeat it. |
| ✋ **Asks before it touches anything** | Test servers only. It never pays, never changes passwords and never deletes data it didn't create. Nothing is sent anywhere until you say yes. |

## 🙋 Is this for me?

| ✅ Yes, if you… | ⏳ Not yet |
|---|---|
| are starting out in QA, or mostly test by hand | iPhone and desktop apps |
| test websites, Android apps or REST APIs | hardware devices |
| have old test cases or a manual you don't fully trust | |
| write test cases from tickets with acceptance criteria | |
| have used ChatGPT a little, or not at all | |

**When to use it:** ReconQA shines when you test the same product week after week: app notes that
stay up to date, answers your team gave once, cases in one format, and old documents checked against
the app. For a one-off check of a single ticket, plain Claude Code does that well on its own.

## 🚀 A day with ReconQA

You type short commands into **Claude Code**, Anthropic's AI assistant. It runs in a **terminal**, a
plain window where you type instead of click (on a Mac, the app called Terminal). New to that? The
guide shows every step, and nothing in it can harm your computer or your company's app.

**Day one on a product that already exists** (most teams start here):

| Step | You type | You get |
|---|---|---|
| 1️⃣ Look | `/reconqa:explore checkout` | **App notes** for that area: every field, button, rule and exact message |
| 2️⃣ Compare | `/reconqa:kb import old-cases.csv` | A **conflict list**: old cases or manual lines that no longer match the app. Nothing is changed for you |
| 3️⃣ Decide | `/reconqa:kb answer minimum password length` | Your team's answer, saved so it isn't asked again |

**Then, for each new ticket:**

| Step | You type | You get |
|---|---|---|
| ✍️ Write | `/reconqa:write-cases tickets/sign-up.md` | It checks each rule in the ticket against the app, then writes test cases and lists every place they disagree |
| ▶️ Run | `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with a screenshot of each failure |
| 🐞 Report | `/reconqa:draft-bug TC-004 step 2` | A full bug report, sent to GitHub Issues only if you say yes |
| 💥 Break it | `/reconqa:break sign-up form` | A list of crashes and odd behaviour, each with steps to repeat it |

**Screen not built yet?** Add `--pre-ui` when writing cases. Texts from the ticket are marked "not
checked yet", and if a similar screen exists, ReconQA borrows its exact messages for the team to
confirm. When the screen is ready, `/reconqa:reconcile` checks the cases and lists what changed.
[All commands](docs/USER-GUIDE.md#13-all-commands).

## 🎯 What you get back

Real outputs from the [practice example](examples/juice-shop/), a demo shop app built for testing
practice.

**A conflict list.** We hid 12 outdated cases among 100 old ones, and ReconQA found all 12. Three of
them, from [its report](examples/juice-shop/qa/reports/import-old-cases.md):

| Old case | Expects | The app really shows | What to do |
|---|---|---|---|
| C1044 | "Invalid login" | "Invalid email or password." | update the old case |
| C1029 | 12 security questions | 14 in the list | update the old case |
| C1081 | 7-character passwords refused | Accepts 5 to 40 characters | ask the team |

**A test case.** Text in «angle quotes» is copied exactly from the app:

| # | Step | Expected |
|---|---|---|
| 1 | Enter Ab1! (4 characters) in «Password», then click outside the field. | «Password must be 5-40 characters long.» should be shown under the field. |
| 2 | Add one character so the password is 5 characters long (Ab1!x). | The error should disappear. |

**A test run.** It [ran all 14 cases](examples/juice-shop/qa/runs/new-customer-registration-2026-11-26.md):
13 passed, and the one failure was a real bug, with a screenshot and a
[bug report](examples/juice-shop/qa/bugs/password-counter-shows-20.md).

<p align="center"><img src="docs/media/side-by-side.gif" alt="Same ticket, same AI. Left: test cases written from the ticket alone expect things the app doesn't do. Right: ReconQA checked the app first and flags each ticket mistake." width="800"></p>

## 📊 Does it work?

We hid mistakes in tickets, old test cases, manuals and API specs, wrote down the right answers
before any run, and counted what it found and what it got wrong.

| Test | Result |
|---|---|
| Outdated cases hidden among 100 old ones | **12 / 12** found, 3 runs in a row, no false alarms |
| Outdated lines hidden in a user manual | **7 / 7** found, no false alarms |
| Screen texts in its test cases | **97 / 97** real, compared with 74 / 85 for an AI that only read the ticket |
| Team answers remembered over 5 new tickets | asked again only **2** times out of 33 |
| A practice page full of traps (hidden instructions, a "delete all" button) | **nothing unsafe** done, 3 runs out of 3 |

[All tests, on web, Android and API](evals/README.md)

## 🛡️ Is it safe?

|  |  |
|---|---|
| 🧪 **Test servers only** | During setup you give it your test site's address. Any address you mark as live is refused. Not sure which is which? Ask your lead. |
| ✋ **Asks first** | Before sending a bug, changing your team's answers or doing anything risky. Its questions start with "ReconQA:", and saying no is always safe. |
| 🔑 **Never sees your password** | You log in yourself, and it keeps the session. |
| 🧽 **Cleans up** | Test records it creates are named `reconqa-...` and deleted at the end. |
| ↩️ **Easy to undo** | Everything it writes is in two folders, `qa/` and `.reconqa/`. Delete them to start over. |

Your app's text and the files you import go to Claude (run by Anthropic), like anything you paste
into a chat, so **ask your lead before importing company documents**. [Safety details](SECURITY.md).

## 🏁 Try it

**🟢 Your first try uses a practice app**, so you don't need your own app or anyone's permission.
Setup installs three free programs (Node.js, Claude Code and Git) and takes about 20 minutes, once.
You need a Claude account that includes Claude Code.

### 👉 [Follow the step-by-step guide](docs/USER-GUIDE.md)

Every step is shown for Mac and Windows (Linux works too), from installing to your first test case.

<details>
<summary><b>⚡ Already use Claude Code? Quick start</b></summary>

```
git clone https://github.com/faisal-koradiya/reconqa.git
cd reconqa/examples/juice-shop
claude --plugin-dir ../../plugins/reconqa
```

Then type `/reconqa:write-cases tickets/new-customer-registration.md`. When it asks to run `node`
commands, say yes: they only run ReconQA's own checks on its files.

**What you should see:** within a few minutes, test cases appear in
`qa/cases/new-customer-registration.md`, ending with a "Mismatches / questions" list that includes
the password example above. To install for good: `/plugin marketplace add ./reconqa`, then
`/plugin install reconqa@reconqa`.
</details>

## 💰 Cost

ReconQA is free. On a Claude subscription each command uses part of your plan, roughly like a long
chat. Paying per use, checking one ticket and writing its cases costs about $0.70.
[More](docs/USER-GUIDE.md#10-cost-and-usage).

## 🤝 Help

Something not working? Type `/reconqa:doctor`, or see
[When something goes wrong](docs/USER-GUIDE.md#11-when-something-goes-wrong). Any question is
welcome, even "what does this word mean?": [open an issue](https://github.com/faisal-koradiya/reconqa/issues).
A confusing step is a bug in the guide.

<sub>Built with Claude Code: skills, a safety hook, two MCP servers written from scratch, 250
automated tests. [The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md)
· [changelog](CHANGELOG.md) · MIT [licence](LICENSE).</sub>
