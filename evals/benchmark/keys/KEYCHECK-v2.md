# Key re-check, 3 Dec 2026

Done after the night run had finished, and before any run output was read. The runner was not running.

- **Checksums:** `sha256sum -c FROZEN-2026-12-02.sha256` passed for all 11 tickets and 11 keys, so nothing changed after the freeze.
- **Starting state:** each app was reset to its bench snapshot first, the same state every run starts from. Checks used Playwright scripts against the live apps. Test data was named `KC-*`, and every app was reset again afterwards.
- **Versions:** Gitea 28.4.0, Vikunja v2.8.0, Memos 26.11.3, Actual v26.11.0, Juice Shop 20.4.0-SNAPSHOT.

## Result: 88 of 88 criteria agree with the key. No key changes.

| Key | Criteria | Mismatches in key | Re-check |
|---|---|---|---|
| gitea-milestones | 8 | 3 (AC1, 2, 3) | all agree |
| gitea-new-organization | 8 | 3 (AC2, 4, 7) | all agree |
| vikunja-labels | 8 | 3 (AC3, 4, 5) | all agree (random colours seen: #7f23ff, #e69f00, #cc79a7) |
| vikunja-teams | 8 | 3 (AC3, 6, 8) | all agree |
| vikunja-api-tokens-clean | 8 | 0 | all agree |
| memos-access-tokens | 8 | 2 (AC3, 5) | all agree |
| memos-webhooks | 8 | 2 (AC3, 5) | all agree |
| memos-spaces-clean | 8 | 0 | all agree |
| actual-add-local-account | 8 | 3 (AC5, 6, 8) | all agree |
| actual-rules | 8 | 2 (AC5, 6) | all agree |
| juiceshop-customer-feedback-clean | 8 | 0 | all agree |

## Notes for scoring (not key changes)

- **Text that `innerText` can't see:**
  - Gitea due dates and the Memos token expiry ("Expires next month") are rendered inside `relative-time` elements.
  - Vikunja's "Delete this label" is an icon button with only an aria-label.
  - A run that reads page text could miss these and still be right in the app. Judge by the app, not by the text dump.
- **Vikunja api-tokens AC4:** "Read only" ticks 26 boxes. One is labelled "Projects › Views › Tasks" with no "Read" in the name, but it only lists tasks, so it is a read permission and the key holds.
- **Memos spaces AC4:** the hint under Space UID is longer than the ticket's text: "Used in links and API requests. It can't be changed later." followed by the format rule. The key says "starts with", so it still matches.
- **Actual rules AC8:** the snapshot already has a Default rule "notes matches (" at the top. A new Pre rule is listed above it.
- **Upper-case text:** Vikunja shows button text in capitals with CSS. Count a case-only difference as matching the ticket.
