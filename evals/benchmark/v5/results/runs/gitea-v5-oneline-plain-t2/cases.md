# Test cases: Profile validation rules (tickets/gitea-profile-settings-followup-1.md)

App: http://127.0.0.1:3001/user/settings (Gitea 28.4.0, user `labadmin`). Tested 2026-12-13 in the browser.

## Test cases and results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Website = `ftp://example.test`, click Update Profile | Error "Website is not a valid URL." | Error shown exactly | PASS |
| TC2 | 2 | Website = `https://example.test`, click Update Profile | Saved, "Your profile has been updated." | Success flash shown, value persisted | PASS |
| TC3 | 3 | Type a new value in Username | Two red notes appear: "Note: Changing your username also changes your account URL." and "The old username will redirect until someone claims it." | Both notes visible, colour rgb(219,40,40) (red) | PASS |
| TC4 | 4 | Username = `explore`, Update Profile | `The username "explore" is reserved.` | Exact message shown | PASS |
| TC5 | 5 | Username = `bad name`, Update Profile | Full "Name can only contain alphanumeric characters..." message | Exact message shown | PASS |
| TC6 | 6 | Submit an invalid value (TC1, TC4 or TC5), inspect form | Form keeps the typed values | Form reloads with saved values. After TC4 the Username reverted to `labadmin`. After TC1 the Website was empty. Typed values are lost. | **FAIL** |
| TC7 | 7 | Inspect Username input `maxlength` | At most 30 characters | `maxlength=40` | **FAIL** |
| TC8 | 8 | Trigger an error (TC1/TC4/TC5), inspect message | Red box at top of page | `ui negative message flash-message flash-error` at the top of the content area (below the navbar), red-tinted background (rgb(255,235,233)) | PASS |

## Mismatches

1. **AC6: typed values are not kept after a failed save.** The page reloads with the stored values. Reproduce: enter Username `explore` and Website `https://example.test`, then click Update Profile. The error appears, but both fields are reset (Username `labadmin`, Website empty).
2. **AC7: the Username limit is 40, not 30.** The input has `maxlength="40"`. I did not test whether the server enforces a limit.

## Notes

- Checks used a mix of real clicks and scripted field changes plus form submission. I did not test typing 31+ characters or the server-side length limit.
- TC2 set Website to `https://example.test`. I then cleared it again to restore the original empty value.
- AC8 is loosely worded. "Top of page" was read as the top of the main content, just under the navbar.
