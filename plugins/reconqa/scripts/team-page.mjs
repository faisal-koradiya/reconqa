#!/usr/bin/env node
// Makes the "Ask your team" page from a cases file: one web page with every difference between the ticket
// and the app, side by side, with a screenshot where there is one, the question, and a place to answer.
// Everything is copied from the cases file; no AI is used. The page is one local file: nothing is sent,
// and it loads nothing from the internet.
//   node team-page.mjs --project <dir> <cases.md> [--shot <row number>=<picture> ...]
// Pictures: .png or .jpg under <output.atlas>/shots/. Only the ones named here are used, so an old picture can't end up
// under a new question.
// Exit 0 = written, or nothing to ask; 1 = refused (a secret or real email in the text); 2 = usage/config.
import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { resolve, join, basename } from 'node:path';
import { spawnSync } from 'node:child_process';
import { load, looksSecret, looksAssignedSecret } from './lib/kit.mjs';
import { kbContext } from './lib/kb.mjs';
import { sensitive } from './lib/import.mjs';
import { findings } from './summary.mjs';
import { stripSummary } from './lib/summary-block.mjs';
import { isMain, inside, realPath } from './lib/paths.mjs';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const MAX_SHOT = 3_000_000;

export function pageData(md, ticketTitle = '') {
  const text = stripSummary(md.replace(/\r\n?/g, '\n'));
  const { questions, bugs } = findings(text);
  const head = text.split('\n').slice(0, 6).join('\n');
  return {
    title: (text.match(/^#\s+(?:Test cases:\s*)?(.+)$/m)?.[1] || ticketTitle || head.match(/\bTicket:\s*(?:[^·\n]*\/)?([^·\n\/]+?)(?:\.md)?\s*(?:·|$)/m)?.[1] || 'This ticket').trim(),
    ticket: head.match(/\bTicket:\s*([^·\n]+)/)?.[1].trim() ?? '',
    date: head.match(/Checked live:\s*([\d-]+)/)?.[1] ?? '',
    questions: questions.map((r, i) => ({ n: /^\d+$/.test(r.cells[0]) ? Number(r.cells[0]) : i + 1, ticket: r.ticket, app: r.app, label: r.label, bug: r.bug, question: r.cells.at(-1) || '' })),
    bugs,
  };
}

// The answers that make sense for this kind of row: [value, text]. An open point has no sides to choose from.
const choices = (label) => (/^open\b/.test(label) ? []
  : /missing in (?:the )?ticket/.test(label) ? [['Keep this, add it to the ticket', 'Keep it, and add it to the ticket'], ['The app should not do this', 'The app should not do this']]
    : [['The ticket is right', 'The ticket is right, the app needs a fix'], ['The app is right', 'The app is right, the ticket is out of date']]);

export function buildPage(d, shots = {}) {
  const card = (q) => `<section class="card" data-n="${q.n}">
<h2><span class="n">${q.n}</span> ${esc(q.question)}</h2>
${q.bug ? '<p class="bug">This may be a bug.</p>' : ''}
<div class="two"><div class="side"><h3>The ticket says</h3><p class="t">${esc(q.ticket)}</p></div>
<div class="side"><h3>The app shows</h3><p class="a">${esc(q.app)}</p></div></div>
${shots[q.n] ? `<figure><img src="${shots[q.n]}" alt="Screenshot of the app for question ${q.n}"></figure>` : ''}
<fieldset><legend>Your answer</legend>
${choices(q.label).map(([v, t]) => `<label><input type="radio" name="q${q.n}" value="${v}"> ${t}</label>\n`).join('')}<label class="note">Note <input type="text" aria-label="Note for question ${q.n}" placeholder="Something else, or a detail"></label></fieldset>
</section>`;
  const count = `${d.questions.length} question${d.questions.length === 1 ? '' : 's'}`;
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>${esc(d.title)}: ${count} for the team</title>
<style>
:root{--bg:#f6f7f9;--card:#fff;--ink:#1c2430;--soft:#5a6676;--line:#dde2e9;--ticket:#8a4b00;--app:#0b6b53;--act:#1f4fbf}
@media (prefers-color-scheme:dark){:root{--bg:#12161c;--card:#1b212a;--ink:#e8ecf1;--soft:#a3aebc;--line:#303946;--ticket:#f0b266;--app:#6fd3b4;--act:#8fb0ff}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:860px;margin:0 auto;padding:32px 16px 64px}h1{font-size:1.7rem;line-height:1.25;margin:0 0 4px}.meta{color:var(--soft);margin:0 0 24px;overflow-wrap:anywhere}
.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:20px;margin:0 0 20px}.card h2{font-size:1.15rem;line-height:1.35;margin:0 0 14px}.n{color:var(--soft);margin-right:4px}.bug{margin:-8px 0 14px;font-weight:600;color:var(--ticket)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:20px}.side h3{font-size:.85rem;margin:0 0 4px;color:var(--soft);font-weight:600}.side p{margin:0;overflow-wrap:anywhere}.t{color:var(--ticket)}.a{color:var(--app)}
figure{margin:16px 0 0}img{max-width:100%;height:auto;border:1px solid var(--line);border-radius:6px;display:block}
fieldset{border:0;border-top:1px solid var(--line);margin:16px 0 0;padding:12px 0 0}legend{font-weight:600;padding:0 8px 0 0}label{display:block;padding:4px 0}
.note{display:flex;gap:8px;align-items:center}.note input{flex:1;min-width:0;font:inherit;color:inherit;background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:6px 8px}
button{font:inherit;font-weight:600;color:var(--card);background:var(--act);border:0;border-radius:8px;padding:10px 18px;cursor:pointer}:focus-visible{outline:3px solid var(--act);outline-offset:2px}
textarea{width:100%;margin-top:12px;font:14px/1.5 ui-monospace,Consolas,monospace;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px}
@media (max-width:600px){.two{grid-template-columns:1fr;gap:12px}}@media print{button,textarea,#status{display:none}.card{break-inside:avoid}}
</style></head><body><main>
<h1>${esc(d.title)}: ${count} for the team</h1>
<p class="meta">${[d.ticket && `Ticket: ${esc(d.ticket)}`, d.date && `app checked on ${esc(d.date)}`].filter(Boolean).join(' · ')}</p>
${d.questions.map(card).join('\n')}
${d.bugs.length ? `<section class="card"><h2>Also noticed: these may be bugs</h2><ul>${d.bugs.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></section>` : ''}
<button type="button" id="copy">Copy the answers</button> <span id="status" role="status"></span>
<textarea id="out" rows="6" readonly hidden aria-label="Answers as text"></textarea>
</main><script>
document.getElementById('copy').onclick=function(){
  var lines=['Answers for: '+document.querySelector('.meta').textContent],left=0;
  document.querySelectorAll('.card[data-n]').forEach(function(c){
    var r=c.querySelector('input[type=radio]:checked'),n=c.querySelector('input[type=text]').value.trim();
    if(!r&&!n){left++;return}
    lines.push('Question '+c.dataset.n+': '+c.querySelector('h2').textContent.replace(/^\\s*\\d+\\s*/,'').trim());
    lines.push('Answer: '+[r&&r.value,n].filter(Boolean).join('. '));
  });
  var out=document.getElementById('out'),s=document.getElementById('status');out.value=lines.join('\\n');out.hidden=false;out.select();
  var done=function(t){s.textContent=t+(left?' '+left+' still without an answer.':'')};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(out.value).then(function(){done('Copied.')},function(){done('Copy the text below.')});
  else done(document.execCommand('copy')?'Copied.':'Copy the text below.');
};
</script></body></html>
`;
}

// "--shot 2=qa/atlas/shots/notes/ask-n-limit.png" -> { shots: { 2: data URL }, problems }
export function readShots(project, atlasDir, named, questions) {
  const root = join(atlasDir, 'shots'); const shots = {}, problems = [];
  for (const arg of named) {
    const m = arg.match(/^(\d+)=(.+\.(png|jpe?g))$/i);
    if (!m) { problems.push(`"${arg}" (write <row number>=<file>.png)`); continue; }
    const n = Number(m[1]); const p = resolve(project, m[2]);
    if (!questions.some((q) => q.n === n)) problems.push(`${m[2]} (there is no question ${n})`);
    else if (!existsSync(p)) problems.push(`${m[2]} (not found)`);
    else if (!inside(realPath(root), realPath(p))) problems.push(`${m[2]} (only pictures in the app notes' shots folder are used)`);
    else if (statSync(p).size > MAX_SHOT) problems.push(`${m[2]} (larger than 3 MB)`);
    else shots[n] = `data:image/${/png/i.test(m[3]) ? 'png' : 'jpeg'};base64,${readFileSync(p).toString('base64')}`;
  }
  return { shots, problems };
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2); const pi = args.indexOf('--project');
  const project = pi >= 0 ? args.splice(pi, 2)[1] : '.'; const named = [];
  for (let i; (i = args.indexOf('--shot')) >= 0;) named.push(args.splice(i, 2)[1] ?? '');
  const file = args[0];
  if (!project || !file?.endsWith('.md')) { console.error('usage: team-page.mjs --project <dir> <cases.md> [--shot <row>=<picture> ...]'); process.exit(2); }
  const { config, errors } = load(project);
  if (errors.length) { console.error('Config has errors; run the validator first.'); process.exit(2); }
  if (!inside(project, resolve(file))) { console.error(`refused: ${file} is outside the project`); process.exit(2); }
  const ctx = kbContext(project, config);
  const md = readFileSync(file, 'utf8');
  // A cases file without its own title takes the ticket's.
  const ref = md.match(/\bTicket:\s*([^\s·(]+\.md)/)?.[1]; const tf = ref && resolve(project, ref);
  const d = pageData(md, tf && inside(project, tf) && existsSync(tf) ? readFileSync(tf, 'utf8').match(/^#\s+(.+)$/m)?.[1] : '');
  if (!d.questions.length) { console.log('No questions for the team: no page needed.'); process.exit(0); }
  // This page is meant to be passed on, so it is checked like anything that leaves the computer.
  const all = [d.title, d.ticket, ...d.questions.flatMap((q) => [q.ticket, q.app, q.question]), ...d.bugs];
  const bad = all.find((s) => looksSecret(s) || looksAssignedSecret(s) || sensitive(s, ctx.testDomain).length);
  if (bad) { console.error('refused: the questions contain something like a password, a token or a real email address. Remove it from the cases file first.'); process.exit(1); }
  const slug = basename(file, '.md'); const { shots, problems } = readShots(project, ctx.atlasDir, named, d.questions);
  for (const p of problems) console.error(`picture left out: ${p}`);
  const dir = resolve(project, config.output?.reports ?? 'qa/reports'); const dest = join(dir, `${slug}-questions.html`);
  if (!inside(project, dest)) { console.error('refused: output.reports is outside the project'); process.exit(2); }
  mkdirSync(dir, { recursive: true }); writeFileSync(dest, buildPage(d, shots));
  const have = d.questions.filter((q) => shots[q.n]).length;
  console.log(`wrote ${dest} (${d.questions.length} question(s), ${have} with a screenshot). Nothing was sent.`);
  if (have && spawnSync('git', ['-C', project, 'check-ignore', '-q', dest], { stdio: 'ignore' }).status === 1) console.log('This page holds screenshots and Git does not ignore it. Add a line with *-questions.html to .gitignore, so it is not committed by accident.');
  console.log(`Before you pass it on, look through it${have ? ', the pictures too' : ''}: names, phone numbers${have ? ' and anything in a picture' : ''} are not checked.`);
}
