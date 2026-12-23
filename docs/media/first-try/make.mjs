// Builds first-try.mp4 and ../first-try.gif from one real run: the ticket, the browser (real speed, nothing cut) and the page it made.
// node make.mjs <playwright-core dir> <chrome> <new work folder>
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const [pw, chrome, work] = process.argv.slice(2);
const here = fileURLToPath(new URL('.', import.meta.url)), W = 1000, H = 800, BAR = 72;
mkdirSync(work);
const { chromium } = createRequire(import.meta.url)(pw);
const b = await chromium.launch({ executablePath: chrome });
const p = await b.newPage({ viewport: { width: W, height: H }, colorScheme: 'dark' });
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const lines = readFileSync(join(here, '../../../examples/first-try/tickets/sign-up.md'), 'utf8').split('\n').filter(Boolean);
await p.setContent(`<body style="margin:0;background:#11161c;color:#e8edf2;font:24px/1.5 system-ui;padding:56px 70px;box-sizing:border-box">${lines.map((l) => (l.startsWith('# ') ? `<h1 style="font-size:38px;margin:0 0 20px">${esc(l.slice(2))}</h1>` : l.startsWith('## ') ? `<h2 style="font-size:26px;margin:26px 0 10px">${esc(l.slice(3))}</h2>` : `<p style="margin:10px 0">${esc(l)}</p>`)).join('')}</body>`);
await p.screenshot({ path: join(work, 'ticket.png') });
await p.goto(pathToFileURL(join(here, 'questions.html')).href); await p.screenshot({ path: join(work, 'page.png'), fullPage: true });
const tall = await p.evaluate(() => document.documentElement.scrollHeight);
const bars = { a: 'The ticket. Three things in it are wrong.', b: 'ReconQA tries the real page by itself (real speed)', c: 'The page it made for the team: ticket, app and picture side by side', d: 'All 3 mistakes found. 1.6 minutes, one command.' };
await p.setViewportSize({ width: W, height: BAR });
for (const [k, t] of Object.entries(bars)) { await p.setContent(`<body style="margin:0;height:${BAR}px;background:#f2b84b;color:#1b1405;font:600 25px system-ui;display:flex;align-items:center;justify-content:center">${esc(t)}</body>`); await p.screenshot({ path: join(work, `${k}.png`) }); }
await b.close();
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { cwd: work });
const enc = ['-r', '25', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23'];
const still = (img, bar, s, out) => ff('-loop', '1', '-t', String(s), '-i', img, '-loop', '1', '-t', String(s), '-i', bar, '-filter_complex', `[0]crop=${W}:${H}:0:0[v];[v][1]vstack`, ...enc, out);
still('ticket.png', 'a.png', 5, '1.mp4');
ff('-i', join(here, 'browser.webm'), '-loop', '1', '-i', 'b.png', '-filter_complex', `[0]fps=25,scale=${W}:${H}[v];[v][1]vstack=shortest=1`, ...enc, '2.mp4');
const move = tall - H, secs = 9;
ff('-loop', '1', '-t', String(secs), '-i', 'page.png', '-loop', '1', '-t', String(secs), '-i', 'c.png', '-filter_complex', `[0]crop=${W}:${H}:0:'${move}*clip((t-2)/${secs - 3},0,1)'[v];[v][1]vstack`, ...enc, '3.mp4');
still('page.png', 'd.png', 3, '4.mp4');
ff('-i', '1.mp4', '-i', '2.mp4', '-i', '3.mp4', '-i', '4.mp4', '-filter_complex', 'concat=n=4:v=1', ...enc, '-movflags', '+faststart', join(here, 'first-try.mp4'));
ff('-i', join(here, 'first-try.mp4'), '-filter_complex', 'fps=8,scale=760:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=none', join(here, '../first-try.gif'));
