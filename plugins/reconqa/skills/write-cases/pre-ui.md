# Pre-UI cases (the screen does not exist yet)

Read by write-cases when the run is pre-UI. Same rules as write-cases section 2 (read it there), with these changes:
- The cases file header says `Atlas: none yet` (for example
  `Ticket: tickets/x.md · Atlas: none yet (pre-UI, written <date>)`). Section 1 becomes "Questions":
  gaps and contradictions inside the ticket, manual or decisions, not a comparison with an app.
- Never use «»: there is no screen to copy text from. Exact text the ticket (or an imported manual)
  gives for a label, button or message is written as `‹expected: <text> [src: <ref>]›`, copied
  character for character from that source, e.g.
  `‹expected: This email is already registered. [src: ticket:tickets/x.md#AC8]›`.
  Sources: `ticket:<path>#AC<n>`, `manual:<path>#<section>`, `import:<path>#<case id>`, and
  `similar:<atlas page>#<anchor>` for text borrowed from a similar feature (below). Decisions
  settle intent only and are never the source of screen text.
- **Learn from similar features.** Run
  `node "${CLAUDE_PLUGIN_ROOT}/scripts/kb.mjs" similar --ticket <ticket path> --project .`. It lists
  atlas pages of already built features that share fields or words with the ticket (a new "change
  password" form shares Password and Repeat Password with registration). Read the top one or two.
  For a field or behaviour the ticket names but gives **no exact text for**, and the similar
  feature has the same kind of field, borrow the similar feature's text:
  `‹expected: <text copied from the similar atlas> [src: similar:<page>#M<n>]›` (or `#<screen>`).
  Rules: the ticket always wins (never borrow where the ticket gives its own text; if they differ,
  write a question); borrow only for the same kind of field and rule (a password length message
  for a password field, not for a name field); never borrow behaviour the ticket contradicts.
  List every borrowed item in the Questions section ("Borrowed from <feature>: is it the same
  here?"), and say in the report how many texts were borrowed and from where.
- Text the sources don't give word for word (and no similar feature has) is described without
  quotes ("an error message about the password length").
- Feature decisions and known issues still apply (write-cases section 0 step 5).
- Tell the user these cases must be reconciled with the real screen once it is built:
  `/reconqa:reconcile <cases file>`. Only reconcile turns ‹expected› into «» (the gate asks if
  anything else tries).

