# ReconQA hands-on: from ticket to bug report in 8 small steps

You play a tester at **Pots & Petals**, a made-up plant shop that comes with ReconQA. You get one ticket, and at the end you have test cases, a page of questions for
your team, a bug report and a summary for your manager. The shop runs only on your computer, so you can't break anything.

**Time:** about 30 minutes. **You need:** Google Chrome, and ReconQA installed ([how to install, step by step](USER-GUIDE.md#4-install-step-by-step)).

The dark pictures show the real answers from one run on 23 December 2026, cut where you see "…". They are drawn from the text, so your window looks a little different. Your answers will also use
other words: an AI doesn't write the same text twice.

| Step | You type | You get | In our run |
|---|---|---|---|
| [1](#step-1-check-that-everything-works) | `/reconqa:doctor` | Is everything ready? | 7 seconds |
| [2](#step-2-explore-the-app) | `/reconqa:explore` | Notes about the app | 1 minute |
| [3](#step-3-check-the-ticket-and-write-test-cases) | `/reconqa:write-cases` | Test cases and questions | 3.5 minutes |
| [4](#step-4-ask-your-team-and-save-the-answers) | `/reconqa:kb answer` | Your team's answers, saved | under a minute |
| [5](#step-5-run-the-test-cases) | `/reconqa:run-cases` | Passed and failed, with pictures | 2.5 minutes |
| [6](#step-6-write-the-bug-report) | `/reconqa:draft-bug` | A bug report to check and send | under a minute |
| [7](#step-7-a-summary-for-your-manager) | `/reconqa:test-summary` | One page with the numbers | 11 seconds |
| [8](#step-8-learn-from-a-bug-that-was-missed) | `/reconqa:missed-bug` | Why testing missed a bug | 1.1 minutes |

**Cost:** with a Claude subscription you pay nothing extra; the eight steps use a part of your usage limit. If you pay per use (with an API key), they cost about $2.85 in our run.

## Before you start

**Did you do the short first try in the user guide already?** Then delete the folder `qa` in `examples/first-try` first, so you start fresh like we did.

1. Open a **new** terminal (Windows: press the Windows key, type `PowerShell`, press Enter) and type these two lines, one at a time:
   ```
   cd Documents/reconqa/examples/first-try
   claude
   ```
2. Claude Code asks if you trust this folder. Press the **down arrow** to "Yes, I trust this folder", then Enter.
3. It finds two helpers, `practice-app` (the shop) and `playwright` (the browser). Press the **down arrow** to "Enable selected", then Enter.

This is the page you will test:

<img src="media/hands-on/shop.png" width="620" alt="The practice shop: a page called Create an account with fields for name, email and password, a ticked box Send me plant tips by email, and a green button Create account">

And this is your ticket, in `tickets/sign-up.md`:

> 1. The page asks for a name, an email address and a password.
> 2. The password needs at least 8 characters. A shorter one is refused with a message that names the limit.
> 3. An email address without an @ is refused with "Please enter a valid email address."
> 4. "Send me plant tips by email" is off until the visitor switches it on.
> 5. After creating the account the visitor sees "Welcome, \<name\>! Your account is ready."

**Try it yourself first:** while Claude Code is running, open Chrome and go to `http://localhost:4173`. The app breaks this ticket in three places. One of them is already visible in the picture. Can you see it?

**When Claude Code asks for permission,** say yes to `playwright` (the browser), to saving files in `qa/` and `.reconqa/`, and to commands that start with `node` and have
both words `reconqa` and `scripts` in the line (ReconQA's own checks). For anything else you're not sure about, say no. Nothing breaks. If a step below needs one more yes, it tells you.

## Step 1: Check that everything works

```
/reconqa:doctor
```

<img src="media/hands-on/doctor.png" width="700" alt="Answer of the doctor command: ReconQA is ready, no failures, 1 warning, and a suggestion to stop the many permission questions">

**What to look at:** the first line. "No failures" means you can go on. Below, the doctor offers to save a setting so that the browser stops
asking for permission all the time. On this practice shop, type `yes`. If you'd rather not, type `no`: you only click Yes more often. On a real project, read what it says first.

## Step 2: Explore the app

```
/reconqa:explore the whole shop
```

A Chrome window opens. **Watch it, but don't click in it.**

<img src="media/hands-on/explore.png" width="700" alt="Answer of the explore command: it found the sign-up form and its success message, and lists five things worth checking with the team">

**What you get:** `qa/atlas/shop.md`, ReconQA's notes about the app: screens, messages and rules. It calls this the *atlas*. Later steps read it, so they don't have to find everything again.

**What to look at:** "Worth checking with the team". These are things that look odd although nobody asked about them yet.

## Step 3: Check the ticket and write test cases

This is the main step. ReconQA tries every point of the ticket in the app. Then a second AI check does the same without knowing what the first one found.

```
/reconqa:write-cases tickets/sign-up.md --go
```

`--go` means: don't stop for questions about the ticket, list them at the end.

<img src="media/hands-on/write-cases.png" width="700" alt="Answer of the write-cases command: 3 questions for the team and 12 test cases, 4 expected to fail today">

**Words in the picture:** *AC2* is point 2 of the ticket (acceptance criterion). A *mismatch* is a place where ticket and app disagree. *TC-SIGNUP-002* is the name of a test case. The *knowledge base* is
where ReconQA keeps your team's answers.

It found all three: the password limit, the ticked box and the wrong welcome text. It doesn't call them bugs, because sometimes the ticket is out of date. **That decision belongs to your team.**

**What you get:**
- `qa/cases/sign-up.md` and `sign-up.csv` (opens in Excel): 12 test cases. One of them:

  <img src="media/hands-on/test-case.png" width="660" alt="Test case TC-SIGNUP-002: A 7-character password is refused, with priority, source, preconditions, two steps and the expected results">

- `qa/reports/sign-up-questions.html`: a page for your team. You need it in the next step.

**What to look at:** "They rest on my assumptions". The ticket says nothing about signing up twice with the same email. ReconQA wrote a test case for it, and tells you it's a guess. **Always
read the guesses.** For this practice, delete nothing. In real work you tell Claude
which ones don't make sense, for example: `delete TC-SIGNUP-012`.

## Step 4: Ask your team, and save the answers

Open your file manager (Finder or Explorer) and go to `Documents`, `reconqa`, `examples`, `first-try`, `qa`, `reports`. Double-click `sign-up-questions.html`. It shows what the ticket says next to what the app does:

<img src="media/hands-on/team-page.png" width="700" alt="Web page with 3 questions for the team. Question 1: Should the app require 8, or is the ticket out of date? Below it the ticket text, the app text and two answers to choose from">

In real work you send this file to your team. They pick an answer to each question and click "Copy the answers". Today you are the team: choose "The ticket is right, the app needs a fix" three times, and copy.
Then type `/reconqa:kb answer `, paste the text and press Enter. If it asks who answered, type `Product owner`: today you play that role too.

ReconQA shows what it is going to save, and **asks you before it saves anything**. Type `yes`:

<img src="media/hands-on/answer.png" width="700" alt="A table with three decisions of the product owner, where each comes from, and which test cases are affected">

**Why this matters:** next time a ticket touches the password rule, ReconQA knows the answer and doesn't ask again. This is how it learns your project.

## Step 5: Run the test cases

```
/reconqa:run-cases qa/cases/sign-up.md
```

<img src="media/hands-on/run-cases.png" width="700" alt="Answer of the run-cases command: 5 passed, 7 failed, none blocked, with a table of the failures">

**What you get:** a report and a CSV file in `qa/runs/`, and a picture for each failure. This one shows an account made with a password of only 7 characters:

<img src="media/hands-on/evidence.png" width="520" alt="The shop says Thanks, your account is ready, although the password had only 7 characters">

**What to look at:** two groups of failures. The first four go against the ticket. The other three rest on guesses, so agree on them with your team before you call them bugs.

## Step 6: Write the bug report

```
/reconqa:draft-bug the first mismatch in qa/cases/sign-up.md
```

ReconQA does the steps again before it writes anything, so you don't report something that happened only once.

<img src="media/hands-on/bug-draft.png" width="700" alt="Bug draft: Sign-up accepts a 7-character password, the minimum is 6 instead of 8, with severity, preconditions, steps, expected and actual result">

**What you get:** a text file in the folder `qa`, `bugs`. Nothing is sent. If you connect Jira or GitHub later, ReconQA shows you the full text and asks before it files a bug.

**What to look at:** follow the steps yourself once. It's your name on the report, not the AI's.

## Step 7: A summary for your manager

```
/reconqa:test-summary
```

<img src="media/hands-on/summary.png" width="700" alt="Web page Test summary: a small table with 12 of 12 test cases run, 5 passed, 7 failed, then what to look at first, starting with a bug that reached users">

**What you get:** a page in `qa/reports/` that you can open, print or send. The numbers are counted from your files, not written by the AI. It never says "ready to release". That is your team's decision.

**Why does it still say "3 questions for the team"?** It counts the questions in your test case file and doesn't check which ones you have answered since. The page says so too, under the questions. The three
guesses that failed are in the list of failures.

## Step 8: Learn from a bug that was missed

Imagine a customer reports: "I signed up twice with the same email address, and nobody told me it was already in use." First save it as a file. Type this to Claude, and say yes when it asks:

```
Save this text as tickets/bug-101.md: I signed up twice with the same email address, and nobody told me it was already in use.
```

Then type:

```
/reconqa:missed-bug tickets/bug-101.md
```

<img src="media/hands-on/missed-bug.png" width="700" alt="Answer of the missed-bug command: testing did see the bug, but it stayed an assumption and nobody asked the team">

**Read the first line again.** Testing *did* see this bug: it was one of the guesses from step 3. But nobody asked the team about it. So more test cases wouldn't have helped. Asking would have.

**What you get:** one reason with proof, a test case if one is missing, and other places where the same can happen. The report names no people, because it's about the work and not about blame.

## What you did

You started with one ticket and ended with this folder:

```
qa/
├── atlas/      notes about the app
├── cases/      test cases (text and CSV)
├── reports/    the page for your team, the summary
├── runs/       what passed and failed, with pictures
├── bugs/       the bug report
└── kb/         your team's decisions
```

**To start over:** type `/exit`, then delete the `qa` folder. (`.reconqa` holds the settings of the practice shop. Keep it.)

## Now your own app

1. Use a **test** environment, never the live one with real customers.
2. Make an empty folder for your project, start `claude` in it and type `/reconqa:setup`. It asks a few questions about your app.
3. If the app needs a login: `/reconqa:login`. You type the password yourself in a browser window. ReconQA doesn't see it.
4. If your team has old test cases or a manual: `/reconqa:onboard`. It reads them and shows where they no longer match the app.
5. Save one small ticket as a text file and repeat steps 3 to 7.

A ticket on a real app takes longer than on this small shop: about 10 to 25 minutes in our tests.

More: [the full user guide](USER-GUIDE.md) · [when to say yes to permission questions](USER-GUIDE.md#9-permission-questions-when-to-say-yes) · [when something goes wrong](USER-GUIDE.md#11-when-something-goes-wrong)
