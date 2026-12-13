// Captures real screenshots of Gitea's "Lock conversation" dialog on the local lab (127.0.0.1:3001).
// Maintainer tool for a local test lab, not part of the plugin (its API call does not go through the safety gate).
// Usage: node docs/media/shots/capture-gitea-lock.mjs <playwright-core dir> <out dir>   (GITEA_PW and GITEA_TOKEN in env)
import { createRequire } from 'node:module';
const [pwDir, out] = process.argv.slice(2);
const { chromium } = createRequire(import.meta.url)(pwDir);
const BASE = 'http://127.0.0.1:3001', REPO = 'labadmin/api-lab';
const api = (p, body) => fetch(`${BASE}/api/v1${p}`, { method: 'POST', headers: { Authorization: `token ${process.env.GITEA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.json());

const issue = await api(`/repos/${REPO}/issues`, { title: 'Spam replies on the release thread', body: 'Several off-topic replies landed here overnight.' });
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 760 }, deviceScaleFactor: 2 });
await page.goto(`${BASE}/user/login`);
await page.fill('#user_name', 'labadmin');
await page.fill('#password', process.env.GITEA_PW);
await page.click('form button.primary');
await page.waitForURL(u => !u.pathname.includes('/login'));
await page.goto(`${BASE}/${REPO}/issues/${issue.number}`);
await page.getByText('Lock conversation', { exact: true }).click();
const modal = page.locator('.ui.modal.visible').first();
await modal.waitFor();
await modal.locator('.ui.dropdown').first().click();
await page.waitForTimeout(500);
const box = await modal.boundingBox(), menu = await modal.locator('.menu.visible').first().boundingBox();
const bottom = Math.max(box.y + box.height, menu.y + menu.height) + 16;
await page.screenshot({ path: `${out}/lock-dialog-open.png`, clip: { x: box.x - 16, y: box.y - 16, width: box.width + 32, height: bottom - box.y + 16 } });
await modal.locator('.menu .item', { hasText: 'Too heated' }).click();
await modal.getByRole('button', { name: 'Lock' }).click();
const ev = page.locator('.timeline-item', { hasText: 'locked as' }).last();
await ev.waitFor({ timeout: 15000 });
await ev.scrollIntoViewIfNeeded();
const eb = await ev.boundingBox();
await page.screenshot({ path: `${out}/lock-timeline.png`, clip: { x: eb.x - 12, y: eb.y - 10, width: Math.min(eb.width + 24, 900), height: eb.height + 20 } });
await browser.close();
console.log('issue', issue.number);
