# Key: memos-write-memo (Memos 26.11.3). Checked against the 26.11.3 source (EditorToolbar.tsx, en.json) before any run.

| AC | Ticket says | App | Label |
|---|---|---|---|
| 1 | "Any thoughts..." | editor.any-thoughts | match |
| 2 | "Save" button | editor.save "Save" | match |
| 3 | disabled + hint "Write something first" | disabled; hint from editor.validation (e.g. "Content, attachment, or file required" / "Cannot save") | **mismatch** |
| 4 | Private, Protected, Public | menu "Who can see this?": «Only me», «Signed-in users», «Everyone» (Private/Protected/Public appear only as badges) | **mismatch** (corrected) |
| 5 | Protected = "Anyone with the link" | "Anyone signed in" | **mismatch** |
| 6 | Public = "Anyone, even signed out" | the option reads «Everyone»; that text is not shown | **mismatch** (corrected) |
| 7 | "No memos yet" | memo.no-memos-yet | match |

**Correction after the runs.** We first labelled AC4 and AC6 as matches, from `memo.visibility.*` in en.json. All 12 runs (both arms) saw a different menu in the app, as quoted above. Our key was wrong; it is corrected and the change is reported in the README.
