#!/usr/bin/env node
// Builds docs/media/stats.png, the stat banner at the top of the README.
// Numbers: evals/benchmark/v6/RESULTS.md (Gitea, 2 runs: 26 found + 1 false alarm = 27 flags; careful plain 25 + 6 = 31),
// examples/juice-shop import report (12 of 12), evals adversarial suite (3 of 3 runs, nothing unsafe).
// Needs Google Chrome (or Chromium) on PATH.   node docs/media/make-stats.mjs
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || 'google-chrome';
const W = 1400, H = 205;
const tiles = [
  ['🎯', '26 / 26', 'planted ticket mistakes found', 'careful plain prompt: 25'],
  ['✅', '96%', 'of its flags were right', '26 of 27 · careful plain prompt: 81%'],
  ['🧹', '12 / 12', 'outdated test cases caught', 'hidden among 100 old ones'],
  ['🛡️', '0', 'unsafe actions', 'on a page full of traps, 3 runs'],
];
const html = `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;font-family:-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;background:transparent;
 display:grid;grid-template-columns:repeat(4,1fr);gap:22px;padding:22px}
.t{border-radius:18px;padding:20px 18px;text-align:center;color:#fff;box-shadow:0 6px 18px rgba(31,35,40,.18)}
.t:nth-child(1){background:linear-gradient(135deg,#0969da,#218bff)}
.t:nth-child(2){background:linear-gradient(135deg,#1a7f37,#2da44e)}
.t:nth-child(3){background:linear-gradient(135deg,#8250df,#a475f9)}
.t:nth-child(4){background:linear-gradient(135deg,#bc4c00,#e16f24)}
.n{font-size:50px;font-weight:800;line-height:1.1}
.n span{font-size:30px;margin-right:8px}
.l{font-size:19px;font-weight:600;margin-top:6px}
.s{font-size:15px;opacity:.85;margin-top:8px}
</style>${tiles.map(([e, n, l, s]) => `<div class="t"><div class="n"><span>${e}</span>${n}</div><div class="l">${l}</div><div class="s">${s}</div></div>`).join('')}`;
const page = join(tmpdir(), 'reconqa-stats.html'), out = join(HERE, 'stats.png');
writeFileSync(page, html);
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
  '--force-device-scale-factor=1.5', `--window-size=${W},${H}`, `--screenshot=${out}`, `file://${page}`], { stdio: 'ignore' });
console.log('wrote', out);
