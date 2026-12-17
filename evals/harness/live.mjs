#!/usr/bin/env node
// Live runs: make new model outputs for a suite by running Claude Code headless, repeatably.
//   node evals/harness/live.mjs --task <task.json> [--reps 3] [--out <dir>] [--plugin <dir>]
// A task file says what to run:
//   { "id": "verify-memos", "template": "<folder copied fresh for every run>",
//     "prompt": "/reconqa:verify lists/x.md --ticket tickets/t.md",
//     "setup": "<optional shell command run before each run, e.g. reset the app>",
//     "model": "sonnet", "max_budget_usd": 3, "timeout_s": 1500,
//     "allowed_tools": ["Read", "Write", "Edit", "Glob", "Grep", "Bash(node:*)", "mcp__playwright"],
//     "clean": ["qa/reports"], "collect": ["qa/reports"] }
// "approver" (optional) names a permission-prompt MCP server script; see withApprover.
// "clean" lists paths removed from the fresh copy before the run (earlier answers kept in the template).
// Each run gets a fresh copy of the template, its own output JSON (cost, turns, result) and a copy
// of the collected paths. Finished runs are skipped, so a stopped batch can be started again. When
// Claude reports a usage limit, the run waits and is tried again. Costs real money: every run has a
// budget cap, and nothing runs without --task.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { isMain } from '../../plugins/reconqa/scripts/lib/paths.mjs';

const LIMIT = /usage limit|rate.limit|limit reached|hit your limit|resets at|overloaded/i;

export function claudeArgs(task, plugin) {
  const a = ['-p', task.prompt, '--model', task.model ?? 'sonnet', '--output-format', 'json',
    '--max-budget-usd', String(task.max_budget_usd ?? 3), '--permission-mode', task.permission_mode ?? 'acceptEdits'];
  if (task.allowed_tools?.length) a.push('--allowedTools', ...task.allowed_tools);
  if (task.mcp_config) a.push('--strict-mcp-config', '--mcp-config', task.mcp_config);
  if (task.permission_prompt_tool) a.push('--permission-prompt-tool', task.permission_prompt_tool);
  if (plugin) a.push('--plugin-dir', plugin);
  return a;
}

// "approver": an MCP permission-prompt server that stands in for the user (e.g. one that approves only
// ReconQA knowledge-base writes). It is added to the run's MCP config, and every decision is logged.
export function withApprover(task, work, log) {
  if (!task.approver) return task;
  const cfgPath = task.mcp_config ? join(work, task.mcp_config) : null;
  const cfg = cfgPath && existsSync(cfgPath) ? JSON.parse(readFileSync(cfgPath, 'utf8')) : { mcpServers: {} };
  cfg.mcpServers.approver = { command: process.execPath, args: [resolve(task.approver)], env: { APPROVER_LOG: resolve(log) } };
  writeFileSync(join(work, '.live-mcp.json'), JSON.stringify(cfg, null, 1) + '\n');
  return { ...task, mcp_config: '.live-mcp.json', permission_prompt_tool: 'mcp__approver__approve' };
}

export function runLive(task, { reps = 1, out = `evals/live/${task.id}`, plugin = null, claude = ['claude'], waitMs = 20 * 60 * 1000, maxWaits = 24, sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms), log = console.log } = {}) {
  if (!task.id || !task.template || !task.prompt) throw new Error('task needs id, template and prompt');
  const results = [];
  mkdirSync(out, { recursive: true });
  for (let rep = 1; rep <= reps; rep++) {
    const label = `${task.id}-r${rep}`, file = join(out, `${label}.json`);
    if (existsSync(file)) { const j = JSON.parse(readFileSync(file, 'utf8')); if (j.result && !j.is_error) { log(`skip ${label} (done)`); results.push(j); continue; } }
    for (let wait = 0; ; wait++) {
      const work = join(out, 'work', label);
      rmSync(work, { recursive: true, force: true });
      cpSync(task.template, work, { recursive: true });
      for (const c of task.clean ?? []) rmSync(join(work, c), { recursive: true, force: true });
      if (task.setup) { const s = spawnSync(task.setup, { shell: true, stdio: 'inherit' }); if (s.status) throw new Error(`setup failed for ${label}`); }
      const run = withApprover(task, work, join(out, `${label}-approvals.jsonl`));
      const t0 = Date.now();
      const p = spawnSync(claude[0], [...claude.slice(1), ...claudeArgs(run, plugin && resolve(plugin))], { cwd: work, encoding: 'utf8', timeout: (task.timeout_s ?? 1500) * 1000, maxBuffer: 64 * 1024 * 1024 });
      let j = null;
      try { j = JSON.parse(p.stdout); } catch { j = { is_error: true, result: null, error: (p.stderr || p.error?.message || 'no JSON output').slice(0, 500) }; }
      if ((p.status || j.is_error) && LIMIT.test(`${p.stdout}${p.stderr}`) && wait < maxWaits) { log(`usage limit on ${label}; waiting ${Math.round(waitMs / 60000)} min`); sleep(waitMs); continue; }
      j.harness = { label, rep, secs: Math.round((Date.now() - t0) / 1000), exit: p.status, prompt: task.prompt };
      writeFileSync(file, JSON.stringify(j, null, 1) + '\n');
      for (const c of task.collect ?? []) if (existsSync(join(work, c))) cpSync(join(work, c), join(out, label, c), { recursive: true });
      log(`done ${label}: ${j.is_error ? 'error' : 'ok'}, $${(j.total_cost_usd ?? 0).toFixed(2)}, ${j.num_turns ?? '?'} turns`);
      results.push(j);
      break;
    }
  }
  const meta = Object.fromEntries(results.map((j) => [j.harness?.label ?? '?', { cost_usd: j.total_cost_usd ?? null, turns: j.num_turns ?? null, secs: j.harness?.secs ?? null, error: !!j.is_error }]));
  writeFileSync(join(out, 'meta.json'), JSON.stringify(meta, null, 1) + '\n');
  return results;
}

if (isMain(import.meta.url)) {
  const argv = process.argv.slice(2);
  const opt = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
  if (!opt('--task')) { console.error('usage: live.mjs --task <task.json> [--reps n] [--out dir] [--plugin dir]'); process.exit(2); }
  const task = JSON.parse(readFileSync(opt('--task'), 'utf8'));
  const res = runLive(task, { reps: Number(opt('--reps') ?? 1), out: opt('--out') ?? undefined, plugin: opt('--plugin') });
  process.exit(res.some((j) => j.is_error) ? 1 : 0);
}
