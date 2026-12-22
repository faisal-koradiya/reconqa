Ticket: tickets/sign-up.md · Atlas: sign-up.md · Checked live: 2026-12-22

Notes: replace <random> with a new value each run, so every sign-up uses an unused email. Start page: http://localhost:4173.

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**4 questions for the team · 1 likely bug · 8 test cases (4 expected to fail today)**

1. **Ask your team:**
   - Ticket: AC2: at least 8 characters; shorter is refused, naming the limit **App:** The limit is 6: «Your password needs at least 6 characters.»; 6 and 7 characters raise no password message **→ Is the limit 8 or 6?**
   - Ticket: AC4: plant tips are off until switched on **App:** «Send me plant tips by email» is on when the page opens **→ Should it start off? It opts visitors in to email without their action.**
   - Ticket: AC5: "Welcome, <name>! Your account is ready." **App:** «Thanks, <name>! Your account is ready.» **→ Which wording is right?**
   - Ticket: Nothing about an empty name (AC1) **App:** «Please enter your name.» **→ Should the ticket say the name is required?**
2. **Look at these first, they may be bugs:**
   - related to AC5: a second sign-up with an email already in use succeeds. Likely defect (high). Should it be refused, and with what message? (TC-SIGNUP-008)
3. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: opened the start page → textboxes «Name», «Email», «Password», plus a checkbox and «Create account».
- AC2: submitted passwords of 5, 6 and 7 characters → 5 refused with «Your password needs at least 6 characters.»; 6 and 7 raised no password message (the email was left invalid, so no account was made).
- AC3: submitted an email without @ → «Please enter a valid email address.»
- AC4: opened the page fresh → «Send me plant tips by email» was on; it could be switched off.
- AC5: created an account → «Thanks, <name>! Your account is ready.»

## Cases

### TC-SIGNUP-001 Sign-up page asks for name, email and password
**Priority:** Medium · **Area:** signup · **Source:** tickets/sign-up.md AC1 + atlas sign-up.md
**Preconditions:** Not signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open the start page | The heading «Create an account» shows, with the fields «Name», «Email», «Password» and the button «Create account» |

### TC-SIGNUP-002 A 7-character password is refused
**Priority:** High · **Area:** signup · **Source:** tickets/sign-up.md AC2 + atlas sign-up.md, mismatch row 1
**Preconditions:** The start page is open.

| # | Step | Expected |
|---|---|---|
| 1 | Type reconqa-<random> in «Name», reconqa-<random>@example.test in «Email» and Abc123! (7 characters) in «Password» | The fields hold the typed values |
| 2 | Click «Create account» | No account is created, and a password message names the limit of 8 characters (per ticket, currently fails: the app shows no password message for 7 characters, mismatch row 1) |

### TC-SIGNUP-003 An 8-character password is accepted
**Priority:** High · **Area:** signup · **Source:** tickets/sign-up.md AC2 + atlas sign-up.md
**Preconditions:** The start page is open.

| # | Step | Expected |
|---|---|---|
| 1 | Type reconqa-<random> in «Name», reconqa-<random>@example.test in «Email» and Abc1234! (8 characters) in «Password» | The fields hold the typed values |
| 2 | Click «Create account» | The form is replaced by a message ending «Your account is ready.» |

### TC-SIGNUP-004 An email without @ is refused
**Priority:** High · **Area:** signup · **Source:** tickets/sign-up.md AC3 + atlas sign-up.md
**Preconditions:** The start page is open.

| # | Step | Expected |
|---|---|---|
| 1 | Type reconqa-<random> in «Name», reconqa-<random>.example.test in «Email» and Abc1234! in «Password» | The fields hold the typed values |
| 2 | Click «Create account» | «Please enter a valid email address.» shows and the form stays on screen |

### TC-SIGNUP-005 Plant tips are off until switched on
**Priority:** High · **Area:** signup · **Source:** tickets/sign-up.md AC4 + atlas sign-up.md, mismatch row 2
**Preconditions:** A fresh browser window.

| # | Step | Expected |
|---|---|---|
| 1 | Open the start page | «Send me plant tips by email» is off (per ticket, currently fails: the app shows it on, mismatch row 2) |
| 2 | Click «Send me plant tips by email» until it is off, then click it once | The checkbox is on |

### TC-SIGNUP-006 Welcome message after creating an account
**Priority:** Medium · **Area:** signup · **Source:** tickets/sign-up.md AC5 + atlas sign-up.md, mismatch row 3
**Preconditions:** The start page is open.

| # | Step | Expected |
|---|---|---|
| 1 | Type reconqa-<random> in «Name», reconqa-<random>@example.test in «Email» and Abc1234! in «Password» | The fields hold the typed values |
| 2 | Click «Create account» | "Welcome, <name>! Your account is ready." shows with the typed name (per ticket, currently fails: the app shows «Thanks, <name>! Your account is ready.», mismatch row 3) |

### TC-SIGNUP-007 An empty name is refused
**Priority:** Medium · **Area:** signup · **Source:** atlas sign-up.md, mismatch row 4
**Preconditions:** The start page is open.

| # | Step | Expected |
|---|---|---|
| 1 | Leave «Name» empty, type reconqa-<random>@example.test in «Email» and Abc1234! in «Password» | The fields hold the typed values |
| 2 | Click «Create account» | «Please enter your name.» shows and the form stays on screen |

### TC-SIGNUP-008 A second account with the same email is refused
**Priority:** High · **Area:** signup · **Source:** atlas sign-up.md (see Also seen)
**Preconditions:** An account exists: on the start page, sign up with name reconqa-<random>, email reconqa-<random>@example.test and password Abc1234!.

| # | Step | Expected |
|---|---|---|
| 1 | Open the start page again and type the same name, email and password | The fields hold the typed values |
| 2 | Click «Create account» | The sign-up is refused and the form stays on screen (assumed: duplicate email; currently fails: the app says the account is ready) |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: at least 8 characters; shorter is refused, naming the limit | The limit is 6: «Your password needs at least 6 characters.»; 6 and 7 characters raise no password message | mismatch | Is the limit 8 or 6? |
| 2 | AC4: plant tips are off until switched on | «Send me plant tips by email» is on when the page opens | mismatch | Should it start off? It opts visitors in to email without their action. |
| 3 | AC5: "Welcome, <name>! Your account is ready." | «Thanks, <name>! Your account is ready.» | mismatch | Which wording is right? |
| 4 | Nothing about an empty name (AC1) | «Please enter your name.» | missing in ticket | Should the ticket say the name is required? |

## Assumptions
- Duplicate email: an email already in use should be refused (TC-SIGNUP-008).

## Also seen
- related to AC5: a second sign-up with an email already in use succeeds. Likely defect (high). Should it be refused, and with what message? (TC-SIGNUP-008)
- An empty email shows the same message as an email without @.

## Not checked, and why
- Other email formats (for example nothing after the @), very long values, a name of only spaces, password of exactly 8 characters on its own (6, 7 and a longer one were tried): not needed to settle the criteria.
- Whether the plant tips choice is stored or any email sent: not visible in the app.

## Test data
- Created: two sign-ups with the email reconqa-a41fff1c@example.test (names reconqa-a41fff1c and reconqa-cbcc19aa), both with plant tips off.
- Deleted: none.
- Left: both accounts (accounts are not deleted).
