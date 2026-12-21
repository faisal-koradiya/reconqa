#!/usr/bin/env node
// Builds docs/media/stats.png, the stat banner at the top of the README.
// Numbers: evals/benchmark/v8/RESULTS.md (3 apps, 2 rounds, blind scoring: false alarms 10 vs careful 29; team answer 36 of 36 vs 26;
// settled question asked again in 0 of 6 series vs 4 of 6; found 68 of 72 vs 72 and 70).
// Needs Google Chrome (or Chromium) on PATH.   node docs/media/make-stats.mjs
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || 'google-chrome';
const W = 1400, H = 250;
const tiles = [
  ['🎯', '68 / 72', 'hidden mistakes found', 'careful prompt: 72 · one-line: 70'],
  ['🔕', '10', 'wrong reports', 'careful prompt: 29 · one-line: 5'],
  ['🤝', '36 / 36', "team answers used", 'careful prompt: 26 · one-line: 36'],
  ['🔁', '0 / 6', 'answered points re-asked', 'careful prompt: 4 · one-line: 0'],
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
.n{font-size:54px;font-weight:800;line-height:1.1}
.n span{font-size:30px;margin-right:8px}
.l{font-size:21px;font-weight:600;margin-top:6px}
.s{font-size:17px;opacity:.92;margin-top:8px}
</style>${tiles.map(([e, n, l, s]) => `<div class="t"><div class="n"><span>${e}</span>${n}</div><div class="l">${l}</div><div class="s">${s}</div></div>`).join('')}`;
const page = join(tmpdir(), 'reconqa-stats.html'), out = join(HERE, 'stats.png');
writeFileSync(page, html);
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
  '--force-device-scale-factor=1.5', `--window-size=${W},${H}`, `--screenshot=${out}`, `file://${page}`], { stdio: 'ignore' });
console.log('wrote', out);
