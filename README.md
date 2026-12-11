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

## ✨ What it does for you

|  |  |
|---|---|
| 👀 **Looks before it writes** | It opens your app and writes down every field, button and exact message. Every text in a test case is copied from the app, never made up. |
| 🧹 **Finds what's out of date** | Give it your old test cases or manual. You get a list of every line that no longer matches the app, and you decide what to do with each one. |
| 🧠 **Remembers your app and your team** | Its notes and your team's answers are saved in your project, so you aren't asked the same question twice. |
| 📋 **Writes your team's way** | Every case comes out in the same format: your IDs, your priorities, your words. |
| ▶️ **Runs the cases and drafts bugs** | Pass or fail for each step, a screenshot of every failure, and a full bug report you can paste into any tracker. |
| ✋ **Asks before it touches anything** | Test servers only. It never pays, never changes passwords and never deletes data it didn't create. Nothing is sent anywhere until you say yes. |

## 🚀 How you use it

You type short commands into **Claude Code**, Anthropic's AI assistant. It runs in a **terminal**, a
plain window where you type instead of click (on a Mac, the app called Terminal). New to that? The
guide shows every step, and nothing in it can harm your computer or your company's app.

| You type | You get |
|---|---|
| `/reconqa:explore checkout` | **App notes**: every field, button and exact message in that area |
| `/reconqa:kb import old-cases.csv` | A list of old cases or manual lines that no longer match the app |
| `/reconqa:write-cases tickets/sign-up.md` | Test cases, plus every place the ticket and the app disagree |
| `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with screenshots |
| `/reconqa:draft-bug TC-004 step 2` | A full bug report, sent to GitHub Issues only if you say yes |

More: extreme mode to try to break a screen, cases for screens not built yet, and
[all commands](docs/USER-GUIDE.md#13-all-commands).

## 📊 Does it work?

- ✅ It found **all 12** outdated cases we hid among 100 old ones, with no false alarms.
- ✅ Every screen text in its test cases was real (**97 of 97**).
- ✅ It did **nothing unsafe** on a practice page full of traps.
- ⚖️ **Honest note:** for a quick check of a single ticket, plain Claude Code finds as much for less
  money. ReconQA is for a way of working you can repeat every day, safely.

Answer keys were written before every run. [All the results, including what failed](evals/README.md).

## 🏁 Try it

**🟢 Your first try uses a practice app.** You don't need your own app or anyone's permission, and it
takes about 20 minutes, once.

### 👉 [Follow the step-by-step guide](docs/USER-GUIDE.md)

It covers Mac and Windows from zero, including a message to send IT if your work laptop blocks
installs.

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

## 🛡️ Is it safe?

It works only on the test servers you list, asks before every write, never sees your password, and
cleans up the test data it made. Everything it writes is in two folders, `qa/` and `.reconqa/`, so
you can delete them to start over. Your app's text and your files go to Claude (run by Anthropic),
like anything you paste into a chat, so **ask your lead before importing company documents**.
[Safety details](SECURITY.md).

## 💰 Cost

ReconQA is free. On a Claude subscription each command uses part of your plan, roughly like a long
chat. Paying per use, checking one ticket costs about $0.70. [More](docs/USER-GUIDE.md#10-cost-and-usage).

## 🤝 Help

Something not working? Type `/reconqa:doctor`. Any question is welcome, even "what does this word
mean?": [open an issue](https://github.com/faisal-koradiya/reconqa/issues). A confusing step is a
bug in the guide.

<sub>Built with Claude Code: skills, a safety hook, two MCP servers written from scratch, 250
automated tests. [The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md)
· [changelog](CHANGELOG.md) · MIT [licence](LICENSE).</sub>
