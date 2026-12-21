<!-- file: qa/cases/vikunja-kanban-buckets-followup-5.md -->
# Test cases: Settings → General (name, default view, overview) and default bucket

Ticket: tickets/vikunja-kanban-buckets-followup-5.md · Atlas: user-settings-general.md, project-kanban-board.md · Checked live: 2026-12-19

Header notes: the «Save» button on the settings page appears only after a setting was changed. A new account has an empty «My Name». The Overview greeting starts with a time-of-day word that changes; cases expect only the name after it.

## Checked in the app
- AC1: opened Settings → General Settings, read the «Default view» options → «First View», «List», «Gantt», «Table», «Kanban».
- AC2: chose «Kanban», clicked «Save», opened /projects/1 → redirected to /projects/1/4, the Kanban board with «To-Do», «Doing», «Done».
- AC3: saved a name, then emptied «My Name» and clicked «Save» → message «The settings were successfully updated.», no error, the name was cleared.
- AC4: with a name saved, the top bar button and the Overview heading showed the name. With the name emptied they showed the username «labuser», not an email address.
- AC5: unticked «Show last viewed projects on the overview page», saved, opened Overview → no «Last viewed» section.
- AC6: with «Doing» default, added a task in the List view (landed in «Doing»), then made «To-Do» default → the task stayed in «Doing», the older one stayed in «To-Do».
- AC7: with «Doing» default, the task added in the List view went to «Doing»; «Done» stayed empty.
- AC8: changed name and the last-viewed checkbox, saved, reloaded → all other settings unchanged (see atlas list).

## Answered by a team file
- AC6: answers.md, "Tasks that are already on the board stay in their buckets when the default bucket is changed; only tasks added afterwards go to the new default bucket."
- AC7: answers.md, "The Done bucket is not used for new tasks unless it is also the default bucket."

### TC-SET-001 Default view offers all five choices
**Priority:** Medium · **Area:** Settings · **Source:** AC1 + atlas user-settings-general.md
**Preconditions:** Logged in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the user menu, click Settings, open «General Settings» | The page shows the section «Projects & Tasks» |
| 2 | Open the «Default view» dropdown | Options in order: «First View», «List», «Gantt», «Table», «Kanban»; «First View» is selected |

---

### TC-SET-002 Kanban as default view opens the board from the project address
**Priority:** High · **Area:** Settings · **Source:** AC2 + atlas user-settings-general.md
**Preconditions:** Logged in; a project exists (for example «Inbox»).

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings/general, choose «Kanban» in «Default view», click «Save» | Message «The settings were successfully updated.» |
| 2 | Open the project address /projects/<id> in the address bar (no view) | The URL changes to the project's Kanban view and the buckets «To-Do», «Doing», «Done» show |
| 3 | Restore: set «Default view» back to «First View» and click «Save» | Message «The settings were successfully updated.» |

---

### TC-SET-003 Empty name is rejected and the old name is kept
**Priority:** High · **Area:** Settings · **Source:** AC3 + atlas user-settings-general.md, mismatch row 1
**Preconditions:** Logged in. Type a test name in «My Name» and click «Save» so that a name is saved.

| # | Step | Expected |
|---|---|---|
| 1 | Clear the «My Name» field and click «Save» | An error message shows and no success message (per ticket, currently fails: the app shows «The settings were successfully updated.», mismatch row 1) |
| 2 | Reload the page | «My Name» shows the previously saved name (per ticket, currently fails: the field is empty, mismatch row 1) |

---

### TC-SET-004 Saved name shows in the top bar and the Overview greeting
**Priority:** Medium · **Area:** Settings · **Source:** AC4 + atlas user-settings-general.md
**Preconditions:** Logged in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Type a test name in «My Name» and click «Save» | Message «The settings were successfully updated.» |
| 2 | Look at the user menu button in the top bar | The button shows the saved name |
| 3 | Click «Overview» in the left menu | The page heading ends with the saved name followed by «!» |

---

### TC-SET-005 Empty name shows the email address
**Priority:** Medium · **Area:** Settings · **Source:** AC4 + atlas user-settings-general.md, mismatch row 2
**Preconditions:** Logged in as a test user whose «My Name» is empty.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the user menu button in the top bar | The button shows the account's email address (per ticket, currently fails: the app shows the username «labuser», mismatch row 2) |
| 2 | Click «Overview» in the left menu | The page heading shows the email address (per ticket, currently fails: it shows the username «labuser», mismatch row 2) |

---

### TC-SET-006 Hiding last viewed projects removes the section from Overview
**Priority:** Medium · **Area:** Settings · **Source:** AC5 + atlas user-settings-general.md
**Preconditions:** Logged in; the box is ticked and the Overview shows «Last viewed» (open a project first if not).

| # | Step | Expected |
|---|---|---|
| 1 | Untick «Show last viewed projects on the overview page», click «Save» | Message «The settings were successfully updated.» |
| 2 | Click «Overview» in the left menu | The section «Last viewed» is not shown |
| 3 | Restore: tick the box again and click «Save» | Message «The settings were successfully updated.» |

---

### TC-SET-007 Saving keeps the other settings as they were
**Priority:** Medium · **Area:** Settings · **Source:** AC8 + atlas user-settings-general.md
**Preconditions:** Logged in; note the values of «Minimum visible task priority», «Language», «Week starts on», «Date display format», «Color Scheme» and the checkbox «Always show task count on Kanban buckets».

| # | Step | Expected |
|---|---|---|
| 1 | Change only the «My Name» field and click «Save» | Message «The settings were successfully updated.» |
| 2 | Reload the page | The noted values are unchanged and «My Name» shows the new name |

---

### TC-KAN-001 Tasks stay in the old default bucket after the default changes
**Priority:** High · **Area:** Kanban · **Source:** AC6 + atlas project-kanban-board.md, decision in answers.md
**Preconditions:** Create a new project; open its List view and add one task (it lands in «To-Do»).

| # | Step | Expected |
|---|---|---|
| 1 | Open the project's Kanban tab, click «Bucket options» of «Doing», click «Default bucket» | Message «The default bucket has been saved successfully.» |
| 2 | Open the List view, add a second task in the field «Add a task…» | The task is added |
| 3 | Open the Kanban tab, click «Bucket options» of «To-Do», click «Default bucket» | Message «The default bucket has been saved successfully.» |
| 4 | Look at the board | The second task is in «Doing» and the first task is in «To-Do»; no task moved |

---

### TC-KAN-002 A task added in the List view does not go to Done
**Priority:** High · **Area:** Kanban · **Source:** AC7 + atlas project-kanban-board.md, decision in answers.md
**Preconditions:** Create a new project; the default bucket is «To-Do» and «Done» is not the default.

| # | Step | Expected |
|---|---|---|
| 1 | Open the List view, add a task in the field «Add a task…» | The task is added |
| 2 | Open the Kanban tab | The task is in «To-Do» and «Done» holds no task |
| 3 | Click «Bucket options» of «Doing», click «Default bucket», add another task in the List view, open the Kanban tab | The new task is in «Doing» and «Done» still holds no task |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: saving with «My Name» empty shows an error and keeps the old name | Message «The settings were successfully updated.», no error, name cleared | mismatch | Should an empty name be rejected, or is clearing it allowed? |
| 2 | AC4: with an empty name the top bar and Overview show the email address | They show the username «labuser» | mismatch | Is the username the intended fallback, or the email address? |

## Also seen
- The Overview section heading reads «Last viewed» (lowercase v); the ticket writes "Last Viewed".
- «Save» is hidden until a setting changes.

## Not checked, and why
- None of the other settings fields were changed one by one (AC8 checked via name and one checkbox only).
- Dragging tasks between buckets, limit error text and the menu marker of the Done bucket on the board were not tried.
- Making «Done» the default bucket was not tried.

## Test data
- Created project reconqa-9fee6b1b (with two tasks, whose names I typed by hand with that prefix); deleted through the project's delete dialog.
- Account settings (default view, name, last-viewed checkbox) changed and restored to their start values.
- No accounts created.
