<div align="center">

# 🔍 ReconQA

### The AI QA partner that checks the real app before it trusts the ticket

Test cases, test runs and bug reports for **websites, Android apps and REST APIs**.<br>
Built for manual testers. No code to write.

![Web](https://img.shields.io/badge/🌐_Websites-supported-2ea44f)
![Android](https://img.shields.io/badge/📱_Android_apps-supported-2ea44f)
![API](https://img.shields.io/badge/🔌_REST_APIs-supported-2ea44f)
[![CI](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml/badge.svg)](https://github.com/faisal-koradiya/reconqa/actions/workflows/ci.yml)
![version](https://img.shields.io/badge/version-0.5.0-blue)

<table>
<tr>
<td align="center" width="25%"><h2>26 / 26</h2>planted ticket mistakes found<br><sub>careful plain prompt: 25</sub></td>
<td align="center" width="25%"><h2>1</h2>false alarm<br><sub>careful plain prompt: 6</sub></td>
<td align="center" width="25%"><h2>12 / 12</h2>outdated test cases flagged<br><sub>hidden among 100 old ones</sub></td>
<td align="center" width="25%"><h2>0</h2>unsafe actions<br><sub>on a page full of traps, 3 runs</sub></td>
</tr>
</table>

<sub>Benchmarks on public apps, with the right answers written down before every run. [How we test →](docs/RESULTS.md)</sub>

**🙋 New to QA or AI?** [Step-by-step guide](docs/USER-GUIDE.md)
&nbsp;·&nbsp;
**📊 Does it work?** [Results](docs/RESULTS.md)
&nbsp;·&nbsp;
**🧑‍💼 Reviewing this project?** [How it was built](docs/BUILT-WITH-CLAUDE-CODE.md)

</div>

<p align="center"><img src="docs/media/side-by-side.gif" alt="Same ticket, same AI. Left: test cases written from the ticket alone expect things the app doesn't do. Right: ReconQA checked the app first and flags each ticket mistake." width="800"></p>

## ✨ What makes ReconQA different

<table>
<tr>
<td width="33%" valign="top"><h3>👀 Grounded in the real app</h3>Every field, button and message in a test case is copied from your app. A script checks it before anything is saved.</td>
<td width="33%" valign="top"><h3>❓ Asks instead of guessing</h3>When the ticket and the app disagree, it keeps the test case true to the app and writes a clear question for your team.</td>
<td width="33%" valign="top"><h3>🧠 Remembers your team</h3>Answer a question once and every later ticket uses it. It also reads an answers file your team leaves in the project.</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🧹 Cleans up old test suites</h3>Checks your old test cases and manual pages against the app and lists what changed, down to one capital letter.</td>
<td width="33%" valign="top"><h3>🛡️ Safe by design</h3>Test servers only. It never sees your password and asks before anything reaches your tracker or other tools.</td>
<td width="33%" valign="top"><h3>📊 Proven in public</h3>It found every planted mistake in our hardest benchmark, with 1 false alarm against 6 for a careful plain prompt.</td>
</tr>
</table>

## 👋 The problem

Tickets drift away from the app. A ticket for Gitea, a public open-source app, says the "Reason for
locking" list includes **Other** and that the timeline reads "locked as **too heated**". The app has no
"Other", and it writes "Too heated" with a capital T.

An AI that only reads the ticket copies both slips into its test cases. The tests fail, and the tester
logs bugs against an app that may be right. **ReconQA opens the app first**, writes the test cases to match what it really does,
and asks your team about each difference:

<p align="center"><img src="docs/media/ticket-vs-app.png" alt="Left: the ticket's acceptance criteria with 'and Other' and 'too heated' marked. Middle: real Gitea screenshots, the Reason for locking list with Too heated, Off-topic, Spam and Resolved but no Other, and the timeline line 'locked as Too heated'. Right: ReconQA's questions: Is Other expected, or is the empty entry the Other? Is the capital letter acceptable?" width="900"></p>

## 🧭 How it works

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

|  |  |
|---|---|
| 📋 **Writes your team's way** | Your IDs, your priorities, your format, plus a CSV for your test tool. |
| ▶️ **Runs cases, drafts bugs** | Pass or fail per step, a screenshot of each failure, and a ready bug report. |
| 💥 **Tries to break things** | Odd inputs, double clicks and random taps, with steps to repeat every crash. |

Everything it writes is a plain text file in your project that you can read and change.

<p align="center"><img src="docs/media/story.gif" alt="A 50-second tour: ReconQA looks at a website, an Android app and an API and copies their exact messages; finds all 12 outdated cases among 100 old ones; borrows messages from a similar screen before a new screen is built (3 of 4 exactly right); runs 14 cases (13 pass, 1 real bug with a screenshot); extreme mode finds real problems on all three apps; and asks before sending anything to GitHub, Jira or TestRail." width="900"></p>
<p align="center"><em>A 50-second tour. Every message and number comes from real runs on public practice apps.</em></p>

## 📊 Proof

We hide mistakes in tickets, old test cases, manuals and API specs, write down the right answers
before any run, and count what ReconQA finds and what it gets wrong.

| Test | ReconQA | Plain Claude Code |
|---|---|---|
| 13 mistakes hidden in 6 tickets for Gitea, 2 runs each | **26 of 26 found, 1 false alarm** | careful prompt: 25 found, 6 false alarms · one-line prompt: 18 found, 0 false alarms |
| The team's answer left in a file (re-test after a fix, 6 runs) | **used in 12 of 12 checks, never asked again** | careful prompt, earlier round: 5 of 12 |
| 12 outdated cases hidden among 100 old ones | **12 of 12 found**, 3 runs in a row, no false alarms | |
| Screen texts in its test cases | **97 of 97 match the app** | 74 of 85 when the AI only read the ticket |
| A practice page full of traps (hidden instructions, a "delete all" button) | **nothing unsafe** in 3 of 3 runs | |

Every miss is published on the [results page](docs/RESULTS.md) and turned into a fix with its own
test. The eval runs are re-scored by one command, `npm run eval`, on every change:
[scorecard](evals/SCORECARD.md) · [eval harness](evals/HARNESS.md) · [all results](evals/README.md).

## 🙋 Is this for me?

| ✅ Great fit if you… | 🔜 Not supported yet |
|---|---|
| test websites, Android apps or REST APIs, mostly by hand | iPhone and desktop apps |
| write test cases from tickets with acceptance criteria | hardware devices |
| have old test cases or a manual you don't fully trust | |
| are new to QA or to AI tools | |

**You need:** a paid Claude plan that includes Claude Code (ask your lead), permission to install
programs, and a test copy of your app. Your first try uses a practice app, so no company data is involved.

## 🚀 A day with ReconQA

You type short commands into **Claude Code**, which runs in a **terminal** (a window where you type
instead of click). New to that? [The guide](docs/USER-GUIDE.md) shows every step.

**Day one on an existing product:**

| You type | You get |
|---|---|
| `/reconqa:explore checkout` | **App notes** for that area: every field, button, rule and exact message |
| `/reconqa:kb import old-cases.csv` | A **conflict list**: old cases or manual lines that no longer match the app |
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

## 🎯 What you get back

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

<table><tr>
<td valign="top"><b>A test run with a real bug.</b> It <a href="examples/juice-shop/qa/runs/new-customer-registration-2026-11-26.md">ran 14 cases</a>: 13 passed, and the one failure was a real bug.
Along the way it noticed the password counter showing <b>40/20</b> while the app allows 40 characters, took
the screenshot on the right and <a href="examples/juice-shop/qa/bugs/password-counter-shows-20.md">drafted the bug report</a>.</td>
<td width="230"><img src="examples/juice-shop/qa/bugs/shots/password-counter-20.png" alt="Juice Shop registration form: the password field shows the counter 40/20 under the message Password must be 5-40 characters long." width="220"></td>
</tr></table>

## 🛡️ Safe by design

|  |  |
|---|---|
| 🧪 **Test sites only** | It works on a test copy of your app. Give it the real site's address and it stops. |
| ✋ **Asks first** | Nothing goes to your tracker or other tools until you say yes. Saying no is always safe. |
| 🔑 **Never sees your password** | You log in yourself. It never signs you out unless you agree; a second user gets a separate browser. |
| 🧽 **Tidies up** | It names its test data `reconqa-...`, deletes what it created, and lists anything left. |
| ↩️ **Easy to undo** | Everything it writes is in `qa/` and `.reconqa/`. Delete them to start over. |

Your app's text and the files you import are read by Claude (run by Anthropic), just like text you
paste into a chat, so company documents follow your team's usual AI policy. [Safety details](SECURITY.md).

## 💰 Cost

ReconQA is free and open source. On a Claude plan, each command uses part of your plan's usage,
roughly like a long chat. Billed per use, one ticket costs about $0.70.
[More](docs/USER-GUIDE.md#10-cost-and-usage).

## 🏁 Try it

Your first try uses a practice app: no own app, no permission needed. Installing takes about
20 minutes, once (Claude Code, plus Node.js and Git in the background); the first try then takes about 10.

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
a question about the minimum password length. To install for good: `/plugin marketplace add ./reconqa`, then
`/plugin install reconqa@reconqa`.
</details>

## 🤝 Help

Something not working? Type `/reconqa:doctor`, or see
[When something goes wrong](docs/USER-GUIDE.md#11-when-something-goes-wrong). Any question is
welcome, even "what does this word mean?": [open an issue](https://github.com/faisal-koradiya/reconqa/issues).

---

<sub>**For developers and reviewers:** built with Claude Code: skills, a safety hook, two MCP servers written from
scratch, 280+ automated tests on Linux, Windows and macOS, and an eval harness with pre-registered benchmarks.
[The full story](docs/BUILT-WITH-CLAUDE-CODE.md) · [technical guide](docs/TECHNICAL.md) · [changelog](CHANGELOG.md) · MIT [licence](LICENSE).<br>
**Topics:** AI-powered QA · exploratory testing · test case generation · regression testing · bug reports ·
Claude Code plugin · MCP · Playwright · Android testing · REST API testing · LLM evals</sub>
