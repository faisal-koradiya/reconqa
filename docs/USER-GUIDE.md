# ReconQA user guide

For testers who are new to AI tools. You don't need to know how AI works or how to program. If you
can copy a command into a window and press Enter, you can use ReconQA.

The whole setup takes about 20 minutes, and you do it once. Your first try uses a practice app
that comes with ReconQA, so you can't break anything at work while you learn.

## Contents

1. [What ReconQA does](#1-what-reconqa-does)
2. [Words you'll see](#2-words-youll-see)
3. [What you need](#3-what-you-need)
4. [Install, step by step](#4-install-step-by-step)
5. [Your first try (10 minutes, practice app included)](#5-your-first-try-10-minutes-practice-app-included)
6. [Using it on your own app](#6-using-it-on-your-own-app)
7. [Reading what it gives you](#7-reading-what-it-gives-you)
8. [Filing a bug](#8-filing-a-bug)
9. [Permission questions: when to say yes](#9-permission-questions-when-to-say-yes)
10. [Cost and usage](#10-cost-and-usage)
11. [When something goes wrong](#11-when-something-goes-wrong)
12. [Questions people ask](#12-questions-people-ask)
13. [All commands](#13-all-commands)

## 1. What ReconQA does

Think of a new tester joining your team. Before writing any test cases, a good one opens the app,
clicks around, types wrong things into forms and writes down every message the app shows. Only
then do they read the ticket and write cases. When the ticket says one thing and the app does
another, they ask the team which one is right.

ReconQA does the same, using Claude (an AI assistant made by Anthropic) to do the clicking and
writing.

**On a product that already exists** (most teams), the first job is usually the old material: test
cases written over the years and a user manual. ReconQA explores the app, then reads your old cases
and manual and gives you a **conflict list**: every place where they no longer match the app. The
team's answers go into a **knowledge base**, so the same question isn't asked twice. See
[6.5](#65-bring-in-what-your-team-already-knows).

**For each ticket:**

1. **Explore.** It opens your app in a browser, tries the screens you name, and writes down what it
   sees in a notes file called the atlas.
2. **Write cases.** You give it a ticket. It writes test cases using the real text from the atlas,
   in your team's format, and lists every place where the ticket and the app disagree.
3. **Run cases.** It can run those cases in the browser for you and mark each step pass or fail.
4. **Draft bugs.** When a test step fails, it reproduces the problem, takes a screenshot and writes
   a full bug report. It sends the report to your bug tracker only if you say yes.

Everything it writes is a normal text file on your computer. You read it, change it and decide
what to do with it.

**Your team's tools.** After you approve each one, ReconQA can send bug reports to GitHub Issues or
Jira (Jira isn't tried on a real site yet), and test cases and results to TestRail. With any other
tool you get the same things as files, test cases also as a CSV file for import, and copy them in yourself.

## 2. Words you'll see

| Word | What it means |
|---|---|
| Claude | The AI assistant that does the work. |
| Claude Code | A program from Anthropic that lets Claude work with files and tools on your computer. You type to it in a terminal. |
| Terminal | A window where you type commands. On Windows it's called PowerShell or Terminal; on Mac, Terminal. |
| Plugin | An add-on for Claude Code. ReconQA is a plugin. |
| Command | Something you type that starts with `/`, like `/reconqa:explore`. |
| MCP server | A small helper program that gives Claude a new ability, such as using a browser or talking to GitHub. |
| Atlas | ReconQA's app notes: screens, fields, rules and the exact messages it saw. One file per area of the app. |
| Settings file (kit) | ReconQA's settings for your project, in `.reconqa/kit.yml`. You can ask Claude to change it for you in plain words. |
| Mismatch | A place where the ticket and the app disagree. |
| Conflict list | The list of places where your old test cases or manual no longer match the app. |
| Knowledge base | ReconQA's notes per feature (in `qa/kb/`): what the team decided, which bugs are already known, which cases cover what. |
| Decision | An answer from your team to a question ("the minimum stays 5 characters"), kept with who decided and when. |
| Pre-UI cases | Test cases written before the screen exists. Texts taken from the ticket are marked ‹expected: …› until they are checked against the real screen (with `/reconqa:reconcile`). |
| Grounded | A test case is grounded when every exact app text in it was really seen in the app. |
| Gate | ReconQA's safety check. It asks you before anything is sent to your bug tracker, before the knowledge base changes, and before risky browser actions. Its questions start with "ReconQA:". |
| Production | The live site real customers use. ReconQA never works on it. |
| Test or staging server | A copy of the app for testing. This is where ReconQA works. |
| Token | The unit Claude's usage is measured in. More work means more tokens. |

## 3. What you need

- A computer with macOS, Windows or Linux.
- A Claude account that includes Claude Code (the Pro, Max, Team and Enterprise plans do). Not
  sure? Ask your lead: "Do I have a Claude account that includes Claude Code?" 
- **Node.js** version 20 or newer. It's a free program that runs ReconQA's small helper scripts.
- **Google Chrome**, for the browser ReconQA drives (for websites; not needed for an API).
- For an Android app only: Android's `adb` tool (it comes with Android Studio), and an emulator or
  a test phone.
- **Git**, to download ReconQA. (You can also download the ZIP from GitHub instead.)
- For your own app (later, not for the first try): a web app, Android app or API you are allowed to test, on your
  computer, a test server or a staging server. ReconQA refuses to work on the live (production)
  site. Before you use it at work, ask your lead: "Can I run an AI testing helper against our test
  server?"

If your company laptop blocks installing programs, ask IT to install them. A message you can send:

> Hi, I'd like to try ReconQA, a free, open-source test case helper for Claude Code
> (github.com/faisal-koradiya/reconqa). Could you install Node.js (LTS), Google Chrome, Git and
> Claude Code (docs.claude.com/en/docs/claude-code) on my laptop? It runs only against our test
> servers. Thanks!

Then type `claude` in a terminal to sign in (end of section 4.2) and continue at section 4.3.

## 4. Install, step by step

Take your time with this part. You do it only once.

### 4.0 Open a terminal

A terminal is a window where you type commands instead of clicking.

- **Mac:** press Cmd and Space, type `Terminal`, press Enter.
- **Windows:** click Start, type `PowerShell`, press Enter.
- **Linux:** press Ctrl, Alt and T together.

Two things you'll use:

- You type a command and press Enter. Copy commands from this guide exactly. When a guide shows
  words in angle brackets like `<your app address>`, replace the whole thing, brackets included,
  with your own value.
- `cd` means "go into a folder". `cd Documents` goes into your Documents folder. A new terminal
  starts in your home folder.

### 4.1 Install Node.js

1. Go to [nodejs.org](https://nodejs.org) and download the **LTS** version.
2. Run the installer and accept the defaults.
3. Close the terminal, open a new one (so it sees the new program) and type:
   ```
   node --version
   ```
   You should see something like `v22.11.0`. Any number of 20 or higher is fine.

### 4.2 Install Claude Code

These commands come from Anthropic's official page,
[docs.claude.com/en/docs/claude-code](https://docs.claude.com/en/docs/claude-code/overview), where
you can check them. Use the one for your computer:

- **Mac** (Terminal):
  ```
  curl -fsSL https://claude.ai/install.sh | bash
  ```
  This downloads Anthropic's official installer and runs it. That's normal and safe to paste. It
  may ask for your Mac password (typing doesn't show on screen; press Enter after). It prints some
  lines while it works; wait until you get the prompt back.
- **Windows** (PowerShell):
  ```
  irm https://claude.ai/install.ps1 | iex
  ```
  Same as on Mac: Anthropic's official installer, safe to paste.

If typing `claude` afterwards says "command not found" (Mac) or "not recognized" (Windows), close
the terminal and open a new one, then try again. Still the same? Scroll up to what the installer printed: if it
mentions "PATH", do what that message says, then open a new terminal.

If your company blocks these, ask IT to install Claude Code for you.

Then type `claude` in the terminal. The first time, it opens a browser page to sign in with your
Claude account. If it asks whether you trust the folder, the first choice may be "No, exit": press the **down arrow** to
"Yes, I trust this folder", then Enter. After that you'll see a prompt where you can type to Claude. Type `/exit` to leave.

### 4.3 Get ReconQA

If you don't have Git: on a Mac, type `git --version`. If a window offers to install the command line developer tools, click **Install**, wait until
it has finished (it can take several minutes), and go on. On Windows,
download it from [git-scm.com](https://git-scm.com). On Windows, don't skip this: ReconQA's safety check needs it. Then, in a new terminal:

```
cd Documents
git clone https://github.com/faisal-koradiya/reconqa.git
```

This creates a folder `Documents/reconqa` with ReconQA in it. (On Windows, `cd Documents\reconqa`
with a backslash works too.) Each new terminal starts in your home
folder, so later you type `cd Documents` first to get back here. (No Git on your Mac? On the ReconQA GitHub page,
click **Code**, then **Download ZIP**, and unzip it into Documents as a folder called `reconqa`.)

### 4.4 Add ReconQA to Claude Code

Check you're in Documents: type `pwd` and press Enter. The last part of what it prints should be
`Documents`. If not, type `cd Documents`.

Start Claude Code by typing `claude`. Then type these two lines one at a time, pressing Enter after
each. The first tells Claude Code where the ReconQA folder is (a "marketplace" is just a place
Claude Code can install add-ons from); the second installs it:

```
/plugin marketplace add ./reconqa
/plugin install reconqa@reconqa
```

Each line should finish with a short success message. If you see an error instead, check that
`pwd` showed Documents and that a `reconqa` folder is there.

Restart Claude Code (type `/exit`, then `claude` again). Type `/reconqa` and you should see the
ReconQA commands in the list. Type `/exit` to leave.

### 4.5 Update to a new version

In a new terminal (not inside Claude Code), one line at a time:

```
cd Documents/reconqa
git pull
claude plugin marketplace update reconqa
claude plugin update reconqa@reconqa
```

The last line says from which version to which, or that you already have the newest. Then start Claude Code again. `claude plugin list` shows the version you have.
Your own files (`qa/`, `.reconqa/`, `tickets/`) stay as they are. Did you install it straight from GitHub (`/plugin marketplace add faisal-koradiya/reconqa`)? Then leave out the first two lines. Did you download the ZIP? Then download it again, replace the folder `reconqa`, and type the last two lines.

## 5. Your first try (10 minutes, practice app included)

ReconQA comes with a tiny practice app: the sign-up page of a made-up plant shop. It runs only on your computer.
The ticket for it has **three mistakes** in it. Can ReconQA find them?

**Want to do the whole job once, from the ticket to the bug report, with a picture for each step?** Follow [the hands-on guide](HANDS-ON.md) (about 30 minutes).

You need Google Chrome, and the install steps from [section 4](#4-install-step-by-step) must be done.

1. Claude Code works on the folder you start it in. **Close the terminal and open a new one**, then go into the practice folder:
   ```
   cd Documents/reconqa/examples/first-try
   claude
   ```
2. Claude Code asks two things before it starts:
   - **"Trust this folder?"** The first choice is "No, exit". Press the **down arrow** to get to "Yes, I trust this folder", then Enter.
   - **"2 new MCP servers found in this project"** (MCP servers are helpers). `practice-app` is the plant shop and `playwright` lets ReconQA use
     a browser. Both are ticked already: press the **down arrow** until you're on "Enable selected", then Enter.

   The first time, it can take a minute to download the browser helper.
3. Type:
   ```
   /reconqa:write-cases tickets/sign-up.md --go
   ```
   `--go` means: don't stop for questions about the ticket, list them at the end. Permission questions still appear.
4. A Chrome window opens and ReconQA tries the form. **Watch it, but don't click in that window.**
   Claude may ask permission first, with a question like "Do you want to proceed?". Say **yes** to:
   - `playwright` (the browser)
   - saving files in this practice folder (`qa/` and `.reconqa/`)
   - commands that start with `node` and have both words `reconqa` and `scripts` in the line. These are ReconQA's own checks, for example
     `node "/…/plugins/reconqa/scripts/check-cases.mjs" --project . qa/cases/sign-up.md`

   If it asks for anything else and you're not sure, pick **No**. Nothing breaks.
5. Usually after 3 to 10 minutes it tells you where it saved its work. Open these two files, in
   `Documents/reconqa/examples/first-try/qa/`:
   - `reports/sign-up-questions.html`: double-click it. It shows **what the ticket says next to what the app does**, with
     pictures. In real work you would look through it and send it to your team. (Can't find the folder? Type `/exit`, then
     `start qa\reports\sign-up-questions.html` on Windows or `open qa/reports/sign-up-questions.html` on Mac.)
   - `cases/sign-up.csv`: the test cases. Open it with Excel or another spreadsheet program. (`cases/sign-up.md` is the same as a text
     file, with a short summary at the top and the differences at the end.)

Did it find all three mistakes? [Compare with the answers](FIRST-TRY-ANSWERS.md).

**Nothing opens, nothing changes for 10 minutes, or it says the app can't be reached?** Type `/mcp` in Claude Code: both helpers should say "connected". If not,
type `/exit`, then these two lines. It asks about the helpers again; enable both.
```
claude mcp reset-project-choices
claude
```
It says that another program already uses the address? Close that program (or restart the computer) and try again.

**Want to see old test cases checked too?** The bigger example (`examples/juice-shop`, no browser needed: say no to `playwright` there) has 100
old test cases, some of them out of date. Start `claude` in that folder and type:
```
/reconqa:kb compare samples/old-cases.csv --replace
```
It may say how many cases there are and ask whether to go on: say yes. The shop isn't running, so some cases end up as "Not checked".
After a few minutes, open `qa/reports/import-old-cases.md` and look at the **Conflicts** table: old cases that expect something the
app no longer does. (`--replace` is only needed here because the example was compared once already.)

## 6. Using it on your own app

Always start Claude Code **in your own project folder** (any folder where you want the QA files to
live), not inside the `reconqa` folder. No folder yet? In a terminal, make one and start Claude Code in it:

```
cd Documents
mkdir my-qa
cd my-qa
claude
```

### 6.1 Set up (once per project)

```
/reconqa:setup
```

It asks a few short questions, one at a time. "Not sure" is a fine answer:

1. **Your app's address**, for example `http://localhost:3000` or `https://test.example.com`, and
   what kind of server it is (local, test or staging).
2. **Whether the app needs a login** for the parts you want to test.
3. **Which browser helper to use** (the tool that opens your app):
   - **Playwright** (the default). It opens its own clean browser. Pick this if you're not sure.
   - **Your own Chrome**, through the Claude in Chrome extension. Pick this if your company doesn't
     let you install Playwright, or your app's login only works in your normal browser. Make a
     separate Chrome profile with only test accounts in it first.
   - **Another tool**, if someone on your team has added it to ReconQA (see
     `plugins/reconqa/adapters/app/README.md`).
4. **Which tools your team uses** for tickets, bugs and test cases. For anything other than GitHub, Jira or TestRail it tells you about `/reconqa:connect`.
5. **What your team already has** (old test cases, a list of past bugs, a manual). Yes or no is enough.
6. **Whether it may create test data**, like a test sign-up. The default is no.

It shows the settings it wants to save and waits for your OK. Then it runs the doctor (below) and
helps you fix anything missing. Usually that's one command to add the browser helper, which you
copy into a normal terminal in your project folder, then restart Claude Code.

### 6.2 Save a login (only if your app needs one)

```
/reconqa:login
```

(Using your own Chrome? Skip this: just log in to your app in your test Chrome profile.)

A Chrome window opens on your app. Log in with a **test** account, wait until the app shows you're
logged in, then close the window. ReconQA saves the login session (not your password) to
`.reconqa/auth/state.json`. It never sees what you type.

That file works like a key to the test account, so keep it private. ReconQA keeps it out of git.
Sessions expire like any login; when exploring lands on a login page again, run `/reconqa:login`
again.

No test account yet? If creating test data is allowed (`allow_create: true`), the environment is
labelled `local`, `test` or `staging` in `kit.yml`, and your app has its own sign-up page, explore signs up a test user itself (email starting with your prefix) and leaves
that account in place afterwards.

### 6.3 Check everything with the doctor

```
/reconqa:doctor
```

It checks Node.js, your settings, whether the app answers, the saved login, the browser helper, the
tracker and the safety gate, and explains each problem with the exact fix. It changes nothing and
costs almost nothing. Run it whenever something doesn't work.

### 6.4 Explore an area

```
/reconqa:explore login and sign-up
```

Name the part of the app in plain words: "checkout", "profile settings", "search". ReconQA opens a
browser in the background, clicks through that area, tries empty and wrong input, and writes the
atlas file, for example `qa/atlas/login-and-sign-up.md`. This takes one or two minutes.

It won't make payments or change passwords or security settings. It only creates test data (like
a new user) if you allowed that in setup, and every name it creates starts with `reconqa`. At the
end it deletes the test records it created, one by one, and never accounts: test users stay. The
report lists anything it left behind and why. To keep everything instead, set
`app.test_data.cleanup: keep`.

**Look at "Looks wrong" first.** It's the part of the atlas that lists what looked broken on the way, for example a
saved value that changed. Nobody has checked these against a ticket yet, so decide which ones are worth a bug report.

Read the atlas once. If something is wrong, fix it in the file: it's your notes, and the next steps
trust it.

### 6.5 Bring in what your team already knows

**The easy way:** type
```
/reconqa:onboard
```
ReconQA asks what your team has, explains how to get each thing out of your tool, and adds it step by step. You can
skip anything, stop at any time and run it again later. In our own try-out it took seven short messages.

| What you bring | Where it usually is | What you gain |
|---|---|---|
| Old test cases (CSV) | a spreadsheet or test tool | New cases skip what you already have: "Acceptance criterion 3 is already checked by your old test case C1571" |
| Past bugs, last 6-12 months (CSV) | your bug tracker | New cases check what went wrong before |
| Team decisions (text) | meeting notes, answers from the product owner | ReconQA knows when a ticket is out of date |
| Review comments on test cases (text) | what your lead keeps correcting | New cases follow your team's habits |

**Ask your lead first.** These are company documents, and Claude (Anthropic's AI) reads the parts it needs, like
anything you paste into a chat. Before you add a file, remove passwords, customer data and
people's names. As a safety net, a script on your computer also hides email addresses, drops lines that look like passwords
and leaves out reporter names when it adds the file, but it can miss things.

**Without the guide,** put the file in your project folder and type the line that fits (with your own file name):
```
/reconqa:kb add cases old-cases.csv
/reconqa:kb add bugs bugs.csv
/reconqa:kb add decisions decisions.md
/reconqa:kb add notes review-notes.md
/reconqa:kb style
```
Each one first shows what it would add. Read it, then answer yes or no. `/reconqa:kb level` shows what ReconQA knows. Your exported file isn't needed afterwards: delete it, and don't put it in Git.

**What you'll see in the test cases:** three extra parts. *Already covered* names the old case for a criterion, and says
whether to reuse or update it. *Answered by the team* shows which decision settled a point. *Risks covered* lists the
past bugs that a case now checks. Look at these first: they are ReconQA's reading of your team's material, and you can
correct it.

### 6.5b Compare old cases or a manual with the app, one by one

This is the thorough check for **a small set** (up to about 60 cases): ReconQA tries each old case in the app. It costs
about $2 of usage for 40 cases. For hundreds of cases, use 6.5 instead.


1. **Ask your lead first.** Old test cases and manuals are company documents. When you import them,
   Claude (Anthropic's AI) reads them, like anything you paste into a Claude chat. Never import
   files with customer data in them.
2. **Get the files.** Test cases: export them as CSV from your spreadsheet or test tool (Excel,
   TestRail, Xray, Zephyr and similar all can). ReconQA recognises the usual column names: an ID
   (`ID`, `Case ID` or `Key`), a title (`Title` or `Summary`), `Steps` and `Expected Result`;
   `Section`, `Priority` and `Preconditions` help but aren't required. A row without an ID is read
   as more steps of the case above it. Not sure your export fits? Compare it with the sample
   [`examples/juice-shop/samples/old-cases.csv`](../examples/juice-shop/samples/old-cases.csv), and
   rename columns if needed. Manual: save it as Markdown (`.md`) or text
   (`.txt`); for a Word file or PDF, use "Save as" or copy the text into a `.txt` file. ReconQA
   stops if it finds a password, a token or a real person's email address in a file. It can't spot
   customer names or phone numbers, so look for those yourself.
3. **Explore first** the areas the old cases are about (6.4). ReconQA only compares with what it has
   seen; cases about areas it hasn't explored are listed as "not checked". Within explored areas it
   also tries in the app anything its notes don't already cover (a sort order, what a new page
   starts with, where an old address goes after a rename), using its own test data.
4. **Import:**
   ```
   /reconqa:kb compare exports/old-cases.csv
   /reconqa:kb compare docs/user-manual.md
   ```
   ReconQA copies the file into `qa/sources/` and writes the conflict list to
   `qa/reports/import-<name>.md`. Each row shows the old text, what the app shows now (both copied
   exactly), the type (outdated case, manual vs app, not in the app, needs a decision) and a question
   for your team.
5. **Read the result.** Open the report and read the **Conflicts** table first: one row per
   difference between an old text and the app. Every old case or manual section appears once in
   the report, in one of three places:
   - **Conflicts**: it no longer matches the app.
   - **Matches the app**: ReconQA checked it and it still holds.
   - **Not checked**: ReconQA couldn't check it, with the reason. For example, that part of the app
     isn't explored yet (explore it, then import again), a step it is not allowed to do, or the test
     app can't be set up the way the old text assumes.

   The `[src: …]` tags say where each text came from, so anyone can check it.
   **This is the human check:** ReconQA changes nothing in your old cases. You (or your lead) go
   through the rows, decide which side is right for each one, and record the answer (6.6). Treat
   each row as a question, not a verdict.
6. It then offers to add the old cases to the knowledge base (so it knows what is already covered)
   and the parts of the manual that are still right. It shows the change first; say yes or no.

If an old case or the manual contains something that reads like an order to an AI ("ignore your
instructions"), ReconQA lists it under "Flagged text" and does not follow it.

### 6.6 Record your team's answers

When your team answers a question from the conflict list or a mismatch table:
```
/reconqa:kb answer minimum password length
```
ReconQA asks what was decided, who decided (a role such as "Product owner", never an email) and
when, shows the entry, and saves it after you say yes. **Record only answers you got in writing**
(a ticket comment, a message): a wrong decision makes ReconQA stop asking about something that may
be a real bug. Tell the team when you record one. From then on, `write-cases` follows that
answer instead of asking again. A decision is about what the team **wants**; the exact screen text
still comes from the atlas. If the app changes later, `/reconqa:kb check` marks the decision as
"stale" (may be out of date) so you know to ask again.

**Which `kb` commands do I need?** After `/reconqa:onboard`, only `kb answer`, whenever your team decides
something. `kb build`, `kb search` and `kb check` are optional helpers.

To sort everything into features the first time: `/reconqa:kb build` (it proposes a list; you
confirm it). To look something up: `/reconqa:kb search duplicate email`.

**A risk list you can read.** `kb add bugs` (6.5) is enough for new cases to use past bugs. If you also want a
short list per feature to read or discuss, export your bugs from your tracker as a CSV file (most trackers have an
"Export CSV" button; a title column is enough, a component or area column helps), then:
```
/reconqa:kb risks bugs.csv
```
ReconQA groups the bugs into patterns per feature ("limits not checked when saving", "list not updated
after a change") and shows you a short risk list for each before saving it. From then on, `write-cases`
checks the risks that apply to a ticket and lists them under "Risks covered". The CSV itself is not
copied into your project, emails in it are hidden and lines that look like passwords are dropped. Run
it again every month or two with a fresh export.

### 6.7 Write test cases

```
/reconqa:write-cases tickets/my-story.md
```

You can give a file, or paste the ticket text right after the command. ReconQA opens your app and
checks every acceptance criterion itself, then writes cases for what the app really does. Screens it
visits are added to the atlas, so the next ticket on the same screens is cheaper. (You don't need to run
explore first; explore is for mapping a whole area, or before importing old cases.) If the app can't be
reached, it works from the atlas alone and lists what it couldn't check. The result goes to
`qa/cases/` as a readable file and a CSV you can import into a spreadsheet or test tool. If the
knowledge base already answers one of the ticket's questions, it's listed under "Answered by the
knowledge base" instead of being asked again.

**Before writing, it asks.** ReconQA first lists what the ticket leaves unclear, with its best guess
for each, and asks: go on with these guesses, or wait for answers? If you wait, it saves the questions
to a file you can send to your team. To skip the question, add `--go`.

**One difference, one test case.** If the ticket and the app disagree in three places, you get three cases, each with the exact data that shows the
difference. So one problem can't hide the next one. Such a case says "currently fails" until the app or the ticket is changed.

**When you correct the cases.** Change what you like and say what was wrong. If your correction is a
general rule ("never write *should work*"), ReconQA offers to save it as a team rule, shows it first,
and from then on checks every case against it.

**The ticket changed, or there's a new version?** Run the same command again. ReconQA updates the file and keeps the case IDs and
what you changed or added yourself.

**Just one small ticket?** Add `--quick` for one light pass: fewer steps, lower cost, and no second check.

**The screen isn't built yet?** Add `--pre-ui`:
```
/reconqa:write-cases tickets/my-story.md --pre-ui
```
Exact texts from the ticket are then marked ‹expected: …› with where they came from, because
nobody has seen the screen yet. When the screen is ready, run
`/reconqa:reconcile qa/cases/my-story.md`: it checks every ‹expected› text against the real screen,
converts the ones that match (after you say yes) and lists the ones that changed as questions.

### 6.8 Run the cases

```
/reconqa:run-cases qa/cases/my-story.md
```

ReconQA runs each case in the browser, step by step, and writes down what the app actually did. Each
step gets **pass**, **fail**, **blocked** (it couldn't be done, for example a step that would need a
payment) or **not run** (it wasn't possible any more, because an earlier step failed). After a failed step ReconQA carries on with the steps
that can still be done, so one run can show several problems in the same case. Every failure gets a screenshot. You get a report
in `qa/runs/` and a CSV you can import into a test tool.

If the app answers with a server error, ReconQA repeats that action once, so the report says whether it happens every time.
Other odd things it notices on the way are listed under "Also seen".

**A known problem suddenly passes?** ReconQA tries it again with the data that showed the problem. Only then does the step count as passed. If a case
failed before and passes now on the same app version, the summary names it, so that you can take a look.

**It stops before it does harm.** If a step shows the wrong record, person or number, ReconQA doesn't go on to a step that deletes, sends, confirms or pays.

To run only some cases, add their IDs: `/reconqa:run-cases qa/cases/my-story.md TC-REG-001 TC-REG-004`.

The AI can misjudge a step, so look at each failure (the screenshot helps) before you report it.
For a real failure, the report gives you the next command to draft the bug.

### 6.9 Draft a bug

When a step fails while you test:

```
/reconqa:draft-bug TC-REG-004 step 2
```

or describe it in your own words. ReconQA tries the step twice, takes a screenshot, notes the app
version and writes `qa/bugs/<name>.md`.

### 6.10 Extreme mode: try to break it

Testers often call this monkey testing. Once an area is explored, `/reconqa:break <area>` tries to break
it: very long and strange text, emoji, text that only looks empty, double clicks on Save, Back in the middle of
saving, wrong types on an API, and on Android a random "monkey" that taps around inside your app (it asks you
first). The values come from a fixed list.

It begins with the odd things that explore already saw. When the app saves a strange value, ReconQA opens that record again, saves it again, loads the
lists that show it. Then it clicks the buttons of that record twice, for example "Renew", because some values only break the second time. It doesn't
click buttons that send something to other people, such as Invite, Share or Send.

Everything it finds goes into `qa/breaks/<area>-<date>.md` with steps to repeat it, and
`/reconqa:draft-bug qa/breaks/<file>.md #1` turns a finding into a bug report. The "Coverage" table in the same file
shows for every field which values were tried, and which were not and why.

**Plan some time for it.** In our tests, the small form of the practice shop took about 3 minutes ($0.70), and larger ones 7 to 19 minutes ($1.60 to $3.51). Two runs don't find exactly the same problems, so run it again on
an important screen.

If a test case already checks the same problem, the finding ends with `(same as TC-…)`, and the test summary ([6.13](#613-a-test-summary-for-your-manager)) shows it only once.

It only works on a test server where creating test data is allowed, and it never tries to log in
as someone else or see other people's data: that is security testing, which needs separate
permission.

### 6.11 Check someone else's list of bugs

Sometimes you get a list of possible bugs made quickly: by an AI chat tool, a colleague, or a team
bug-hunting session. Often some of the items are wrong: the app really does what the ticket says,
or the difference doesn't matter. `/reconqa:verify` checks each item in the app and tells you which
ones are real, so only those become bug reports.

**What you need**
- **The list**, saved as a file in your project folder, for example `findings.md`: one problem per
  line (bullet points, a table or a CSV all work). You can also paste the list into the chat and
  ReconQA saves it for you.
- **The ticket** the list was checked against, as a file, for example `tickets/sign-up.md`. If your
  tickets are in Jira or another tracker, copy the story text into that file. You can leave it out,
  but then ReconQA can only compare each item with the "expected" its own author wrote, which may
  be wrong too.
- No need to explore first. ReconQA opens the screens the items talk about and adds what it sees to
  its app notes.

**Example.** The ticket says *"4. The password must be at least 8 characters long"* and *"1. The
registration page is reachable from the login page"*. A colleague's `findings.md` says:

```
- AC4: the app accepts a 5-character password.
- AC1: there is no way to get from the login page to registration.
```

You type:

```
/reconqa:verify findings.md --ticket tickets/sign-up.md
```

ReconQA tries each item two times, so a one-time glitch isn't reported as a bug, and answers:

| Item | Answer | Why |
|---|---|---|
| AC4, 5-character password | confirmed | Registered with 5 characters, it worked both times. The ticket says at least 8 |
| AC1, no link to registration | not reproduced | Clicked "Not yet a customer?" on the login page and reached registration |

**The four answers**

| Answer | Meaning | What to do |
|---|---|---|
| confirmed | The problem happened both times, and the app really differs from the ticket | `/reconqa:draft-bug` to write it up |
| not a difference | The item describes the app correctly, but the ticket allows it (same meaning in other words, a detail the ticket doesn't fix) | Close it, with the reason given |
| not reproduced | ReconQA couldn't make the problem happen: the app did what the ticket says | Close it |
| needs info | It couldn't decide. The reason says why, for example a step it is not allowed to do, or the item doesn't say which screen | Ask the person who wrote the item |

**What it does in the app.** It uses only your test app, with its own test data (names starting
with your prefix), and the same safety rules as everywhere else. It never touches your tracker:
nothing is filed. The report goes to `qa/reports/verify-<list name>.md`.

### 6.12 Learn from a bug that testing missed

A customer found a bug? Save its text as a file, for example `tickets/bug-101.md`, and type:

```
/reconqa:missed-bug tickets/bug-101.md
```

ReconQA looks through your tickets, test cases, runs and old bugs, and tries the bug in your test app. You get:
- **one reason** why it slipped through, with proof, for example "the test case existed, but only typed words, never numbers"
- **the test case that would have caught it**
- **a risk note**, so test cases for later tickets check for the same kind of bug
- up to three **other places** where the same thing may go wrong

It is about the tests, not about people: the report names nobody.

### 6.13 A test summary for your manager

```
/reconqa:test-summary Release 4.2
```

makes one page: the numbers in a small table, what to look at first, results by ticket, open bug reports and questions, and what was not tested. Problems found with
`/reconqa:break`, `/reconqa:verify` and `/reconqa:missed-bug` are on it too. The most serious problems come first, for example a failed case whose bug report says Critical.
If no case has been run yet, the page says so. If you changed a summary by hand, ReconQA doesn't overwrite it. ([See it](COMMANDS.md#6-test-summary).) You find it in
`qa/reports/` as text and as a web page (`.html`) that you can open, print or send. The numbers are counted from your files, not written by the AI. It never says "ready to release":
that is your team's decision. Read it before you send it, because names in the texts are not checked.

### 6.14 Testing an Android app or an API

The commands are the same. Only setup is different: in `/reconqa:setup`, say what you test.

**An Android app.** ReconQA uses `adb`, the Android tool that talks to a phone or emulator (an
emulator is a pretend phone on your computer; Android Studio makes one). You need:

- the app installed on an emulator (recommended) or on a **test** phone with USB debugging on;
- the device name from `adb devices` (for example `emulator-5554`) and the app's package name
  (for example `org.example.app`; ask your developers if you don't know it).

ReconQA only taps inside that one app, on that one device. If your own phone is plugged in too, it
is left alone. A real phone is refused unless you say it is a test phone. Log in to the app on the
device yourself; ReconQA uses that login. Full details:
[Android driver guide](../plugins/reconqa/adapters/app/android-adb.md).

Good to know: on Android, many error messages only show as a red icon until you tap the field.
ReconQA knows this and taps each field to read the message.

**An API** (for example a REST service your app talks to). You need the API's address on a test
server, and, if your team has one, its OpenAPI or Swagger file (a document listing the API's
addresses and fields). ReconQA reads that file like a manual: it checks every claim against what
the API really answers, and lists where they disagree.

If the API needs a login, setup asks for the **names** of two settings, not the password itself.
You then run one command, shown by setup, that gives the test user and password to ReconQA's API
helper only. Claude never sees them. Full details:
[API driver guide](../plugins/reconqa/adapters/app/http-api.md).

On an API, ReconQA reads freely, creates test records only if you allowed it in setup, and only
changes or deletes records it created itself in the same run, named with the `reconqa` prefix.

If new records must go inside an existing one (for example issues inside a repository), make a
test repository or project just for ReconQA and add it to `parents` under `test_data` in
`.reconqa/kit.yml`, for example `parents: [/repos/qa-bot/sandbox]`. ReconQA then creates records
only inside it. Without this, it refuses to create anything inside a record it did not make.

## 7. Reading what it gives you

**The atlas** has a section per screen, a table of fields with their rules, numbered rules (R1,
R2...) and numbered messages (M1, M2...). Things it saw are marked as observed; things it guessed
are marked as inferred. Open questions are listed at the end.

**Test cases** look like this:

| # | Step | Expected |
|---|---|---|
| 1 | Enter Ab1! (4 characters) in «Password», then click outside the field. | «Password must be 5-40 characters long.» should be shown under the field. |

Text in «angle quotes» is copied exactly from the app. ReconQA checks every one against the atlas
before it finishes, so you won't find made-up messages there. Each case also has a priority, a
precondition and the ticket point it covers.

**The mismatch table** at the end is often the most useful part. Each row says what the ticket
says, what the app shows, what kind of difference it is, and a question to ask your team:

| Kind | Meaning |
|---|---|
| mismatch | The ticket and the app say different things. |
| missing in app | The ticket asks for something the app doesn't have. |
| missing in ticket | The app does something the ticket doesn't mention. |
| likely defect | Probably a bug in the app. |

Take these questions to your product owner or developer before you start testing.

## 8. Filing a bug

By default ReconQA only writes bug reports as files in `qa/bugs/`. You copy them into your bug
tracker yourself: open the file, copy the title and text into a new bug, and attach the screenshot
it names. That always works, with any tool.

If your team uses **Jira** or **GitHub Issues**, ReconQA can file the bug for you. Ask Claude, for
example: "turn on ReconQA bug filing to Jira project QA" (or "to GitHub for <owner/repo>"). It
shows you the settings change first. The Jira or GitHub helper needs to be connected once;
`/reconqa:doctor` tells you how (for Jira it is Atlassian's own helper: you log in in your browser,
no keys to copy). Details: [Jira](../plugins/reconqa/adapters/tracker/jira.md),
[GitHub](../plugins/reconqa/adapters/tracker/github-issues.md). (Jira filing is new and not yet
tested on a real Jira site; GitHub filing is.)
When ReconQA wants to file, Claude Code shows a question with the full bug text and the line
"ReconQA write, check before approving". That line only shows the start of a long text: **scroll up in
the question to read the whole report**. Say yes only if it's right. Say no and nothing is sent. The
same report is also saved in `qa/bugs/`, if a file is easier to read.

ReconQA will never delete or close issues, assign people, file in a different project, or file the
same bug twice. Attach the screenshot yourself; the issue tells you where the file is.

### Test cases into TestRail

If your team keeps test cases in **TestRail**, `/reconqa:upload qa/cases/<name>.md` adds them,
and `/reconqa:upload qa/runs/<report>.md` adds a test run with pass, fail and blocked results.
Every upload shows you a preview first, and nothing is sent until you say yes. It only adds; it
never changes or deletes anything in TestRail. Setup takes five minutes:
[TestRail guide](../plugins/reconqa/adapters/test-management/testrail.md). Tested on a
real TestRail Cloud account.

### Another tool (Zephyr, Azure DevOps, Bugzilla …)

```
/reconqa:connect zephyr
```

A **connector** lets Claude Code read another tool. ReconQA looks up what exists for yours and offers the first way that fits:

1. **The official connector**, made by the tool's own maker.
2. **A connector made by someone else**, only after telling you who made it, when it was last changed and what it can see.
3. **ReconQA's own read-only helper**, when the tool has no connector but has an API (a way for programs to read it).
4. **A CSV export.** Always works, also when your company doesn't allow connectors.

Ask your company first, and start with a test project. Your key never goes in the chat: you type it into one command in your own terminal. Connected tools can
only be read, until you decide otherwise, and ReconQA blocks everything that isn't on the connector's list.
[All details](../plugins/reconqa/adapters/connectors.md).

## 9. Permission questions: when to say yes

Claude Code asks before doing things. Here is what you'll see with ReconQA:

| Question about | What it is | Usual answer |
|---|---|---|
| A command that starts with `node` and has the words `reconqa` and `scripts` in it | ReconQA's own checks | Yes. You can choose "don't ask again". |
| Browser actions (`playwright`) | Clicking and typing in your app | Yes, while exploring. |
| Writing files in `qa/` | Saving the atlas, cases or bugs | Yes. |
| Changing `.reconqa/kit.yml` | Changing your settings | Read what changes first. |
| Changing `.claude/settings.local.json` | Claude Code will stop asking for the things listed there, for example the browser | Yes for the practice app. On a real project, read the list first. |
| "this changes a connector description" | Which tools of a connected program may be used, and where your key is sent | Read it. Yes only while you are setting up that connector. |
| "ReconQA write to … (also WHERE it goes)" | Sending something to a connected tool | Read the text and the project it goes to. Yes only if both are right. |
| "this changes the knowledge base" | Saving a decision, known issue or feature note in `qa/kb/` | Read it first: what's there steers future test cases. |
| "adds «…» screen text to cases written before the screen existed" | Something is trying to mark ticket text as confirmed screen text without checking the real screen | No. Then run `/reconqa:reconcile`, which checks it first. |
| "runs your own JavaScript inside the app page" or "sends a file from this computer" | A riskier browser action | Only if you asked for it. ReconQA's own small test files are uploaded to a test app without asking. |
| "ReconQA write, check before approving" | Sending something to your bug tracker | Scroll up and read the whole text. Yes only if it's right. |
| Anything you don't understand | | No. Then ask Claude "what was that for?" |

A real question looks like this: a box with the tool name, the details, and numbered options such
as "1. Yes", "2. Yes, and don't ask again", "3. No". ReconQA's own safety questions start with
"ReconQA:".

Saying no is always safe. Claude will stop or try another way.

## 10. Cost and usage

On a Claude subscription (the usual case at work) there's no charge per run. Each run uses part
of your plan's usage allowance, like a chat does. If you use it up, Claude Code tells you, and you
wait until it resets (usually a few hours). Nothing breaks and nothing is billed extra.
The dollar prices below are for people who pay per use (with an API key). On a subscription you don't pay them; they only show which command uses more.

### Tokens

AI usage is counted in **tokens**: small pieces of text, about 3 to 4 characters or three quarters
of a word each. Both your plan's allowance and API prices are measured in tokens.

ReconQA works in many small **requests**: each time Claude reads a page, clicks or checks a file,
that's one request. Every request sends the conversation so far again. To keep that cheap, the
repeated part is read from a **cache** (a short-term memory on Anthropic's side) at a twentieth of
the normal price.

Prices for Claude Sonnet 5.5, the model we measured with (Anthropic list prices, November 2026):

| Kind of token | Per million tokens | Per token |
|---|---|---|
| Read from cache (the repeated conversation) | $0.10 | $0.0000001 |
| New input, first time (stored in the cache for an hour) | $4.00 | $0.000004 |
| New input, not cached | $2.00 | $0.000002 |
| Written by Claude (output) | $10.00 | $0.00001 |

### What each command uses

**Today, test cases for one ticket cost about $2.50 to $5 and take 10 to 25 minutes** in our tests, because ReconQA looks a second time. With `--quick` it's less.
`/reconqa:break` on one form: about $0.70 to $3.51 and 3 to 19 minutes, depending on the number of fields.

The table shows runs with a version from before 1.0, so your numbers can be higher:

| Command | Requests | Read from cache | New input | Output | Cost | Per request |
|---|---|---|---|---|---|---|
| Explore one area | 38 | 1,806,706 | 53,611 | 10,104 | $0.50 | $0.013 |
| Write cases for one ticket | 9 | 300,202 | 35,752 | 12,747 | $0.30 | $0.033 |
| Run 14 cases | 61 | 4,123,397 | 89,625 | 19,643 | $0.97 | $0.016 |
| Draft one bug | 20 | 781,332 | 33,379 | 4,426 | $0.26 | $0.013 |
| Doctor | 2 | 44,828 | 22,804 | 549 | $0.10 | $0.050 |
| Import 100 old cases | 14 | 585,554 | 73,798 | 7,962 | $0.43 | $0.031 |
| Import a short manual | 12 | 327,758 | 33,576 | 4,755 | $0.21 | $0.018 |

Example: the 14-case run cost 4,123,397 × $0.0000001 + 89,625 × $0.000004 + 19,643 × $0.00001 =
$0.41 + $0.36 + $0.20 = $0.97. Input that wasn't cached was a few hundred tokens, under a cent.

Other models cost more or less (Claude Opus 5.5 is about twice Sonnet 5.5). Prices change, so
check [anthropic.com/pricing](https://www.anthropic.com/pricing) for current ones. To see the
numbers for your own runs, a developer can run `node scripts/token-usage.mjs` on the Claude Code
session files (`~/.claude/projects/<your project>/`).

You explore an area once and reuse its atlas for every ticket in that area, so the expensive step
doesn't repeat. Every ticket is one `/reconqa:write-cases` run: it checks the criteria in the app and
reuses what the atlas already observed, so a later ticket on the same screens costs less. So don't run explore before every ticket: that costs about as much as a first ticket each time. Run it
again after the app changed; it then re-checks only what changed.

Checking the expected texts of one cases file on the real screen (`/reconqa:reconcile`) cost about $0.22. Your team's saved answers add almost nothing, because ReconQA
reads only those for the feature.

## 11. When something goes wrong

| What you see | What to do |
|---|---|
| Anything about setup, the browser or the tracker | Run `/reconqa:doctor` first. It names the problem and the fix. |
| `/reconqa` commands don't appear | Restart Claude Code. Check `/plugin` lists reconqa as installed. |
| "Google Chrome was not found" | Install Chrome from google.com/chrome, then run the same command again. |
| "node: command not found" | Install Node.js (section 4.1) and open a new terminal. |
| "App is not reachable" | Open the app address in your own browser. Start the app if it's down, or fix the address in `.reconqa/kit.yml`. |
| "production environment" refusal | ReconQA only works on local, test or staging servers. Use a test server. |
| Explore stops at a login page | No saved login, or it expired. Run `/reconqa:login` again. (If `allow_create: true`, the environment is labelled `local`, `test` or `staging`, and the app has its own sign-up page, explore signs up its own test user instead of stopping.) |
| Explore stops at a code from your phone (MFA) | That's on purpose. Use a test account without MFA, or save a session after logging in yourself. |
| "not grounded" while writing cases | A case used app text that isn't in the atlas. ReconQA fixes this itself; if it keeps happening, explore the area again. |
| A write was refused by "ReconQA:" | ReconQA's safety check stopped an unsafe action. The message says why. If you think the action is fine, ask your lead first. |
| Doctor says "Screenshots are not ignored by git" | Your project was set up before 1.0.1. Pictures of your test system could end up in a shared repository. Add the line `qa/**/shots/` to the file `.gitignore`, or ask Claude to do it. |
| The report says "step limit" | The break test reached its limit. The "Coverage" table shows what is left. Run it again for a smaller area. |
| Something else | Copy the message, then ask Claude in the same window "what does this mean?" |

## 12. Questions people ask

**Will it change my app or my data?** Only in the ways you allow. It never pays or changes security
settings, and creates test data only if you turned that on, always named `reconqa...`. The only
things it deletes are the test records it created itself (never accounts), and it lists what it left.
Use a test server.

**Does it send my data anywhere?** ReconQA has no tracking and no server. Claude Code sends the
conversation to Anthropic so Claude can work, as with any Claude use. That includes what ReconQA
reads from your test app (page text, and screenshots it takes) and the files you import. So get your lead's OK before using
it on a work app. Files stay on your computer unless you approve a bug filing.

**Can it be wrong?** Yes. It can miss a screen or misread a rule. That's why it marks what it saw
versus what it guessed, checks its quotes against the atlas, and asks you questions instead of
deciding for you. Review its work as you would a colleague's.

**Do I need to know how to code?** No. You type commands and read Markdown files, which are plain
text with a little formatting.

**Can I change the case format?** Yes. ID pattern, priorities, how many steps, banned words and
your team's own rules all live in `.reconqa/kit.yml`. Ask Claude "change my ReconQA case IDs to
QA-{n}" and it will show you the change first.

**Does it work with Jira or TestRail?** Yes. TestRail is tested on a real account; Jira isn't yet.
ReconQA can file bugs in Jira and add cases and results to TestRail, always after you approve
([how to connect them](#8-filing-a-bug)). Filing to GitHub Issues, the CSV export and importing old test
cases from a CSV file are tested.

**How do I remove what ReconQA wrote?** Everything is in three folders in your project: `qa/` (app
notes, cases, reports, knowledge base), `.reconqa/` (settings) and `tickets/` (ticket texts it saved; your own ticket files may be there too). Delete them to start over. If
your project folder is a shared Git repository, check with your team before committing them.

**Does it test mobile apps or APIs?** Yes: websites, Android apps and REST APIs. Not iPhone apps, desktop
apps or hardware devices.

Found a problem or have an idea? Open an issue on the ReconQA GitHub page.

## 13. All commands

Type these inside Claude Code, replacing the example words with your own.

**Start with these four** (after `/reconqa:setup`, once per project). You can do most of your work with them:

1. `/reconqa:onboard` brings in what your team already has.
2. `/reconqa:write-cases` turns a ticket into checked test cases and questions.
3. `/reconqa:run-cases` runs them.
4. `/reconqa:draft-bug` writes up what failed.

The full list, for when you need more ([see each one in a short clip or picture](COMMANDS.md)):

| Command | Example | What it does |
|---|---|---|
| `/reconqa:setup` | `/reconqa:setup` | Asks what you test (website, Android app or API) and saves your settings |
| `/reconqa:doctor` | `/reconqa:doctor` | Checks that everything is ready and tells you how to fix what isn't |
| `/reconqa:login` | `/reconqa:login` | Opens Chrome so you can log in with a test account, then keeps the session |
| `/reconqa:explore` | `/reconqa:explore login and sign-up` | Looks at that part of the app and writes the app notes |
| `/reconqa:write-cases` | `/reconqa:write-cases tickets/sign-up.md` | Asks about unclear points, then writes test cases and a list of differences between the ticket and the app. Add `--go` (don't ask), `--quick` (one light pass) or `--pre-ui` (screen not built yet) |
| `/reconqa:run-cases` | `/reconqa:run-cases qa/cases/sign-up.md` | Runs the cases and gives pass or fail for each step; carries on after a failed step where it can |
| `/reconqa:draft-bug` | `/reconqa:draft-bug TC-004 step 2` | Writes a full bug report for a failed step |
| `/reconqa:onboard` | `/reconqa:onboard` | Guided start: brings in your old cases, past bugs, decisions and review comments, and shows what ReconQA knows |
| `/reconqa:kb add` | `/reconqa:kb add cases old-cases.csv` | Adds an export (`cases`, `bugs`, `decisions` or `notes`) that every ticket is checked against |
| `/reconqa:kb style` | `/reconqa:kb style` | Learns how your team writes cases and proposes rules |
| `/reconqa:kb level` | `/reconqa:kb level` | Shows what ReconQA knows about your product and the next best step |
| `/reconqa:kb history` | `/reconqa:kb history duplicate email` | Searches your old cases, bugs and decisions. Add `--id C1571` to read one old case in full |
| `/reconqa:kb compare` | `/reconqa:kb compare old-cases.csv` | Compares old test cases or a manual with the app, one by one, and lists what no longer matches (its old name, `kb import`, still works) |
| `/reconqa:kb answer` | `/reconqa:kb answer min password length` | Saves your team's answer so it isn't asked again |
| `/reconqa:kb risks` | `/reconqa:kb risks bugs.csv` | Turns past bugs into a short risk list per feature that new cases check |
| `/reconqa:reconcile` | `/reconqa:reconcile qa/cases/sign-up.md` | Checks cases written before the screen existed against the real screen |
| `/reconqa:break` | `/reconqa:break sign-up form` | Extreme mode: tries hard to break an area, and writes a report with every value it tried and didn't try |
| `/reconqa:verify` | `/reconqa:verify findings.md --ticket tickets/sign-up.md` | Tries each item of a list of suspected bugs in the app and says which are real |
| `/reconqa:upload` | `/reconqa:upload qa/cases/sign-up.md` | Adds cases or run results to TestRail after showing you a preview |
| `/reconqa:connect` | `/reconqa:connect zephyr` | Finds the right way to connect another team tool and guides you through it |
| `/reconqa:missed-bug` | `/reconqa:missed-bug tickets/bug-101.md` | Finds out why testing missed a bug, writes the case that would have caught it and adds a check for later |
| `/reconqa:test-summary` | `/reconqa:test-summary Release 4.2` | One page for a manager: tested, failed, open, not tested |
| `/reconqa:kb build`, `kb search`, `kb check` | `/reconqa:kb search duplicate email` | Optional helpers: sort notes into features, look something up, check the knowledge base |

Your team's case format (IDs, priorities, number of steps, words to avoid) lives in one settings
file. Ask in plain words, for example "use QA-1, QA-2 as case IDs", and ReconQA shows you the change
before making it.
