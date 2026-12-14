// Replays a `script -T` recording in xterm.js (headless Chrome) and writes frames for ffmpeg.
// Usage: node render.mjs <playwright-core dir> <session.log> <session.tim> <frames dir> [targetSeconds=45] [fps=12]
// Time is compressed: every pause is capped at MAX_GAP, then everything is scaled to fit targetSeconds.
// Nothing is edited or reordered: the bytes are the real session's bytes, in order.
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
const [pwDir, logF, timF, outDir, target = '45', fpsArg = '12', skipArg = '0', endArg = '1e9', holdArg = '1.5'] = process.argv.slice(2);
const SKIP = +skipArg; // real seconds at the start that are fed to the terminal but not filmed (startup screens)
const { chromium } = createRequire(import.meta.url)(pwDir);
const fps = +fpsArg, MAX_GAP = 1.2;
mkdirSync(outDir, { recursive: true });

const raw = readFileSync(logF);
// script -O log starts with a "Script started" header line; timings count only the bytes after it.
let pos = raw.indexOf(10) + 1;
const chunks = [];
let t = 0, real = 0;
const pre = [];
for (const line of readFileSync(timF, 'utf8').split('\n')) {
  const m = line.match(/^(\S+)\s+(\d+)$/);   // classic timing format: <delay> <bytes>
  if (!m) continue;
  real += +m[1];
  const data = raw.subarray(pos, pos + +m[2]).toString('base64');
  pos += +m[2];
  if (real < SKIP) { pre.push(data); continue; }
  if (real > +endArg) break;
  t += Math.min(+m[1], MAX_GAP);
  chunks.push({ t, data });
}
const scale = +target / t;
for (const c of chunks) c.t *= scale;
console.log(`chunks ${chunks.length}, raw compressed ${t.toFixed(1)}s, scale ${scale.toFixed(3)}`);

const xtermJs = readFileSync(new URL('node_modules/@xterm/xterm/lib/xterm.js', import.meta.url), 'utf8');
const xtermCss = readFileSync(new URL('node_modules/@xterm/xterm/css/xterm.css', import.meta.url), 'utf8');
const html = `<!doctype html><meta charset="utf-8"><style>${xtermCss}
body{margin:0;background:#1e1e2e;padding:0}
.win{margin:18px;border-radius:12px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.45);background:#11111b;display:inline-block}
.bar{height:34px;background:#2a2a3c;display:flex;align-items:center;padding:0 14px;gap:8px;font:13px sans-serif;color:#a6adc8}
.dot{width:12px;height:12px;border-radius:50%}
#t{padding:10px 12px}
</style><div class="win"><div class="bar"><span class="dot" style="background:#f38ba8"></span><span class="dot" style="background:#f9e2af"></span><span class="dot" style="background:#a6e3a1"></span><span style="margin-left:12px">Terminal · real ReconQA run on a local Gitea test server (sped up)</span></div><div id="t"></div></div>
<script>${xtermJs}</script><script>
const term = new Terminal({cols:110, rows:30, fontSize:15, fontFamily:'DejaVu Sans Mono, monospace', theme:{background:'#11111b'}, allowProposedApi:true});
term.open(document.getElementById('t'));
window.feed = (b64) => new Promise(r => term.write(Uint8Array.from(atob(b64), c => c.charCodeAt(0)), r));
</script>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1100, height: 700 }, deviceScaleFactor: 1.5 });
await page.setContent(html);
const win = page.locator('.win');
for (const d of pre) await page.evaluate(x => window.feed(x), d);
let ci = 0, frame = 0;
const total = chunks.at(-1).t + +holdArg;   // hold the last screen briefly
for (let ft = 0; ft <= total; ft += 1 / fps) {
  while (ci < chunks.length && chunks[ci].t <= ft) await page.evaluate(d => window.feed(d), chunks[ci++].data);
  await win.screenshot({ path: `${outDir}/f${String(frame++).padStart(5, '0')}.png` });
}
await browser.close();
console.log('frames', frame);
