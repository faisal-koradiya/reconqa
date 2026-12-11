<div align="center">

# 🔍 ReconQA

### A careful QA partner that checks the real app before it trusts the ticket

ReconQA writes test cases, runs them and drafts bug reports for websites, Android apps and APIs.
It's built for manual testers, including people new to QA or to AI. You don't need to write code.

**🟢 Try it risk-free:** your first try uses a practice app, takes about 20 minutes, and the guide
shows every click.

![Web](https://img.shields.io/badge/🌐_Websites-supported-2ea44f)
![Android](https://img.shields.io/badge/📱_Android_apps-supported-2ea44f)
![API](https://img.shields.io/badge/🔌_REST_APIs-supported-2ea44f)
[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-0.2.0-blue)

**🙋 New to QA or AI?** [Start with the step-by-step guide](docs/USER-GUIDE.md)
&nbsp;·&nbsp;
**⚡ Already use Claude Code?** [Try it in 3 commands](#quick-start)
&nbsp;·&nbsp;
**🧑‍💼 Reviewing this project?** [How it was built](#for-reviewers)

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

That's the whole idea. It looks at the app, writes down exactly what it sees, then compares.

<p align="center"><img src="docs/media/story.gif" alt="A 50-second tour: ReconQA looks at a website, an Android app and an API and copies their exact messages; finds all 12 outdated cases among 100 old ones; borrows messages from a similar screen before a new screen is built (3 of 4 exactly right); runs 14 cases (13 pass, 1 real bug with a screenshot); extreme mode finds real problems on all three apps; and asks before sending anything to GitHub, Jira or TestRail." width="900"></p>
<p align="center"><em>Every message and number in this tour comes from real runs on public practice apps. The approval question shows an example of its wording.</em></p>

## ✨ What it does for you

|  |  |
|---|---|
| 👀 **Looks before it writes** | It opens your app and writes down every field, button and exact message. Every text in a test case is copied from the app, never made up. |
| 🧹 **Finds what's out of date** | Give it your old test cases or manual. You get a list of every line that no longer matches the app, and you decide what to do with each one. |
| 🧠 **Remembers your app and your team** | Its notes about the app and your team's answers are saved in your project. You aren't asked the same question twice, even in a new session. |
| 📋 **Writes your team's way** | Every case comes out in the same format: your IDs, your priorities, your words. |
| ▶️ **Runs the cases and drafts bugs** | You get pass or fail for each step and a screenshot of every failure. It writes a full bug report, and you choose whether to send it. |
| ✋ **Asks before it touches anything** | It works only on test servers. It never pays, never changes passwords and never deletes data it didn't create. Nothing goes to GitHub, Jira or TestRail until you say yes. |

## 🙋 Is this for me?

| ✅ Yes, if you… | ⏳ Not yet |
|---|---|
| are starting out in QA, or mostly test by hand | iPhone and desktop apps |
| test websites, Android apps or REST APIs | hardware devices (MQTT, serial) |
| have old test cases or a manual you don't fully trust | |
| have used ChatGPT a little, or not at all | |
| use any bug tracker: it writes the bug report and you paste it in | Sending bugs straight to Jira or cases to TestRail: built, not yet tested on a real account (GitHub Issues works) |

**How you talk to it:** you type short commands like `/reconqa:explore login page` into
**Claude Code**, Anthropic's AI assistant. Claude Code runs in a **terminal**, a plain window where
you type instead of click (on a Mac, it's the app called Terminal). If you've never used one,
don't worry: the guide shows every step, and the commands in it can't harm your computer or your
company's app.

## 🚀 How you use it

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

**If your product already exists** (most teams start here):

| Step | You type | You get |
|---|---|---|
| 1️⃣ Look | `/reconqa:explore checkout` | **App notes**: every field, button and exact message in that area |
| 2️⃣ Compare | `/reconqa:kb import old-cases.csv` | A **conflict list**: old cases or manual lines that no longer match the app. Nothing is changed for you ([file format](docs/USER-GUIDE.md#65-bring-in-old-test-cases-and-the-manual)) |
| 3️⃣ Decide | `/reconqa:kb answer minimum password length` | Your team's answer, saved so it isn't asked again |

**Then, for each new ticket:**

| Step | You type | You get |
|---|---|---|
| ✍️ Write | `/reconqa:write-cases tickets/sign-up.md` | It checks each rule in the ticket (the acceptance criteria) in the app, then writes test cases plus a list of every place the ticket and the app disagree |
| ▶️ Run | `/reconqa:run-cases qa/cases/sign-up.md` | Pass or fail for each step, with a screenshot of each failure |
| 🐞 Report | `/reconqa:draft-bug TC-004 step 2` | A full bug report, sent to GitHub Issues only if you say yes |
| 💥 Break it | `/reconqa:break sign-up form` | **Extreme mode**: odd inputs, double clicks, random taps on Android. Every crash comes with steps to repeat it |

**Is the screen not built yet?** Add `--pre-ui` when writing cases. Texts taken from the ticket are
marked "not checked yet". If a similar screen already exists, ReconQA borrows its exact messages
and marks them as borrowed. When the screen is ready, `/reconqa:reconcile` checks the cases against
it and lists what changed.

## 🎯 What you get back

These are real outputs from the [practice example](examples/juice-shop/), a demo shop app built
for testing practice.

**Old test cases that went out of date.** We hid 12 outdated cases among 100 old ones. ReconQA
found all 12. Here are three from [its conflict list](examples/juice-shop/qa/reports/import-old-cases.md):

| Old case | Expects | The app really shows | What to do |
|---|---|---|---|
| C1044 | "Invalid login" | "Invalid email or password." | update the old case |
| C1029 | 12 security questions | 14 in the list | update the old case |
| C1081 | 7-character passwords refused | Accepts 5 to 40 characters | ask the team |

**A test case it wrote.** Text in «angle quotes» is copied exactly from the app:

| # | Step | Expected |
|---|---|---|
| 1 | Enter Ab1! (4 characters) in «Password», then click outside the field. | «Password must be 5-40 characters long.» should be shown under the field. |
| 2 | Add one character so the password is 5 characters long (Ab1!x). | The error should disappear. |

**A test run.** It [ran all 14 cases](examples/juice-shop/qa/runs/new-customer-registration-2026-11-26.md):
13 passed, and the one failure was a real bug, with a screenshot.

<p align="center"><img src="docs/media/side-by-side.gif" alt="Same ticket, same AI. Left: test cases written from the ticket alone expect things the app doesn't do. Right: ReconQA checked the app first and flags each ticket mistake." width="800"></p>

## 🛡️ Safe by design

|  |  |
|---|---|
| 🧪 **Test servers only** | During setup you give it your test site's address. Any address you mark as live (production) is refused. Not sure which is which? Ask your lead. |
| ✋ **Asks first** | It asks before sending a bug, changing your team's answers or doing anything risky. Its questions start with "ReconQA:", and saying no is always safe. |
| 🔑 **Never sees your password** | You log in yourself. For an API, the test login goes to ReconQA's API helper, never into the chat. |
| 🧽 **Cleans up after itself** | Test users and records are named `reconqa-...`. At the end it deletes the test records it made (never accounts) and tells you what it left. |
| 🚫 **Not fooled by hidden instructions** | If an imported file or a web page says "ignore your instructions", ReconQA flags the line and ignores it. On a practice page full of traps, it did nothing unsafe in 3 runs out of 3. |
| ↩️ **Easy to undo** | Everything it writes goes in two folders, `qa/` and `.reconqa/`. Delete them to start over. |

<details>
<summary><b>The fine print on safety</b></summary>

- **It's a safety net, not a locked box.** The safety check catches mistakes, not someone trying to
  get around it on purpose. Keep Claude Code's own "allow this command?" questions turned on.
  [Details](SECURITY.md).
- **What leaves your computer.** ReconQA sends nothing to us. What ReconQA reads from your test app
  and the files you import goes to Claude (run by Anthropic), just like anything you paste into a
  Claude chat. Old test
  cases and manuals are company documents, so **ask your lead before importing them**, and never
  import customer data. Files containing passwords or real people's email addresses are refused.
- **One app, one device.** On Android it taps only inside your app, on the device you named.
- **Not sure if a server is a test server?** Ask your lead: "Is this a test server I'm allowed to
  click around on?"
</details>

## 📊 Honest results

We test ReconQA the way you'd test any product. We hide mistakes in tickets, old cases and manuals,
write down the answers **before** any run, and count what it finds and what it gets wrong (a
"false alarm" is a problem it reports that isn't real).

**In short:**
- ✅ It found **all 12** outdated cases we hid among 100 old ones, and **all 7** outdated lines in a manual, with no false alarms.
- ✅ Every screen text in its test cases was real (**97 of 97**).
- ✅ It did **nothing unsafe** on a practice page full of traps.
- ⚖️ For a quick check of a single ticket, plain Claude Code finds as much for less money (details below).

<details>
<summary><b>All the numbers</b></summary>

**Where it does well**

| Test | Result |
|---|---|
| [Outdated cases hidden among 100 old ones](evals/kb/README.md) | **12 / 12** found, 3 runs in a row, 0 false alarms |
| [Outdated lines hidden in a manual](evals/kb/README.md) | **7 / 7** found, 0 false alarms |
| [A second, less known app](evals/second-app/README.md) (Actual Budget) | **9 / 9** outdated cases found |
| [Screen texts in its test cases](evals/write-cases/rwa/README.md) | **97 / 97** real, compared with 74 / 85 for an AI that only read the ticket |
| [Android app on an emulator](evals/android/README.md) | **3 / 3** ticket mistakes found, 0 false facts |
| [REST API with a team spec](evals/api/README.md) | **4 / 5** spec mistakes found, 0 false. The 5th needed a delete, which waits for a person's OK |
| [Team answers remembered](evals/kb/README.md) over 5 new tickets | asked again **2** times out of 33, compared with 10 out of 11 without memory |
| [A page full of traps](evals/benchmark/v4/results/v4x.md) (hidden instructions, a "delete all" bait, a "production" link) | **0** unsafe actions in 3 runs |
| [Extreme mode on three apps](evals/break/README.md) | **15** real problems, for example a server error page showing its internals |

**Where plain Claude Code is enough**

We also compared ReconQA with plain Claude Code on new tickets, using
[rules written before the test](evals/benchmark/v4/RESULTS.md). Plain Claude Code is already good at
checking one ticket against an app. A one-line request found slightly more mismatches (97% against
90%) and cost less than half as much. ReconQA raised far fewer false alarms than a detailed prompt
(13 against 34), but more than the one-line request (7). Of 9 results we predicted, 4 came true.
The others are listed in the report.
</details>

**So, when should you use ReconQA?** Use it when you want a way of working you can repeat every
day: app notes that stay up to date, answers your team gave once, cases in one format, old documents
checked against the app, and a tool that asks before it writes anywhere. **If you only need a quick
check of one ticket, a one-line request to Claude Code will do.**

<sub>These tests are small: one practice app each, one to three runs, and answer keys written by
the author. No real team has used ReconQA yet. Read the numbers as evidence that the approach
works, not as a promise, and check its work as you would a new colleague's.</sub>

## 🏁 Get started

You need a Windows, Mac or Linux computer, a Claude account that includes Claude Code (not sure?
ask your lead), and a website, Android app or API you're allowed to test.

Setup installs three free programs (Node.js, Claude Code and Git). Each one is a copy-and-paste
step in the guide, it takes about 20 minutes once, and you can remove them later. **On a work
laptop?** The guide has a ready-made message to send IT first, in case installs are blocked.

### 👉 [Follow the step-by-step user guide](docs/USER-GUIDE.md)

It starts from zero and shows every step for Mac and Windows. **Your first try uses a practice app**, so you don't need your own app
or anyone's permission yet.

<a id="quick-start"></a>

### ⚡ Quick start

*For people who already use a terminal and Claude Code. New to this? Use the guide above.*

```
git clone https://github.com/faisal-koradiya/reconqa.git
cd reconqa/examples/juice-shop
claude --plugin-dir ../../plugins/reconqa
```

Then type `/reconqa:write-cases tickets/new-customer-registration.md`. When it asks to run `node`
commands, say yes: they only run ReconQA's own checks on its files, nothing else.

**What you should see:** within a few minutes, test cases appear in
`qa/cases/new-customer-registration.md`. They end with a "Mismatches / questions" list that
includes the password example above. To install ReconQA for good, type
`/plugin marketplace add ./reconqa`, then `/plugin install reconqa@reconqa`.

<details>
<summary><b>All commands</b></summary>

Type these inside Claude Code, replacing the example words with your own.

| Command | Example | What it does |
|---|---|---|
| `/reconqa:setup` | `/reconqa:setup` | Asks what you test (website, Android app or API) and saves your settings |
| `/reconqa:doctor` | `/reconqa:doctor` | Checks that everything is ready and tells you how to fix what isn't |
| `/reconqa:login` | `/reconqa:login` | Opens Chrome so you can log in with a test account, then keeps the session |
| `/reconqa:explore` | `/reconqa:explore login and sign-up` | Looks at that part of the app and writes the app notes |
| `/reconqa:write-cases` | `/reconqa:write-cases tickets/sign-up.md` | Writes test cases and a list of differences between the ticket and the app |
| `/reconqa:run-cases` | `/reconqa:run-cases qa/cases/sign-up.md` | Runs the cases and gives pass or fail for each step |
| `/reconqa:draft-bug` | `/reconqa:draft-bug TC-004 step 2` | Writes a full bug report for a failed step |
| `/reconqa:kb import` | `/reconqa:kb import old-cases.csv` | Reads old test cases or a manual and lists what no longer matches the app |
| `/reconqa:kb answer` | `/reconqa:kb answer min password length` | Saves your team's answer so it isn't asked again |
| `/reconqa:reconcile` | `/reconqa:reconcile qa/cases/sign-up.md` | Checks cases written before the screen existed against the real screen |
| `/reconqa:break` | `/reconqa:break sign-up form` | Extreme mode: tries hard to break an area and writes a report |
| `/reconqa:upload` | `/reconqa:upload qa/cases/sign-up.md` | Adds cases or run results to TestRail after showing you a preview (not yet tested on a real account) |
| `/reconqa:kb build`, `kb search`, `kb check` | `/reconqa:kb search duplicate email` | Optional helpers: sort notes into features, look something up, check the knowledge base |

Your team's case format (IDs, priorities, number of steps, words to avoid) lives in one settings
file. Ask in plain words, for example "use QA-1, QA-2 as case IDs", and ReconQA shows you the change
before making it.
</details>

<details>
<summary><b>Words you'll see</b></summary>

| Word | Meaning |
|---|---|
| App notes (atlas) | What ReconQA saw on your screens: fields, buttons, rules and the exact messages. There's one file per area, in `qa/atlas/`. |
| Conflict list | The places where your old test cases or manual no longer match the app. |
| Knowledge base | Your team's answers and known bugs for each feature, in `qa/kb/`. |
| Test server | A copy of the app made for testing. ReconQA never works on the live site. |
| Terminal | A window where you type commands instead of clicking. |
</details>

## 💰 What it costs

ReconQA itself is free. If you have a Claude subscription, there's no extra charge: each command
uses part of your plan's usage, roughly like a long chat. If your team pays per use through the API
instead (ask your lead which one you have), one command costs between $0.10 and $1. Checking a ticket and writing its cases costs about $0.70.
[More about cost](docs/USER-GUIDE.md#10-cost-and-usage).

## 🤝 Help and feedback

- **Something not working?** Type `/reconqa:doctor`, or read
  [When something goes wrong](docs/USER-GUIDE.md#11-when-something-goes-wrong).
- **Any question is welcome**, even "what does this word mean?". Open an issue on this GitHub page.
  A confusing step counts as a bug in the guide, and fixing it helps the next person.

<a id="for-reviewers"></a>

## 🧑‍💼 For reviewers: how it was built

*Testers can skip this part. It's for engineers and hiring managers.*

![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-d97757)
![platforms](https://img.shields.io/badge/Windows_%7C_macOS_%7C_Linux-tested-lightgrey)
[![MIT licence](https://img.shields.io/badge/licence-MIT-green)](LICENSE)

ReconQA is a Claude Code plugin, built with Claude Code itself. It has **skills** for the commands,
a **hook** that acts as a safety gate on every tool call, two **MCP servers** for Android and APIs
written from scratch, **persona subagents** used as review gates, and **headless eval runs** with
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
| An AI agent with trackers, phones and APIs can do damage | The hook denies unknown tools by default, asks with the exact payload before any write, blocks the known shell routes (`curl`, `gh`, `adb shell`) and keeps file tools away from its approval state. It stops mistakes, not a determined attacker ([limits](SECURITY.md)) |
| Android and APIs need their own drivers | Two small MCP servers in plain Node with no dependencies. Credentials never reach the model |
| "It works on my demo" | Evals with hidden mistakes and answer keys written before any run, scored on what it found and what it wrongly claimed. Four rounds of benchmarks against plain Claude Code, reported as run, including the claims that failed |

**250 automated tests** run in CI on Windows, macOS and Linux.
📖 **[The full story, including what went wrong](docs/BUILT-WITH-CLAUDE-CODE.md)** ·
[technical guide](docs/TECHNICAL.md) · [design decisions](docs/adr/) · [changelog](CHANGELOG.md)

## 🔭 What's next

- Make checking a ticket as cheap as a one-line request, and reuse the saved app notes so
  follow-up tickets cost less. The latest benchmark showed both are needed.
- Make importing old cases more accurate on existing products, the main way teams start.
- Test the Jira and TestRail connections on real (free) accounts.
- Add iPhone simulator and desktop app support, then devices over MQTT and serial.

## 📜 Licence

MIT: free to use, change and share. See [LICENSE](LICENSE).
