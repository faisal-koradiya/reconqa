# Tracker adapter: Jira (Atlassian's MCP server)

> **Not yet tried on a real Jira site.** The tool names and inputs come from Atlassian's own connector, and
> automated tests cover every safety check. Please open an issue if something doesn't work on your site.

ReconQA files bugs to Jira through Atlassian's own MCP server. Connect it once, in one of two ways:

- **You already use the Atlassian connector in Claude:** nothing to install. Run `/mcp` to see its name. For the
  connector from claude.ai, the prefix below is usually `mcp__claude_ai_Atlassian_MCP__`.
- **Otherwise**, add it here (it opens a browser to log in with your own account):

      claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp

(The older address that ends in `/v1/mcp` stops working on 1 March 2027.) Atlassian's price page lists its MCP
server for paid Jira plans; the free plan may not include it.

Then set in `.reconqa/kit.yml`:

    capabilities:
      tracker:
        tool: jira
        server_prefix: mcp__atlassian__   # the prefix your install uses (mcp__<name you chose>__)
        project: QA                       # the Jira project key; writes to any other project are denied
        site: yourteam.atlassian.net      # your Atlassian site (or its cloudId); other sites are denied
    tracker_policy:
      filing: file-after-approval         # default draft-only: nothing is ever filed

Use a test project (or a project your lead agreed to) while you try it.

## What the write gate does (tool map: `jira.json`)

- Reads (`getJiraIssue`, `searchJiraIssuesUsingJql`, issue types, fields) pass.
- **Creating an issue or a comment is asked every time, with the payload shown.** It is denied when
  `filing: draft-only`, when the site is not `site`, when the project is not `project` (a create's `projectKey`, or the prefix
  of an issue key like `QA-12`), when only a numeric issue id is given (it can't be checked), when
  an assignee is set (also through the extra `fields`) and `tracker_policy.assignee` is not `allowed`, when the text holds a token or
  a real person's email, or when the same payload was already sent.
- Transitions (moving or closing an issue), worklogs, issue links and Atlassian's generic
  "execute" tools are denied, like deletes.
- Confluence and any other tool on this server are denied. Jira tools on a **second** Atlassian
  connection (another name in Claude Code) are denied too: their target can't be checked.
- Shell routes (`curl … /rest/api/…` with POST) are denied; use the MCP tool.

## Filing a draft

`/reconqa:draft-bug` writes the draft first (`qa/bugs/<name>.md`). To file it, ask "file this bug".
ReconQA reads the project's issue types and required fields, builds the payload (summary, a
description with steps, expected, actual, environment and evidence; issue type Bug unless the
project has none), shows it, and calls `createJiraIssue` only after you approve the gate's
question. The issue key goes back into the draft as `Filed: <link>`.

Screenshots are not uploaded (the MCP server has no attachment tool); the description names the
file in `qa/bugs/shots/`.

## Reading a ticket

`getJiraIssue` for the text and the linked issues (their titles only), and `listJiraIssueComments` for the comments
(when the server has no such tool, ask for the `comment` field in `getJiraIssue`).

## Exporting past bugs and old cases

In Jira, search for the bugs (for example `project = QA AND type = Bug AND created >= -52w`), then use the search
page's **Export** menu and choose **CSV**. Keep at least key, summary, description, component, priority, status, created
and labels. Then `/reconqa:kb add bugs <file>`. Cases kept in a Jira test add-on are exported from that add-on, as CSV.
