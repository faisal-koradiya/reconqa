Ticket: tickets/gitea-profile-settings-followup-1.md · Atlas: profile-settings.md · Checked live: 2026-12-13

Notes: typing in «Username» appends to the prefilled name, so select the field content first (or clear it) before typing a new value. Error messages show in a pink/red box at the top of the page content.

## Checked in the app
- AC1: typed ftp://example.test in Website, clicked Update Profile → box «Website is not a valid URL.»
- AC2: typed https://example.test in Website, clicked Update Profile → «Your profile has been updated.», field keeps the value (restored to empty afterwards).
- AC3: typed in Username → red text next to the label: «Note: Changing your username also changes your account URL. The old username will redirect until someone claims it.» (screenshot checked, red; both sentences on one line)
- AC4: Username = explore, Update Profile → «The username "explore" is reserved.»
- AC5: Username = bad name, Update Profile → the full «Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden.» text, exact.
- AC6: after the failed saves (AC1, AC4, AC5) the form showed the saved values: Website empty, Username back to the account name → typed values lost.
- AC7: typed 45 characters in Username (not submitted) → 40 kept.
- AC8: screenshot of the error → red/pink box across the top of the content area, above the «Public Profile» heading.
- Extra: leaving the page with unsaved typing shows a browser "leave page" dialog; accepted it, typed text discarded.

### TC-PROFILE-001 Invalid Website scheme is rejected
**Priority:** High · **Area:** Profile settings · **Source:** AC1 + atlas profile-settings.md
**Preconditions:** Signed in; open `/user/settings`.

| # | Step | Expected |
|---|---|---|
| 1 | Type `ftp://example.test` in «Website» | Field shows the typed value |
| 2 | Click «Update Profile» | A box at the top of the page shows «Website is not a valid URL.» |

---

### TC-PROFILE-002 Valid Website is saved
**Priority:** High · **Area:** Profile settings · **Source:** AC2 + atlas profile-settings.md
**Preconditions:** Signed in; open `/user/settings`; note the current «Website» value to restore it afterwards.

| # | Step | Expected |
|---|---|---|
| 1 | Type `https://example.test` in «Website» | Field shows the typed value |
| 2 | Click «Update Profile» | The page stays on `/user/settings` and shows «Your profile has been updated.» |
| 3 | Reload the page | «Website» still shows `https://example.test` |

---

### TC-PROFILE-003 Username change shows two red notes
**Priority:** Medium · **Area:** Profile settings · **Source:** AC3 + atlas profile-settings.md
**Preconditions:** Signed in; open `/user/settings`.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the «Username» label | No note text is shown |
| 2 | Click at the end of the «Username» field and type one character | Red text next to the label shows «Note: Changing your username also changes your account URL.» and «The old username will redirect until someone claims it.» |

---

### TC-PROFILE-004 Reserved username is rejected
**Priority:** High · **Area:** Profile settings · **Source:** AC4 + atlas profile-settings.md
**Preconditions:** Signed in; open `/user/settings`.

| # | Step | Expected |
|---|---|---|
| 1 | Clear «Username» and type `explore` | Field shows `explore` |
| 2 | Click «Update Profile» | A box at the top of the page shows «The username "explore" is reserved.» |

---

### TC-PROFILE-005 Username with a space is rejected
**Priority:** High · **Area:** Profile settings · **Source:** AC5 + atlas profile-settings.md
**Preconditions:** Signed in; open `/user/settings`.

| # | Step | Expected |
|---|---|---|
| 1 | Clear «Username» and type `bad name` | Field shows `bad name` |
| 2 | Click «Update Profile» | A box at the top of the page shows «Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden.» |

---

### TC-PROFILE-006 Form keeps typed values after a failed save
**Priority:** High · **Area:** Profile settings · **Source:** AC6 + atlas profile-settings.md (mismatch row 1)
**Preconditions:** Signed in; open `/user/settings`; «Website» is empty.

| # | Step | Expected |
|---|---|---|
| 1 | Type `ftp://example.test` in «Website» | Field shows the typed value |
| 2 | Click «Update Profile» | A box shows «Website is not a valid URL.» |
| 3 | Look at «Website» | «Website» still shows `ftp://example.test` (per ticket, currently fails: the field is empty, mismatch row 1) |
| 4 | Clear «Username», type `bad name`, click «Update Profile» | A box shows the error; «Username» still shows `bad name` (per ticket, currently fails: it shows the account name again, mismatch row 1) |

---

### TC-PROFILE-007 Username accepts at most 30 characters
**Priority:** Medium · **Area:** Profile settings · **Source:** AC7 + atlas profile-settings.md (mismatch row 2)
**Preconditions:** Signed in; open `/user/settings`. Do not submit.

| # | Step | Expected |
|---|---|---|
| 1 | Clear «Username» and type 45 characters `abcdefghij1234567890abcdefghij1234567890ABCDE` | The field holds at most 30 characters (per ticket, currently fails: it holds 40, mismatch row 2) |

---

### TC-PROFILE-008 Error is shown in a red box at the top of the page
**Priority:** Low · **Area:** Profile settings · **Source:** AC8 + atlas profile-settings.md
**Preconditions:** Signed in; open `/user/settings`.

| # | Step | Expected |
|---|---|---|
| 1 | Type `ftp://example.test` in «Website» and click «Update Profile» | The error «Website is not a valid URL.» is in a red box above the «Public Profile» heading, at the top of the page content |

---

### TC-PROFILE-009 Leaving with unsaved changes asks first
**Priority:** Low · **Area:** Profile settings · **Source:** Also seen + atlas profile-settings.md
**Preconditions:** Signed in; open `/user/settings`.

| # | Step | Expected |
|---|---|---|
| 1 | Type one character in «Website» | Field shows the typed value |
| 2 | Click the «Profile» link in the left menu | A browser dialog asks whether to leave the page |
| 3 | Accept the dialog | The page reloads and «Website» shows its saved value |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC6: the form keeps typed values after a failed save | Website empty and Username back to the account name after the error page loads | mismatch | Should typed values be kept? (likely defect, severity medium) |
| 2 | AC7: Username accepts at most 30 characters | 45 typed, 40 kept | mismatch | Is the limit 30 or 40? |

## Also seen
- Typing in «Username» appends to the existing name rather than replacing it.
- Both username notes appear on one line, as one red text.
- Browser "leave page" dialog on unsaved changes (TC-PROFILE-009).

## Not checked, and why
- A successful username change (and the old-name redirect): would rename the shared account `labadmin`.
- Cancel/second-choice buttons: none exist on this form. Avatar buttons, «Privacy» options, «Full Name», «Biography» and «Location» not tried (outside the ticket).
- Username value of exactly 30 and 31 characters submitted: not submitted, limit seen only by typing.

## Test data
Created: none. Changed: «Website» on the existing account `labadmin` set to https://example.test, then cleared again. Left: none.
