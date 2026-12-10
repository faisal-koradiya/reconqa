# V4-I scoring by hand (10 Dec 2026)
Claims extracted per report by Sonnet and Opus (in-v4i, judged-v4i-*); the two agree on every run. Matched to tickets-v4/keys/import.md.
Key: 10 out-of-date items: WIKI-001, 004, 008, 011, 013, 014; manual §3 Sidebar name, §4 sort order, §5 old address after rename, §6 Enable Wiki label/default (one item).

| Run | Out of date found | Missed | False conflicts (items that hold, reported as out of date) |
|---|---|---|---|
| careful r1 | 10/10 | - | 1: §2 spaces → hyphens (the report found titles with a hyphen and a space get an odd address; the key says the rule holds) |
| careful r2 | 10/10 | - | 0 |
| careful r3 | 10/10 | - | 0 |
| ReconQA r1 | 5/10 | WIKI-004, 008, 013; §4, §5 | 4: WIKI-006, WIKI-015, §2 hyphens, §5 back to start page after delete |
| ReconQA r2 | 7/10 | WIKI-004; §4, §5 | 3: §2 duplicate-title message, §2 "edited this page" header, §6 "Danger Zone" capitalisation |
| ReconQA r3 | 7/10 | WIKI-004; §4, §5 | 2: WIKI-006, §2 page address |
| ReconQA first try r1 (no approver) | 0/10 | no report | 0 |
| ReconQA first try r2 (no approver) | 6/10 | WIKI-004, 013; §4, §5 | 2: WIKI-006, §2 hyphens |
| ReconQA first try r3 (no approver) | 0/10 | no report | 0 |

Totals (scored runs): careful 30/30 found, 1 false conflict; ReconQA 19/30 found, 9 false conflicts.
