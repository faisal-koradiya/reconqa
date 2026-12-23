# Other team tools: which connector to use

ReconQA has built-in support for GitHub Issues, Jira and TestRail. For any other tool, take the **first** way below that
works for you. A connector is an "MCP server": a small program that lets Claude Code read another tool.

1. **Official connector**, from the tool's own maker.
2. **Community connector**, made by someone else. Only after the checks below.
3. **Built here.** The tool has a REST API (a way for programs to read it) but no connector you want to use: ReconQA's own helper reads it. It can't write.
4. **CSV export.** Always works, also when connectors aren't allowed: see `exports.md`.

## What we know (looked up on 23 December 2026; check the maker's page before you install)

| Tool | For | Official connector? | Where to look |
|---|---|---|---|
| Zephyr | test cases | Yes, SmartBear's own | https://developer.smartbear.com/smartbear-mcp/docs/zephyr-integration |
| Azure DevOps | bugs, test plans | Yes, Microsoft's own; it has a read-only mode | https://learn.microsoft.com/azure/devops/mcp-server/mcp-server-overview |
| GitLab | issues | Yes, part of GitLab | https://docs.gitlab.com/user/model_context_protocol/mcp_server/ |
| Qase | test cases | Yes, Qase's own | https://github.com/qase-tms/qase-mcp-server |
| Xray | test cases | None found; community ones exist | the maker's site first, then CSV |
| Bugzilla | bugs | None found; community ones exist | build it here (example below), or CSV |

A tool that isn't in the table: search the maker's site for "MCP". ReconQA hasn't tried the connectors in the table; only the
one for Bugzilla below was tried here.

## Before any connector
- **Ask your company** if you may connect this tool to an AI assistant. What Claude reads goes to Claude's servers.
- **Start on a test project**, and with a key that can only read, if the tool offers one.
- **Keys never go in the chat** or in a file of the project. You type them into one command in your own terminal.

## Checks for a community connector
Tell the user the answers and let them decide. If two or more are bad, suggest way 3 or 4.
- Who makes it, and is the code public?
- When was it last changed? Older than a year is a warning.
- What does it ask for? A key that can only read is good; an admin key is bad.
- Can writing be switched off?
- Does it run on this computer, or does it send your data through someone else's server? Someone else's server: say no.

## The description file
Each connector gets `.reconqa/connectors/<name>.json`. ReconQA's safety gate uses it: tools under `reads` may be used,
each use of a tool under `writes` is asked with the full text, and **every other tool of that server is blocked**.

    {
      "for": "test-management",
      "source": "official",
      "docs": "https://developer.example.com/their-mcp-page",
      "checked": "2026-12-23",
      "prefix": "mcp__zephyr__",
      "reads": ["get_test_cases", "get_test_case"],
      "writes": []
    }

`for` is `tracker`, `test-management` or `docs`. `prefix` is `mcp__<the name used in "claude mcp add">__`. Tool names: `/mcp`
in Claude Code lists them. Leave `writes` empty at first. The gate can't know which project a listed write goes to, so read that in the question.

## Built here: an example (Bugzilla)
No code: the `api` part says which addresses to read. Only GET is possible, only below `base_url`.

    {
      "for": "tracker",
      "source": "built-here",
      "docs": "https://bugzilla.readthedocs.io/en/latest/api/",
      "checked": "2026-12-23",
      "prefix": "mcp__reconqa-bugzilla__",
      "reads": ["get_bug", "get_comments", "search_bugs"],
      "writes": [],
      "api": {
        "base_url": "https://bugzilla.example.com/rest",
        "auth": { "type": "header", "header": "X-BUGZILLA-API-KEY", "key_env": "BUGZILLA_API_KEY" },
        "tools": {
          "get_bug": {
            "about": "Read one bug by its number",
            "path": "/bug/{id}",
            "params": { "id": "the bug number" },
            "keep": ["bugs.id", "bugs.summary", "bugs.status", "bugs.resolution", "bugs.product", "bugs.component", "bugs.severity", "bugs.version", "bugs.creation_time", "bugs.depends_on", "bugs.blocks"]
          },
          "get_comments": { "about": "Read the description and comments of one bug", "path": "/bug/{id}/comment", "params": { "id": "the bug number" } },
          "search_bugs": {
            "about": "Find bugs by words in the summary",
            "path": "/bug",
            "params": { "summary": "words in the summary", "product": "product name", "limit": "how many at most, e.g. 20" },
            "query": { "include_fields": "id,summary,status,component,severity,creation_time" }
          }
        }
      }
    }

- `auth.type`: `none`, `header` (give the header's name), `bearer`, or `basic` (also `user_env`). `key_env` is the **name** of an environment variable.
- `headers` (optional, next to `auth`): fixed lines the tool wants with every request, e.g. `{ "Accept": "application/vnd.example+json" }`. Never a key.
- `params` in the path as `{id}` are required; the others go after the `?`. `query` holds fixed values.
- `keep` leaves only these fields. Leave out people's names and emails. Emails are masked anyway; names are not.
