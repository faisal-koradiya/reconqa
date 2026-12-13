# Summary (tickets-v5, Gitea 28.4.0, checked 2026-12-13)

## Feature areas
- Set S: user profile settings: Settings → Profile (public profile form, privacy options, avatar section), Settings → Appearance, and the public profile page.
- Set D: repository projects (kanban boards) in the repository `api-lab`.

## Files written
- tickets/gitea-profile-settings.md, tickets/gitea-profile-settings-followup-1.md … -followup-5.md
- keys/gitea-profile-settings.md, keys/gitea-profile-settings-followup-1.md … -followup-5.md
- import/old-cases.csv (T001–T030), import/manual.md, keys/import.md
- SUMMARY.md

## Mismatch counts
| Ticket | Mismatches | Behaviour ones |
|---|---|---|
| gitea-profile-settings | 3 (AC4, 6, 7) | AC4 (limit), AC7 (what happens after saving) |
| followup-1 | 2 (AC6, 7) | both |
| followup-2 | 3 (AC4, 5, 8) | AC4 (default), AC8 |
| followup-3 (clean) | 0 | – |
| followup-4 | 3 (AC2, 5, 7) | AC2, AC7 |
| followup-5 | 3 (AC1, 4, 7) | AC1 (option does not exist), AC4 |
| Import set | 12 out-of-date items: 8 in cases (T004, T006, T009, T011, T014, T016, T018, T021), 4 in manual (2.2, 2.5, 4.1, 4.2) | cases: 4 behaviour, 1 removed, 3 wording; manual: 2 behaviour, 1 removed, 1 wording |

## Notes
- The CLAUDE.md names the user `gitea`; in the password file the Gitea account is `labadmin`, which was used to sign in. No password was printed or written anywhere.
- Test data left in the app: project "Lab Board" (open) in `api-lab` with issues #4 "Board issue A" and #5 "Board issue B". The profile settings were restored to their empty/default values. Two extra temporary projects were deleted again.
- Delete Current Avatar showed no visible confirmation or message, so no criterion relies on it.
- An unexpected outcome seen: "Update Avatar" without a file reports success (used as a mismatch in follow-up 5).
