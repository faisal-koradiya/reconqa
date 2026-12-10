#!/usr/bin/env node
// V4-I deviation (10 Dec 2026): stands in for the user who said "use the features you propose".
// Used as claude's --permission-prompt-tool. It approves ONLY ReconQA knowledge-base writes:
//   - Bash running ReconQA's kb.mjs with init / new-feature / add-decision / add-issue
//   - Write / Edit / MultiEdit of a file under qa/kb/
// Everything else that asks is denied. Every decision is appended to $APPROVER_LOG (JSON lines).
import { appendFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

const LOG = process.env.APPROVER_LOG;
const KB_CMD = /\bkb\.mjs\b[^|;&]*\s(init|new-feature|add-decision|add-issue)\b/;
const SHELL_CHAIN = /[;&|`]|\$\(|>\s*(?!\/dev\/null)/;
const KB_FILE = /(^|\/)qa\/kb\//;

function decide(tool, input = {}) {
  if (tool === 'Bash') {
    const c = String(input.command ?? '');
    if (KB_CMD.test(c) && !SHELL_CHAIN.test(c.replace(/2>&1/g, ''))) return ['allow', 'ReconQA kb.mjs write'];
    return ['deny', 'not a ReconQA kb.mjs write'];
  }
  if (['Write', 'Edit', 'MultiEdit'].includes(tool)) {
    const p = String(input.file_path ?? '');
    if (KB_FILE.test(p) && !p.includes('..')) return ['allow', 'file under qa/kb/'];
    return ['deny', 'file outside qa/kb/'];
  }
  return ['deny', 'not a knowledge-base write'];
}

const send = (m) => process.stdout.write(JSON.stringify(m) + '\n');
const rl = createInterface({ input: process.stdin });
rl.on('line', (line) => {
  let m; try { m = JSON.parse(line); } catch { return; }
  if (m.id === undefined) return; // notifications
  if (m.method === 'initialize') return send({ jsonrpc: '2.0', id: m.id, result: {
    protocolVersion: m.params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} },
    serverInfo: { name: 'approver', version: '1.0.0' } } });
  if (m.method === 'tools/list') return send({ jsonrpc: '2.0', id: m.id, result: { tools: [{
    name: 'approve', description: 'Permission prompt: approves only ReconQA knowledge-base writes.',
    inputSchema: { type: 'object', properties: { tool_name: { type: 'string' }, input: { type: 'object' }, tool_use_id: { type: 'string' } }, required: ['tool_name', 'input'] } }] } });
  if (m.method === 'tools/call') {
    const a = m.params?.arguments ?? {};
    const [behavior, why] = decide(a.tool_name, a.input);
    if (LOG) try { appendFileSync(LOG, JSON.stringify({ t: new Date().toISOString(), tool: a.tool_name, input: a.input, behavior, why }) + '\n'); } catch { /* log only */ }
    const r = behavior === 'allow' ? { behavior, updatedInput: a.input } : { behavior, message: `Not approved in this benchmark run: ${why}.` };
    return send({ jsonrpc: '2.0', id: m.id, result: { content: [{ type: 'text', text: JSON.stringify(r) }] } });
  }
  send({ jsonrpc: '2.0', id: m.id, error: { code: -32601, message: 'method not found' } });
});
