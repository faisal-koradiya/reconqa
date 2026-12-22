<!-- file: qa/cases/vikunja-kanban-buckets-followup-5.md -->
Ticket: tickets/vikunja-kanban-buckets-followup-5.md · Atlas: kanban-board.md · Checked live: 2026-12-21

Notes: the Overview section heading is written «Last viewed» in the app; the ticket writes "Last Viewed" (same thing). The greeting reads "Good <time of day>, <name>"; the time-of-day word changes, so cases check only the name part.

## Checked in the app
- AC1: opened Settings → General, read the options of «Default view» → «First View», «List», «Gantt», «Table», «Kanban».
- AC2: saved «Kanban» as «Default view», created a project, then opened /projects/2 without a view → redirected to /projects/2/8, the Kanban board.
- AC3: typed a name, saved, then cleared «My Name» and clicked «Save» → message «The settings were successfully updated.», no error; the name was emptied (top bar shows the log-in name), the old name was not kept.
- AC4: with a name saved, top bar menu and greeting showed the name. With the name empty both showed the log-in name (labuser), not an email address.
- AC5: with «Show last viewed projects on the overview page» ticked the Overview showed the «Last viewed» section; after unticking and saving it was gone.
- AC6: put task #1 in «To-Do» (default), marked «Doing» as «Default bucket» (message «The default bucket has been saved successfully.»); task #1 stayed in «To-Do».
- AC7: added a task in the List view with «Doing» as default → it appeared in «Doing»; «Done» stayed empty.
- AC8: compared every field of the page before and after saving; only the edited ones changed.

### TC-SET-001 Default view offers all five choices
**Priority:** Low · **Area:** Settings · **Source:** AC1 + atlas kanban-board.md
**Preconditions:** Logged in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → General (/user/settings/general) and open the «Default view» select | The options are «First View», «List», «Gantt», «Table», «Kanban» |

---

### TC-SET-002 Kanban as default view opens the board from the project address
**Priority:** High · **Area:** Settings · **Source:** AC2 + atlas kanban-board.md
**Preconditions:** Logged in; a project created for this case at /projects/new with a name from test-data.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings/general, choose «Kanban» in «Default view», click «Save» | The message «The settings were successfully updated.» shows |
| 2 | Open the project's address without a view (/projects/<id>) | The browser goes to the project's Kanban board and the buckets «To-Do», «Doing», «Done» show |

---

### TC-SET-003 Empty name is refused and the old name kept
**Priority:** High · **Area:** Settings · **Source:** AC3 + atlas kanban-board.md, mismatch row 1
**Preconditions:** Logged in; in /user/settings/general type a test-data name in «My Name» and click «Save».

| # | Step | Expected |
|---|---|---|
| 1 | Clear the «My Name» field and click «Save» | An error message shows (per ticket, currently fails: the app shows «The settings were successfully updated.», mismatch row 1) |
| 2 | Reload the page | The «My Name» field holds the test-data name again (per ticket, currently fails: the field is empty, mismatch row 1) |

---

### TC-SET-004 Saved name shows in the greeting and the user menu
**Priority:** Medium · **Area:** Settings · **Source:** AC4 + atlas kanban-board.md
**Preconditions:** Logged in.

| # | Step | Expected |
|---|---|---|
| 1 | Type a test-data name in «My Name» and click «Save» | The user menu button in the top bar shows the name |
| 2 | Open the Overview (/) | The greeting contains the name |

---

### TC-SET-005 Empty name shows the email address
**Priority:** Medium · **Area:** Settings · **Source:** AC4 + atlas kanban-board.md, mismatch row 2
**Preconditions:** Logged in; «My Name» cleared and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Look at the user menu button in the top bar | It shows the account's email address (per ticket, currently fails: it shows the log-in name, mismatch row 2) |
| 2 | Open the Overview (/) | The greeting contains the email address (per ticket, currently fails: it contains the log-in name, mismatch row 2) |

---

### TC-SET-006 Unticking last viewed removes the section
**Priority:** Medium · **Area:** Settings · **Source:** AC5 + atlas kanban-board.md
**Preconditions:** Logged in; a project created for this case and opened once, so the Overview shows the «Last viewed» section.

| # | Step | Expected |
|---|---|---|
| 1 | Open /user/settings/general, untick «Show last viewed projects on the overview page», click «Save» | The message «The settings were successfully updated.» shows |
| 2 | Open the Overview (/) | The «Last viewed» section is not shown |

---

### TC-SET-007 Existing tasks stay when the default bucket changes
**Priority:** High · **Area:** Kanban · **Source:** AC6 + atlas kanban-board.md
**Preconditions:** A new project created for this case, opened on the Kanban tab; one task added in the List view with the field «Add a task…» (it lands in «To-Do»).

| # | Step | Expected |
|---|---|---|
| 1 | On the Kanban tab open «Bucket options» of «Doing» and click «Default bucket» | The message «The default bucket has been saved successfully.» shows |
| 2 | Reload the Kanban tab | The earlier task is still in «To-Do»; «Doing» has no tasks |

---

### TC-SET-008 List-view task goes to the default bucket, not Done
**Priority:** High · **Area:** Kanban · **Source:** AC7 + atlas kanban-board.md
**Preconditions:** A new project created for this case; «Doing» marked as «Default bucket» (not «Done»).

| # | Step | Expected |
|---|---|---|
| 1 | Open the List view and add a task in the field «Add a task…» | The task shows in the list |
| 2 | Open the Kanban tab | The task is in «Doing»; «Done» and «To-Do» have no tasks |

---

### TC-SET-009 Saving keeps the other settings
**Priority:** Medium · **Area:** Settings · **Source:** AC8 + atlas kanban-board.md
**Preconditions:** Logged in; note the values of all fields on /user/settings/general.

| # | Step | Expected |
|---|---|---|
| 1 | Change only «Default view» to «List» and click «Save» | The message «The settings were successfully updated.» shows |
| 2 | Reload the page and compare every other field with the noted values | All other fields hold the noted values; «Default view» shows «List» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: saving with «My Name» empty shows an error and keeps the old name | No error; «The settings were successfully updated.»; the name is emptied | mismatch | Is an empty name meant to be allowed? |
| 2 | AC4: with an empty name the greeting and user menu show the email address | They show the log-in name (labuser) | mismatch | Should the fallback be the email or the log-in name? |

## Answered by a team file
- AC6: answers.md, "Tasks that are already on the board stay in their buckets when the default bucket is changed; only tasks added afterwards go to the new default bucket." The app does this.
- AC7: answers.md, "The Done bucket is not used for new tasks unless it is also the default bucket." The app does this.

## Also seen
- The Overview section heading is «Last viewed», not "Last Viewed".
- With «Kanban» as default view, a newly created project opens on its Kanban board instead of the List view.

## Not checked, and why
- AC4: the account's email address was not read anywhere in the app, so it is not shown above; the fallback is compared by type only.
- Default view options «List», «Gantt», «Table» and «First View» as saved values: not tried.
- Other settings on the page (language, time zone, privacy) were saved unchanged only.

## Test data
- Created: project reconqa-4bf6185f, tasks reconqa-3b3ff831 and reconqa-d4aa4a3b; deleted (project moved to the trash with its tasks).
- Settings restored: «Default view» back to «First View», last-viewed box ticked again; «My Name» left empty as it was at the start.
