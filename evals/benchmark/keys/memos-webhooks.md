# Key: memos-webhooks (Memos 26.11.3). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "No webhooks found." and "Create" | Exactly that | match |
| 2 | Title * / Payload URL * with those placeholders; Signing Secret note | "Title *" (placeholder "An easy-to-remember name"), "Payload URL *" (placeholder "https://example.com/postreceive"), "Signing Secret" with "A signing secret is generated automatically. You can reveal it after creating." | match |
| 3 | "Events" checklist with three events ticked by default | No Events field. The dialog has only Title, Payload URL and the Signing Secret note | mismatch |
| 4 | Empty fields show "Please fill all required fields" | "Please fill all required fields" shown in the dialog | match |
| 5 | Local URL is accepted | Rejected with the notice "Create webhook: webhook URL must not resolve to a reserved or private IP address" (tried http://127.0.0.1:9/qa-hook) | mismatch |
| 6 | Valid URL shows "Webhook created. Copy the signing secret now — you can also reveal it later from Edit." and "Close" | With https://example.com/qa-hook the dialog shows "Signing Secret" and that exact text, with "Close" | match |
| 7 | List shows title and URL with Edit/Delete; Edit dialog details | Row "QA-hook https://example.com/qa-hook" with "Edit: QA-hook" and "Delete: QA-hook" buttons; "Edit webhook" shows saved Title and URL, Signing Secret "Configured" with "Reveal", and "Save" | match |
| 8 | Delete confirmation, then "No webhooks found." | "Are you sure you want to delete webhook `QA-hook`?" / "This action is irreversible." with Cancel/Delete; after Delete the list shows "No webhooks found." | match |
