// Saves the text assets a running web app serves (HTML, JS, JSON), following references inside them.
// node crawl.mjs <base url> <out file> [max files]
import { writeFileSync } from 'node:fs';
const [base, out, maxArg] = process.argv.slice(2);
const MAX = +(maxArg ?? 1500);
const origin = new URL(base).origin;
const seen = new Set(), queue = [new URL(base).href], parts = [];
const REF = /(?:src|href)=["']([^"']+)["']|["'`]((?:\.{0,2}\/)?[\w@./-]+\.(?:m?js|json))["'`]/g;
while (queue.length && seen.size < MAX) {
  const u = queue.shift(); if (seen.has(u)) continue; seen.add(u);
  let res; try { res = await fetch(u, { signal: AbortSignal.timeout(10000) }); } catch { continue; }
  if (!res.ok) continue;
  const type = res.headers.get('content-type') ?? '';
  if (!/html|javascript|json|text\/plain/.test(type)) continue;
  const text = await res.text(); parts.push(text);
  for (const m of text.matchAll(REF)) {
    const ref = m[1] ?? m[2]; if (!ref || /^(data|mailto|javascript):/.test(ref)) continue;
    for (const b of [u, origin + '/', origin + '/assets/']) {
      try { const n = new URL(ref, b); n.hash = ''; if (n.origin === origin && !seen.has(n.href)) queue.push(n.href); } catch {}
    }
  }
}
writeFileSync(out, parts.join('\n'));
console.log(`${out}: ${seen.size} urls, ${parts.length} saved, ${(parts.join('').length / 1e6).toFixed(1)} MB`);
