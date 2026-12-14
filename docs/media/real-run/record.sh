#!/usr/bin/env bash
# Records one real interactive Claude Code session (ReconQA write-cases on the Gitea ticket) with `script`.
# Output: session.log (raw terminal bytes) + session.tim (timings). Hard cap 15 minutes.
set -u
D=$HOME/Projects/reconqa-lab/bench/demo/rec1
OUT=/tmp/claude-1000/s/648450200038/scratchpad/rec
PLUGIN=$HOME/Projects/reconqa/plugins/reconqa
cd "$D" || exit 1
CMD="stty cols 110 rows 30; export TERM=xterm-256color; exec claude '/reconqa:write-cases tickets/gitea-issue-page.md' --model sonnet --setting-sources project --strict-mcp-config --mcp-config .mcp.json --permission-mode acceptEdits --allowedTools Read Write Edit Glob Grep 'Bash(node:*)' mcp__playwright mcp__playwright2 --plugin-dir $PLUGIN"
# stdin stays open (sleep) so `script` keeps the session; one Enter after 6 s accepts a folder-trust prompt if one appears.
( sleep 6; printf '\033[B'; sleep 1; printf '\r'; sleep 1000 ) | timeout 900 script -q -T "$OUT/session.tim" -O "$OUT/session.log" -c "$CMD" &
SPID=$!
last=0; quiet=0
while kill -0 $SPID 2>/dev/null; do
  sleep 5
  size=$(stat -c %s "$OUT/session.log" 2>/dev/null || echo 0)
  if [ "$size" = "$last" ]; then quiet=$((quiet+5)); else quiet=0; last=$size; fi
  if ls "$D"/qa/cases/*.md >/dev/null 2>&1 && [ $quiet -ge 45 ]; then
    echo "cases written and quiet for ${quiet}s: stopping session"; pkill -f "claude /reconqa:write-cases tickets/gitea-issue-page.md" ; sleep 3; break
  fi
done
wait $SPID 2>/dev/null
ls -la "$OUT"; ls "$D"/qa/cases 2>/dev/null
