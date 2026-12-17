#!/usr/bin/env node
// Builds docs/media/ticket-vs-app.png and ticket-vs-app-dark.png (GitHub's dark mode): a ticket's acceptance criteria next to real Gitea screenshots
// (docs/media/shots, captured by shots/capture-gitea-lock.mjs on a local Gitea 28.4.0) and ReconQA's questions,
// quoted from evals/benchmark/v6/results/runs/gitea-v6-r1-plugin-ticketonly-t1.md (shortened).
// Needs Google Chrome (or Chromium) on PATH.   node docs/media/make-ticket-vs-app.mjs
import { writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || 'google-chrome';
const img = f => 'data:image/png;base64,' + readFileSync(join(HERE, 'shots', f)).toString('base64');
const W = 1400, H = 850;

const DARK = `body{color:#e6edf3;background:linear-gradient(135deg,#0d1117,#161b2e)}.sub,.cap,.q b,.foot,.more{color:#9ea7b3!important}
.card{background:#161b22;box-shadow:none;border:1px solid #30363d}.t{background:#3d2409;color:#ffa657}.a{background:#12361f;color:#56d364}.r{background:#0c2d4a;color:#79c0ff}
.ac{border-color:#3d444d}.bad{background:#5a1e22;color:#ffb3ad}`;
const html = (dark) => `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;font:20px/1.45 -apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;color:#1f2328;
 background:linear-gradient(135deg,#f6f8fa,#eef2ff);padding:34px 40px}
h1{font-size:30px;margin-bottom:6px}
.sub{color:#57606a;font-size:18px;margin-bottom:24px}
.grid{display:grid;grid-template-columns:330px 560px 1fr;gap:26px;align-items:start}
.card{background:#fff;border-radius:14px;box-shadow:0 4px 18px rgba(31,35,40,.10);padding:20px 22px}
.tag{display:inline-block;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 10px;border-radius:99px;margin-bottom:12px}
.t{background:#fff1e5;color:#bc4c00}.a{background:#dafbe1;color:#1a7f37}.r{background:#ddf4ff;color:#0969da}
.ac{margin:10px 0;padding-left:12px;border-left:3px solid #d0d7de}
.bad{background:#ffebe9;color:#cf222e;font-weight:700;padding:0 4px;border-radius:4px}
.shot{width:100%;border-radius:10px;border:1px solid #d0d7de;display:block}
.cap{font-size:14px;color:#57606a;margin:8px 2px 14px}
.q{margin:12px 0 16px}
.q b{display:block;font-size:15px;color:#57606a;margin-bottom:2px}
.q .ask{font-size:21px;font-weight:600}
.foot{position:absolute;left:40px;bottom:22px;font-size:14px;color:#57606a}
${dark ? DARK : ''}
</style>
<h1>🔍 The ticket says one thing. The app does another.</h1>
<div class="sub">A benchmark ticket for Gitea, a public open-source app. ReconQA opened the app before writing a single test case.</div>
<div class="grid">
 <div class="card"><span class="tag t">📄 The ticket</span>
  <div style="font-weight:700">Issue page: commenting, closing, pinning and locking</div>
  <div class="ac">AC6 · The "Reason for locking" list offers: Too heated, Off-topic, Spam, Resolved <span class="bad">and Other</span>.</div>
  <div class="ac">AC7 · After locking, the timeline shows "&lt;user&gt; locked as <span class="bad">too heated</span> and limited conversation to collaborators".</div>
 </div>
 <div class="card"><span class="tag a">🖥️ The real app</span>
  <img class="shot" src="${img('gitea-lock-reasons.png')}">
  <div class="cap">No "Other" in the list, only a blank entry.</div>
  <div style="overflow:hidden;border-radius:10px;border:1px solid #d0d7de"><img src="${img('gitea-lock-timeline.png')}" style="width:142%;display:block"></div>
  <div class="cap" style="margin-bottom:0">"Too heated" starts with a capital T.</div>
 </div>
 <div class="card"><span class="tag r">❓ ReconQA asks your team</span>
  <div class="q"><b>AC6 · mismatch</b><span class="ask">Is "Other" expected, or is the empty entry the "Other"?</span></div>
  <div class="q"><b>AC7 · differs only in a capital letter</b><span class="ask">Is the capital letter acceptable?</span></div>
  <div class="more" style="border-top:1px solid #8c959f66;padding-top:14px;color:#57606a;font-size:16px">Each test case points to its question, and a requirement the app doesn't meet is marked "currently fails: the app shows …", so a ticket slip never surprises the tester.</div>
 </div>
</div>
`;

for (const dark of [false, true]) {
const page = join(tmpdir(), 'reconqa-ticket-vs-app.html'), out = join(HERE, dark ? 'ticket-vs-app-dark.png' : 'ticket-vs-app.png');
writeFileSync(page, html(dark));
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1.5',
  `--window-size=${W},${H}`, `--screenshot=${out}`, `file://${page}`], { stdio: 'ignore' });
console.log('wrote', out);
}
