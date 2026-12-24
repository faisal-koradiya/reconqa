# See every command

One small story, from the first setup to the page for your manager. The app is the practice shop that comes with ReconQA: its sign-up page doesn't do everything its ticket says.

**New here?** [Install ReconQA first](USER-GUIDE.md#4-install-step-by-step) (about 20 minutes). Then type the lines below in Claude Code, with your own file names.

Every clip is from a real run. The browser part is sped up (the clip says how much), and waiting time is cut. Some browser parts stop a little early; no results are missing.
The time and cost under each clip are from that run, on a very small app. **Your own app will take longer and cost more:** see [what each command uses](USER-GUIDE.md#what-each-command-uses). On a Claude subscription you don't pay these prices extra: a run uses up part of your limit.

**Jump to:** [setup](#1-setup) · [explore](#2-explore) · [write-cases](#3-write-cases) · [run-cases](#4-run-cases) · [draft-bug](#5-draft-bug) · [test-summary](#6-test-summary) · [break](#7-break) · [missed-bug](#8-missed-bug) · [the other commands](#the-other-commands)

## The main way: from ticket to summary

### 1. setup

**Type in Claude Code:** `/reconqa:setup`

**When:** once per project. It asks one question at a time, shows you the settings, and saves them after your yes.

<img src="media/commands/setup.gif" width="720" alt="The setup talk: ReconQA asks what you test, whether a login is needed, which browser tool to use and where tickets live. The person answers in a few words, and ReconQA writes the settings.">

[Clearer video](media/commands/setup.mp4) · $1.23 for the whole talk; the clip leaves out some questions

### 2. explore

**Type in Claude Code:** `/reconqa:explore the whole shop`

**When:** you want ReconQA to know a part of your app before the first ticket. This step is optional: `write-cases` looks at the app by itself.

<img src="media/commands/explore.gif" width="720" alt="A browser in which ReconQA fills in the sign-up form in different ways, then the notes it wrote: fields, limits, exact messages, and things that look wrong.">

[Clearer video](media/commands/explore.mp4) · 1.5 minutes, $0.40

### 3. write-cases

**Type in Claude Code:** `/reconqa:write-cases tickets/sign-up.md`

**When:** you get a ticket. It tries every point of the ticket in the app, then writes test cases and a page of questions you can send to your team.

<img src="media/commands/write-cases.gif" width="720" alt="A browser in which ReconQA tries each point of the sign-up ticket, then the page with five questions for the team: for each, what the ticket says, what the app shows, and a screenshot.">

[Clearer video](media/commands/write-cases.mp4) · 3.4 minutes, $0.86

### 4. run-cases

**Type in Claude Code:** `/reconqa:run-cases qa/cases/sign-up.md`

**When:** the app has a new version, or you want to know what works today.

<img src="media/commands/run-cases.gif" width="720" alt="A browser in which ReconQA does the steps of the test cases, then the run report with passed and failed cases and what the app showed.">

[Clearer video](media/commands/run-cases.mp4) · 2 minutes, $0.58

### 5. draft-bug

**Type in Claude Code:** `/reconqa:draft-bug the first mismatch in qa/cases/sign-up.md`

**When:** something failed and a developer needs a good report. First it does the steps again, to check that the bug still happens. Nothing is sent to your tracker without your yes.

<img src="media/commands/draft-bug.gif" width="720" alt="A browser in which ReconQA signs up with a password that is too short, then the bug report with steps, expected, actual and evidence.">

[Clearer video](media/commands/draft-bug.mp4) · half a minute, $0.21

### 6. test-summary

**Type in Claude Code:** `/reconqa:test-summary`

**When:** somebody asks "how is testing going?". It counts from your files and gives no verdict: the release decision stays with your team.

<img src="media/commands/test-summary.gif" width="720" alt="The web page for a manager: a small table with the numbers, what to look at first, results by ticket, bug reports, break tests, and everything else that was found, grouped by importance.">

[Clearer video](media/commands/test-summary.mp4) · 17 seconds, $0.05

This one covers a small made-up release: two tickets, two break tests, a checked bug list and a bug that reached users, all from real runs on our practice apps. The top of the page:

<img src="media/commands/manager-page.png" width="640" alt="Test summary for Release 2.0: 24 of 24 test cases run, 10 passed, 12 failed, 2 blocked; one bug reached users; 17 problems from break tests, 2 of them critical. Below, what to look at first, starting with the bug that reached users and the critical ones.">

## Two more for looking deeper

### 7. break

**Type in Claude Code:** `/reconqa:break sign-up form`

**When:** a form or screen is important and you want to know what odd, long and wrong values do to it. Only for test systems.

<img src="media/commands/break.gif" width="720" alt="A browser in which ReconQA puts very long and odd values into the sign-up form, one of which runs out of its box, then the report with seven findings and everything that held up well.">

[Clearer video](media/commands/break.mp4) · 2.7 minutes, $0.70 · [The same on a real open-source app](media/break/)

### 8. missed-bug

**Type in Claude Code:** `/reconqa:missed-bug tickets/bug-101.md`

**When:** a customer found a bug before you did. It checks whether the bug is still there, finds out why testing missed it, and writes the test case that would have caught it.

<img src="media/commands/missed-bug.gif" width="720" alt="A browser in which ReconQA signs up twice with the same email address, then the report: what went wrong, what testing had, why it was missed and what changes.">

[Clearer video](media/commands/missed-bug.mp4) · 1 minute, $0.50

## The other commands

These mostly answer in words, so one picture is enough.

### doctor

**Type in Claude Code:** `/reconqa:doctor`

Checks that everything is ready, and tells you how to fix what isn't.

<img src="media/hands-on/doctor.png" width="640" alt="Answer of the doctor command: ReconQA is ready, no failures, one warning and how to remove it">

### onboard

**Type in Claude Code:** `/reconqa:onboard`

Brings in what your team already has: old test cases, past bugs, decisions. It shows what ReconQA knows and the best next step.

<img src="media/commands/onboard.png" width="640" alt="ReconQA knows 1 of 5 things about this product, a list of what is missing and what each would give you, and the first question">

### kb answer

**Type in Claude Code:** `/reconqa:kb answer`

Saves what your team decided, so the same question isn't asked again. `kb` means knowledge base: ReconQA's notes about your product. The other `kb` commands are in the [full list](USER-GUIDE.md#13-all-commands).

<img src="media/hands-on/answer.png" width="640" alt="A table with three decisions of the product owner, where each comes from, and which test cases are affected">

### verify

**Type in Claude Code:** `/reconqa:verify findings.md --ticket tickets/sign-up.md`

Somebody gave you a list of suspected bugs? It tries each one and says which are real.

<img src="media/commands/verify.png" width="640" alt="Four suspected problems checked in the app: two confirmed, one is not a difference, one could not be reproduced">

### reconcile

**Type in Claude Code:** `/reconqa:reconcile qa/cases/sign-up.md`

You wrote test cases from the design, before the page was built. This checks that the button names and messages in your cases match the real page. It changes nothing until you say yes.

<img src="media/commands/reconcile.png" width="640" alt="A preview: nine texts match the screen, one differs, with a question for the team, and nothing is changed before the yes">

### connect

**Type in Claude Code:** `/reconqa:connect zephyr`

Your team uses another tool, such as Zephyr or Bugzilla. This helps you link ReconQA to that tool. First it asks whether your company allows it.

<img src="media/commands/connect.png" width="640" alt="The first answer for Zephyr: the maker has its own connector, and the first question is whether your company allows it">

### login and upload

No picture here, because both need an account of your own:

- `/reconqa:login` opens Chrome so that you log in yourself with a test account. ReconQA keeps the session, never the password. [How it works](USER-GUIDE.md#62-save-a-login-only-if-your-app-needs-one)
- `/reconqa:upload` shows you a preview, then adds cases or run results to TestRail after your yes. [How it works](USER-GUIDE.md#test-cases-into-testrail)

---

**Next:** [install ReconQA](USER-GUIDE.md#4-install-step-by-step) or [follow the hands-on tour](HANDS-ON.md). The clips are built by [`make.mjs`](media/commands/make.mjs) from the recorded runs.
