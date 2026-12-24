// Builds the clips of docs/COMMANDS.md from real runs: the typed command, the browser (sped up; a recording can lose its last moments when the browser closes) and the file or answer.
// node make.mjs <playwright-core dir> <chrome> <film folder> [clip ...]
// The film folder has out/<name>.json (claude -p --output-format json), video/<name>/*.webm and shop/ (the project after the runs).
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const [pw, chrome, film, ...only] = process.argv.slice(2);
const here = fileURLToPath(new URL('.', import.meta.url)), shop = join(film, 'shop'), W = 1000, H = 640, BAR = 60;
const { chromium } = createRequire(import.meta.url)(pw);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inl = (s) => esc(s.replace(/\/home\/[^\s`)]*?\/(?:shop|new)\//g, '')).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
function md(t) {
  let h = '', table = false, pre = false;
  for (const l of t.replace(/<!--[\s\S]*?-->/g, '').split('\n')) {
    if (/^\s*```/.test(l)) { pre = !pre; h += pre ? '<pre>' : '</pre>'; continue; }
    if (pre) { h += `${esc(l)}\n`; continue; }
    if (/^\|/.test(l)) { if (/^\|[-| :]+\|$/.test(l)) continue; const c = l.slice(1, -1).split(/(?<!\\)\|/).map((x) => inl(x.trim())); h += (table ? '' : '<table>') + `<tr>${c.map((x) => (table ? `<td${/[^\s<>]{25,}/.test(x) ? ' class="long"' : ''}>${x}</td>` : `<th>${x}</th>`)).join('')}</tr>`; table = true; continue; }
    if (table) { h += '</table>'; table = false; }
    const m = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)/), g = l.match(/^(#+)\s+(.*)/);
    h += m ? `<div class="li" style="margin-left:${8 + m[1].length * 9}px"><span>${/\d/.test(m[2]) ? m[2] : '•'}</span><div>${inl(m[3])}</div></div>` : g ? `<h${Math.min(g[1].length, 3)}>${inl(g[2])}</h${Math.min(g[1].length, 3)}>` : /^---+$/.test(l) ? '<hr>' : l.trim() ? `<p>${inl(l.replace(/^\*(?!\*)(.+)\*$/, '$1'))}</p>` : '';
  }
  return h + (table ? '</table>' : '');
}
const css = (dark) => `*{box-sizing:border-box}body{margin:0;width:${W}px;min-height:${H}px;padding:26px 34px 60px;font:19px/1.5 system-ui,'Noto Sans',sans-serif;background:${dark ? '#14171f' : '#fff'};color:${dark ? '#dfe4ee' : '#1f2328'}}
h1{font-size:28px;margin:0 0 12px}h2{font-size:23px;margin:22px 0 8px}h3{font-size:20px;margin:18px 0 6px}p{margin:8px 0}code,pre{font:16px/1.5 'DejaVu Sans Mono',monospace;background:${dark ? '#252a36' : '#eef1f4'};border-radius:5px;padding:1px 5px}pre{padding:10px 14px;white-space:pre-wrap}
table{border-collapse:collapse;margin:10px 0;font-size:16px;width:100%}th,td{border:1px solid ${dark ? '#3a4152' : '#cfd6dd'};padding:6px 9px;text-align:left;vertical-align:top}.long{overflow-wrap:anywhere;min-width:150px}th{background:${dark ? '#222735' : '#f3f5f7'}}.li{display:flex;gap:9px;margin:5px 0}.you{margin:22px 0 12px;color:#f2b84b;font:600 21px 'DejaVu Sans Mono',monospace}.file{font:15px 'DejaVu Sans Mono',monospace;color:#5b6572;border-bottom:1px solid #d5dbe1;padding-bottom:10px;margin-bottom:14px}`;
const answer = (n) => JSON.parse(readFileSync(join(film, 'out', `${n}.json`), 'utf8')).result;
const newest = (dir, re = /\.md$/) => { const d = join(shop, 'qa', dir), f = readdirSync(d).filter((x) => re.test(x)).sort((a, b) => statSync(join(d, b)).mtimeMs - statSync(join(d, a)).mtimeMs)[0]; return `qa/${dir}/${f}`; };
const file = (f, from) => { let t = readFileSync(join(shop, f), 'utf8'); if (from) t = t.slice(Math.max(0, t.search(from))); return `<style>${css(false)}</style><div class="file">${f}</div>${md(t)}`; };
const summaryPage = () => { const d = '../release/qa/reports', f = readdirSync(join(shop, d)).find((x) => /^test-summary.*\.html$/.test(x)); return `${d}/${f}`; };
const talk = (parts) => `<style>${css(true)}</style>${parts.map(([you, n]) => `<div class="you">&gt; ${esc(you)}</div>${n ? md(answer(n)) : ''}`).join('')}`;
const CLIPS = {
  setup: { cmd: '/reconqa:setup', does: 'It asks one question at a time and writes your settings', page: () => talk([['/reconqa:setup', 'setup-1'], ['yes, local', 'setup-2'], ['no login', 'setup-3'], ['yes', 'setup-4'], ['none', null], ['…', null], ['yes', null]]) + md(`…\n\n${answer('setup-8').match(/\*\*Written\*\*[\s\S]*?(?=\*\*To fix)/)[0]}\n…`), screens: 6 },
  explore: { cmd: '/reconqa:explore the whole shop', browser: 'It looks at every field, button and message', does: 'You get notes about the app, with the exact texts', page: () => file(newest('atlas')) },
  'write-cases': { film: 'cases', cmd: '/reconqa:write-cases tickets/sign-up.md --go', browser: 'It checks every point of the ticket in the app', does: 'You get test cases, and a page of questions for your team', url: () => newest('reports', /questions\.html$/) },
  'run-cases': { film: 'run', cmd: '/reconqa:run-cases qa/cases/sign-up.md', browser: 'It does the steps of every test case', does: 'You get pass or fail for each step', page: () => file(newest('runs')) },
  'draft-bug': { film: 'bug', cmd: '/reconqa:draft-bug the first mismatch in qa/cases/sign-up.md', browser: 'It repeats the problem and takes a picture', does: 'You get a bug report. Nothing is sent without your yes', page: () => file(newest('bugs')) },
  // Two tickets, two break tests, a checked bug list and a missed bug of the plant shop, in film/release. The page a manager opens.
  'test-summary': { cmd: '/reconqa:test-summary Release 2.0', does: 'You get one page for your manager, counted from your files', url: () => summaryPage(), screens: 5 },
  break: { cmd: '/reconqa:break sign-up form', browser: 'It tries odd, long and wrong values', does: 'You get every problem with the steps to repeat it', page: () => file(newest('breaks')) },
  'missed-bug': { film: 'missed', cmd: '/reconqa:missed-bug tickets/bug-101.md', browser: 'It checks whether the bug is still there', does: 'You learn why testing missed it, and get a new test case', page: () => file(newest('reports', /^missed-.*\.md$/)) },
};
// One picture each for the commands that mostly answer in words: node make.mjs ... stills
const STILLS = { onboard: '/reconqa:onboard', connect: '/reconqa:connect zephyr', verify: '/reconqa:verify findings.md --ticket tickets/sign-up.md', reconcile: '/reconqa:reconcile qa/cases/sign-up.md' };
const work = join(film, 'cut'); mkdirSync(work, { recursive: true });
const b = await chromium.launch({ executablePath: chrome }), p = await b.newPage({ viewport: { width: W, height: H } });
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { cwd: work }), enc = ['-r', '25', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23'];
const secsOf = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));
if (!only.length || only.includes('stills')) { await p.goto(pathToFileURL(join(shop, summaryPage())).href); await p.setViewportSize({ width: W, height: 1120 }); await p.screenshot({ path: join(here, 'manager-page.png') }); await p.setViewportSize({ width: W, height: H }); }
if (!only.length || only.includes('stills')) for (const [n, cmd] of Object.entries(STILLS)) { await p.setContent(talk([[cmd, n]]) + '<style>body{min-height:0;padding-bottom:26px}</style>'); await p.setViewportSize({ width: W, height: 100 }); await p.screenshot({ path: join(here, `${n}.png`), fullPage: true }); await p.setViewportSize({ width: W, height: H }); console.log(n); }
for (const [name, c] of Object.entries(CLIPS)) {
  if (only.length && !only.includes(name)) continue;
  const src = c.film ?? name, t = join(work, name); rmSync(t, { recursive: true, force: true }); mkdirSync(t);
  const bar = async (text, f) => { await p.setViewportSize({ width: W, height: BAR }); await p.setContent(`<body style="margin:0;height:${BAR}px;background:#f2b84b;color:#1b1405;font:600 23px system-ui;display:flex;align-items:center;justify-content:center">${esc(text)}</body>`); await p.screenshot({ path: join(t, f) }); await p.setViewportSize({ width: W, height: H }); };
  const parts = [];
  // 1. the command, typed
  const n = 16; for (let i = 0; i <= n; i++) { await p.setContent(`<style>${css(true)}</style><div style="padding-top:215px;font:600 27px 'DejaVu Sans Mono',monospace"><span style="color:#8b93a7">&gt;</span> ${esc(c.cmd.slice(0, Math.round((c.cmd.length * i) / n)))}<span style="background:#dfe4ee">&nbsp;</span></div>`); await p.screenshot({ path: join(t, `t${String(i).padStart(2, '0')}.png`) }); }
  await bar('You type this in Claude Code', 'a.png');
  ff('-framerate', '12', '-i', join(t, 't%02d.png'), '-loop', '1', '-i', join(t, 'a.png'), '-filter_complex', '[0]fps=25,tpad=stop_mode=clone:stop_duration=1.4[v];[v][1]vstack=shortest=1', ...enc, join(t, '1.mp4')); parts.push('1.mp4');
  // 2. the browser, sped up to at most 14 seconds (the longest recording; short ones are helper tabs)
  const vids = existsSync(join(film, 'video', src)) ? readdirSync(join(film, 'video', src)).filter((f) => f.endsWith('.webm')).map((f) => join(film, 'video', src, f)) : [];
  if (c.browser && vids.length) {
    const v = vids.sort((x, y) => secsOf(y) - secsOf(x))[0], s = secsOf(v), x = Math.max(1, Math.ceil(s / 14));
    await bar(`${c.browser}${x > 1 ? ` (${x}x speed)` : ''}`, 'b.png');
    ff('-i', v, '-loop', '1', '-i', join(t, 'b.png'), '-filter_complex', `[0]setpts=(PTS-STARTPTS)/${x},fps=25,crop=1000:${H}:0:0[v];[v][1]vstack=shortest=1`, ...enc, join(t, '2.mp4')); parts.push('2.mp4');
  }
  // 3. what you get, scrolled
  if (c.url) await p.goto(pathToFileURL(join(shop, c.url())).href); else await p.setContent(c.page());
  // Screen by screen, not a smooth scroll: easier to read, and a GIF a tenth of the size.
  await p.screenshot({ path: join(t, 'page.png'), fullPage: true }); const tall = await p.evaluate(() => document.documentElement.scrollHeight), step = H - 90;
  const count = Math.max(1, Math.min(c.screens ?? 4, 1 + Math.ceil((tall - H) / step)));
  await bar(c.does, 'c.png');
  for (let i = 0; i < count; i++) { const y = Math.min(i * step, Math.max(0, tall - H)); ff('-loop', '1', '-framerate', '25', '-t', '4', '-i', join(t, 'page.png'), '-loop', '1', '-t', '4', '-i', join(t, 'c.png'), '-filter_complex', `[0]crop=${W}:${H}:0:${y}[v];[v][1]vstack`, ...enc, join(t, `3${i}.mp4`)); parts.push(`3${i}.mp4`); }
  ff(...parts.flatMap((f) => ['-i', join(t, f)]), '-filter_complex', `concat=n=${parts.length}:v=1`, ...enc, '-movflags', '+faststart', join(here, `${name}.mp4`));
  ff('-i', join(here, `${name}.mp4`), '-filter_complex', 'fps=6,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', join(here, `${name}.gif`));
  console.log(name, `${secsOf(join(here, `${name}.mp4`)).toFixed(0)}s`, `${Math.round(statSync(join(here, `${name}.gif`)).size / 1024)} KB gif`);
}
await b.close();
