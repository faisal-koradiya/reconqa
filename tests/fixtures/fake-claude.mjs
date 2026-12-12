#!/usr/bin/env node
// Stand-in for `claude -p ... --output-format json` in tests. Behaviour by environment:
//   FAKE_CLAUDE_MODE=limit-once  first call reports a usage limit (marker file in cwd), then works
//   FAKE_CLAUDE_ANSWER=<text>    the "result" text (default: a JSON judge answer)
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2);
const prompt = args[args.indexOf('-p') + 1] ?? '';
if (process.env.FAKE_CLAUDE_MODE === 'limit-once' && !existsSync(process.env.FAKE_CLAUDE_MARK)) {
  writeFileSync(process.env.FAKE_CLAUDE_MARK, 'x');
  console.log(JSON.stringify({ is_error: true, result: 'Claude usage limit reached. Your limit resets at 5pm.' }));
  process.exit(1);
}
mkdirSync('qa/reports', { recursive: true });
writeFileSync('qa/reports/out.md', `ran: ${prompt.slice(0, 40)}\nplugin: ${args.includes('--plugin-dir')}\n`);
console.log(JSON.stringify({ is_error: false, result: process.env.FAKE_CLAUDE_ANSWER ?? 'Here it is:\n```json\n{"flagged":[2,6],"open":[]}\n```', total_cost_usd: 0.12, num_turns: 7 }));
