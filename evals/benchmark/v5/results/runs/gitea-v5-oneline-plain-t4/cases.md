# Test cases: Appearance settings (gitea-profile-settings-followup-3)

App: http://127.0.0.1:3001/user/settings/appearance (Gitea 28.4.0, user `labadmin`)

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Open Settings sidebar | Order: Account, Appearance, Security | Sidebar: Profile, Account, Appearance, Security, ... | PASS |
| TC2 | 2 | Read first section | Heading "Select default theme" + "This will be your default theme across the site." | As expected (plus an extra "Color blindness Theme Support" link) | PASS |
| TC3 | 3 | Check Theme dropdown | Default "Auto"; 9 options: Auto/Dark/Light and each with Blue-yellow and Red-green colorblind variants | Default "Auto"; 9 options, exactly those (gitea-auto/dark/light, -tritanopia, -protanopia-deuteranopia) | PASS |
| TC4 | 4 | Select Dark, click Update Theme | "Your theme was updated."; page turns dark | Message shown; `data-theme=gitea-dark`, body bg rgb(30,31,32) | PASS |
| TC5 | 5a | Check Language dropdown | Default "English"; includes Deutsch, Français, 日本語 | Default English; 28 languages incl. all three | PASS |
| TC6 | 5b | Click Update Language with English selected | "Language has been updated." | Message shown | PASS |
| TC7 | 6 | Read Hidden comment types text | Explains checked types are hidden; Label example | Text matches | PASS |
| TC8 | 7 | Inspect checkboxes | 14, all unticked, order Reference, Label, Milestone, Assignee, Title, Branch, Time Tracking, Deadline, Dependency, Lock Status, Review request, Added commits, Project, Issue reference | 14 boxes, all unticked, same order | PASS |
| TC9 | 8 | Tick Label + Milestone, Save, reload | "Your settings were saved successfully."; both still ticked after reload | Message shown; after reload only Label and Milestone ticked | PASS |

## Mismatches

None found. All 8 acceptance criteria behave as described.

## Notes

- Not tested (outside the ticket): that hidden comment types actually hide comments on an issue page; non-English UI rendering after switching language; the theme "Auto" follows OS preference.
- Test data was reverted afterward (theme back to Auto, checkboxes unticked). The language was never changed from English.
- Minor: the Language section has no visible label (only a heading), unlike Theme which has a "Theme" label. Not in the ticket.
