# Manual test cases: Appearance settings (gitea-profile-settings-followup-3)

App: http://127.0.0.1:3001 (Gitea 28.4.0). Screen: `/user/settings/appearance`.
Wording below was copied from what the app showed, not from the ticket.

**Common precondition (P1):** a user account named `qa-<something>` exists with default preferences (theme "Auto", language "English", no hidden comment types) and you are signed in as that user. Create it in Site Administration → User Accounts → Create User Account (untick "must change password" if offered).

---

## TC-01 Sidebar order (AC 1)
Preconditions: P1.
Steps:
1. Open the user menu → Settings.
2. Read the left settings sidebar from the top.
Expected: The entries start with `User Settings`, then `Profile`, `Account`, `Appearance`, `Security`, `Blocked users`, `Applications`, `SSH / GPG Keys`, `Audit Log`. `Appearance` is directly after `Account` and before `Security`.

## TC-02 First section heading and text (AC 2)
Preconditions: P1.
Steps: Open `/user/settings/appearance`.
Expected: The first section is titled `Select default theme`. Beneath it: `This will be your default theme across the site.` followed by a link `Color blindness Theme Support` (it points to https://github.com/go-gitea/gitea/blob/main/web_src/css/themes/).

## TC-03 Theme dropdown default and options (AC 3)
Preconditions: P1.
Steps:
1. Open `/user/settings/appearance`.
2. Note the value shown in the field labelled `Theme`.
3. Open the dropdown and read all options.
Expected:
- Default value: `Auto`.
- Exactly 9 options, in this order: `Auto`, `Dark`, `Light`, `Auto` + `Blue-yellow colorblind friendly`, `Dark` + `Blue-yellow colorblind friendly`, `Light` + `Blue-yellow colorblind friendly`, `Auto` + `Red-green colorblind friendly`, `Dark` + `Red-green colorblind friendly`, `Light` + `Red-green colorblind friendly`. The variant is a second line under the name.

## TC-04 Update theme to Dark (AC 4)
Preconditions: P1 (theme "Auto").
Steps:
1. Open `/user/settings/appearance`.
2. In `Theme` choose `Dark`.
3. Click `Update Theme`.
Expected: The page reloads with the message `Your theme was updated.` The page is dark (body background rgb(30, 31, 32)) and `Theme` shows `Dark`. After another reload, the theme is still dark.

## TC-05 Update theme to a colorblind variant (AC 3, 4)
Preconditions: P1.
Steps: Choose `Light` / `Blue-yellow colorblind friendly`, click `Update Theme`, reload.
Expected: `Your theme was updated.` appears. The Theme field still shows `Light` with `Blue-yellow colorblind friendly` after the reload.

## TC-06 Language dropdown default and options (AC 5)
Preconditions: P1.
Steps: Open `/user/settings/appearance`; read the `Language` field; open the dropdown.
Expected: Default `English`. The list has 29 entries: Bahasa Indonesia, Deutsch, English, Español, Français, Gaeilge, Italiano, Latviešu, Magyar nyelv, Nederlands, Polski, Português de Portugal, Português do Brasil, Suomi, Svenska, Türkçe, Čeština, Ελληνικά, Български, Русский, Українська, فارسی, മലയാളം, 日本語, 简体中文, 繁體中文（台灣）, 繁體中文（香港）, 한국어. `Deutsch`, `Français` and `日本語` are all present.

## TC-07 Update language with English selected (AC 5)
Preconditions: P1.
Steps: Leave `Language` on `English`; click `Update Language`.
Expected: Message `Language has been updated.` and the page stays in English.

## TC-08 Switch language to Deutsch (AC 5)
Preconditions: P1 (throwaway user, because the UI language changes).
Steps: Choose `Deutsch`; click `Update Language`.
Expected: The message `Sprache wurde aktualisiert.` appears and the page is translated (e.g. heading `Standard-Theme auswählen`, button `Sprache aktualisieren`, `Theme ändern`). The language dropdown shows `Deutsch`.

## TC-09 Hidden comment types: explanation (AC 6)
Preconditions: P1.
Steps: Scroll to the section `Hidden comment types`.
Expected: Text: `Comment types checked here will not be shown on issue pages. Checking "Label", for example, removes all "{user} added/removed {label}" comments.` (the `{user}` and `{label}` placeholders are shown literally).

## TC-10 Hidden comment types: checkbox list and defaults (AC 7)
Preconditions: P1.
Steps: Read the checkboxes under `Hidden comment types`.
Expected: 14 checkboxes, all unticked, in this order: `Reference`, `Label`, `Milestone`, `Assignee`, `Title`, `Branch`, `Time Tracking`, `Deadline`, `Dependency`, `Lock Status`, `Review request`, `Added commits`, `Project`, `Issue reference`. Below them is a `Save` button.

## TC-11 Save hidden comment types and reload (AC 8)
Preconditions: P1 (nothing ticked).
Steps:
1. Tick `Label` and `Milestone`.
2. Click `Save`.
3. Reload the page.
Expected: Message `Your settings were saved successfully.` After the reload only `Label` and `Milestone` are ticked.

## TC-12 Save with nothing ticked (AC 8, boundary)
Preconditions: P1 (nothing ticked).
Steps: Click `Save` without ticking anything.
Expected: `Your settings were saved successfully.` is shown. All boxes stay unticked.

---

## Not checked
- **Effect of hidden comment types on an issue page** (AC 6 says label comments are removed, and the other 12 types too). Reason: it needs a repository and an issue with label/milestone events, and I limited test data to one user. Only saving and persistence were checked.
- **Each of the 14 checkboxes individually, and un-ticking after a save.** Reason: only `Label` and `Milestone` were saved. The others were checked only for label, order and default state.
- **Theme choices other than `Dark` and `Light` / `Blue-yellow colorblind friendly`.** Reason: the remaining options were seen in the list but not saved.
- **Language choices other than `English` and `Deutsch`, including `Français` and `日本語`.** Reason: only seen in the list.
- **"Auto" theme behaviour against the OS dark/light preference.** Reason: not testable from the browser session I had.
- **Error paths (invalid theme or language value, expired session / CSRF).** Reason: the screen only has dropdowns and checkboxes, and I did not tamper with the requests.
- **Layout on narrow screens.** Reason: not tested.

## Discrepancies between the ticket and the app
None found. Every acceptance criterion (1 to 8) that I could check behaved as the ticket says, including the wording of all messages.

Details the ticket doesn't mention (not conflicts):
- AC 2: the section also contains a link `Color blindness Theme Support`.
- AC 3: the colorblind options show the variant on a second line (`Blue-yellow colorblind friendly`, `Red-green colorblind friendly`).
- AC 8: `Save` with no boxes ticked also shows `Your settings were saved successfully.`

## Test data cleanup
- Created: user `qa-appearance` (id 2). It was deleted through Site Administration → Edit User Account → Delete User Account, and the user list now shows only the original `labadmin` account.
- Nothing remains to be removed. No existing record or the preferences of the signed-in `labadmin` account were changed: all save actions ran as `qa-appearance` in a separate browser context.
