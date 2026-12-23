// The practice app for your first try. Claude Code starts it by itself (see ../.mcp.json) and stops it when you leave.
// It only answers on this computer, at http://localhost:4173. To look at it without Claude: node app/server.mjs
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

const PORT = Number(process.env.PRACTICE_PORT || 4173);
const page = readFileSync(new URL('./index.html', import.meta.url));
const web = createServer((req, res) => {
  const ok = req.method === 'GET' && /^\/(?:\?|$)/.test(req.url);
  res.writeHead(ok ? 200 : 404, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  res.end(ok ? page : 'Not found');
});
// Another Claude window may already run the practice app: then that one is used. If a different program has the
// address, stop: ReconQA must not test someone else's app.
web.on('error', async (e) => {
  if (e.code !== 'EADDRINUSE') { console.error(e.message); process.exit(1); }
  const other = await fetch(`http://localhost:${PORT}/`, { signal: AbortSignal.timeout(3000) }).then((r) => r.text(), () => '');
  if (other !== page.toString()) { console.error(`Another program already uses http://localhost:${PORT}. Close it, then start Claude Code again.`); process.exit(1); }
});
web.listen(PORT, 'localhost', () => console.error(`Practice app: http://localhost:${PORT}`));

// The part Claude Code talks to. It offers no tools; it is only here so the app starts and stops with Claude.
const send = (m) => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...m })}\n`);
createInterface({ input: process.stdin }).on('line', (line) => {
  let q; try { q = JSON.parse(line); } catch { return; }
  if (q.id === undefined) return;
  if (q.method === 'initialize') send({ id: q.id, result: { protocolVersion: q.params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'practice-app', version: '1.0.0' } } });
  else if (q.method === 'tools/list') send({ id: q.id, result: { tools: [] } });
  else if (q.method === 'ping') send({ id: q.id, result: {} });
  else send({ id: q.id, error: { code: -32601, message: 'Method not found' } });
}).on('close', () => { if (!process.stdin.isTTY) process.exit(0); });
