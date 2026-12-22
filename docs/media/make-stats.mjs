#!/usr/bin/env node
// Builds docs/media/stats.png, the stat banner at the top of the README.
// Numbers: evals/benchmark/v99/RESULTS.md (10 tickets, one large app, long team history, scored blind; old cases reused: 39 of 40 with
// the rerun, 34 of 40 before the fix; careful prompt 14 of 20, one-line prompt 0 of 20).
// Needs Google Chrome (or Chromium) on PATH.   node docs/media/make-stats.mjs
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || 'google-chrome';
const W = 1400, H = 232;
const tiles = [
  ['♻️', '85%', 'old test cases reused', '98% on a second try, after a fix', 'Claude alone: 70% / 0%'],
  ['🔕', '1', 'false alarm in 10 tickets', 'says “differs” when it doesn’t', 'Claude alone: 7 / 4'],
  ['🤝', '100%', 'latest decision followed', 'even when the ticket is out of date', 'Claude alone: 90% / 100%'],
  ['🎯', '100%', 'hidden mistakes found', 'no difference here', 'Claude alone: 100% / 100%'],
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
.l{font-size:20px;font-weight:600;margin-top:6px}
.s{font-size:16px;opacity:.95;margin-top:6px}
</style>${tiles.map(([e, n, l, s, c]) => `<div class="t"><div class="n"><span>${e}</span>${n}</div><div class="l">${l}</div><div class="s">${s}</div><div class="s"><b>${c}</b></div></div>`).join('')}`;
const page = join(tmpdir(), 'reconqa-stats.html'), out = join(HERE, 'stats.png');
writeFileSync(page, html);
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
  '--force-device-scale-factor=1.5', `--window-size=${W},${H}`, `--screenshot=${out}`, `file://${page}`], { stdio: 'ignore' });
console.log('wrote', out);
