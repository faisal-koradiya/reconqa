# Memos: Set up a webhook

**User story**
As a Memos user, I want to register a webhook URL so that another service is notified when my memos change.

**Where:** Settings → Webhooks

## Acceptance criteria
1. With no webhooks, the Webhooks section shows "No webhooks found." and a "Create" button.
2. "Create" opens a "Create webhook" dialog with "Title *" (placeholder "An easy-to-remember name"), "Payload URL *" (placeholder "https://example.com/postreceive") and a "Signing Secret" note: "A signing secret is generated automatically. You can reveal it after creating."
3. The dialog has an "Events" checklist (Memo created, Memo updated, Memo deleted) and all three are ticked by default.
4. Clicking "Create" with Title and Payload URL empty shows "Please fill all required fields".
5. A Payload URL pointing at a local address such as `http://127.0.0.1:9/hook` is accepted, so webhooks can be tested against a local receiver.
6. A valid public URL creates the webhook and shows "Webhook created. Copy the signing secret now — you can also reveal it later from Edit." with a "Close" button.
7. The list then shows the webhook's title and URL with "Edit" and "Delete" buttons. "Edit" opens "Edit webhook" with the saved Title and Payload URL, the Signing Secret shown as "Configured" with a "Reveal" button, and "Save".
8. "Delete" asks "Are you sure you want to delete webhook `<title>`?" with "This action is irreversible." Confirming removes it and the list shows "No webhooks found." again.
