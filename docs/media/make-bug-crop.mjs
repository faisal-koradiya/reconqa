#!/usr/bin/env node
// Builds docs/media/bug-counter.png: the Password field from the real run screenshot
// examples/juice-shop/qa/bugs/shots/password-counter-20.png, cropped, with a ring around the wrong counter.
// Needs Google Chrome (or Chromium) on PATH.   node docs/media/make-bug-crop.mjs
import { writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
const HERE = dirname(fileURLToPath(import.meta.url));
const src = 'data:image/png;base64,' + readFileSync(join(HERE, '../../examples/juice-shop/qa/bugs/shots/password-counter-20.png')).toString('base64');
const W = 460, H = 130;
const html = `<!doctype html><style>*{margin:0}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:#303030}
img{position:absolute;left:0;top:-195px}
.ring{position:absolute;left:358px;top:68px;width:62px;height:34px;border:3px solid #ff4d4f;border-radius:18px;box-shadow:0 0 0 3px rgba(255,77,79,.3)}</style>
<img src="${src}"><div class="ring"></div>`;
const page = join(tmpdir(), 'reconqa-bug-crop.html'), out = join(HERE, 'bug-counter.png');
writeFileSync(page, html);
execFileSync(process.env.CHROME || 'google-chrome', ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
  `--window-size=${W},${H}`, `--screenshot=${out}`, `file://${page}`], { stdio: 'ignore' });
console.log('wrote', out);
