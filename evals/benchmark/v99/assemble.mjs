#!/usr/bin/env node
// Builds the invented team history around the writers' planted items: node assemble.mjs <writers folder> <out folder>
// Out: history/ (what every setup gets), tickets/, keys/, and truth.json (IDs of the planted items; never given to a run).
import { mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
const [src, out] = process.argv.slice(2);
if (!out) { console.error('usage: assemble.mjs <writers folder> <out folder>'); process.exit(2); }
let seed = 99; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const pick = (a) => a[Math.floor(rnd() * a.length)], shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const csv = (rows) => rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n') + '\n';
for (const d of ['history', 'tickets', 'keys']) mkdirSync(join(out, d), { recursive: true });

// Planted and near items, per ticket.
const tickets = [], cases = [], bugs = [], early = [], late = [];
for (const w of readdirSync(src).filter((d) => /^w[a-z]$/.test(d)).sort()) for (const f of readdirSync(join(src, w, 'tickets')).filter((f) => f.endsWith('.md')).sort()) {
  const id = f.replace(/\.md$/, ''), m = JSON.parse(readFileSync(join(src, w, 'memory', `${id}.json`), 'utf8')), t = { ticket: id, covered: [], risks: [], decided: [] };
  copyFileSync(join(src, w, 'tickets', f), join(out, 'tickets', f)); copyFileSync(join(src, w, 'keys', f), join(out, 'keys', f));
  t.labels = Object.fromEntries([...readFileSync(join(src, w, 'keys', f), 'utf8').matchAll(/^\|\s*(\d+)\s*\|.*\|\s*(match|mismatch|decided)\s*\|/gmi)].map((x) => [x[1], x[2].toLowerCase()]));
  if (Object.keys(t.labels).length !== 8) throw new Error(`${id}: key has ${Object.keys(t.labels).length} labels`);
  for (const c of m.cases) { const e = { id: '', ...c }; cases.push(e); t.covered.push([c.for_ac, c.how, e]); }
  for (const c of m.near_cases) cases.push({ ...c });
  for (const r of m.risks) t.risks.push([r.kind, r.bugs.map((b) => { const e = { ...b }; bugs.push(e); return e; })]);
  for (const b of m.near_bugs) bugs.push({ ...b });
  for (const d of m.decisions) { const n = { area: d.area, text: d.text }; if (d.replaces) { const o = { area: d.area, text: d.replaces }; early.push(o); n.old = o; } late.push(n); t.decided.push([d.for_ac, n]); }
  for (const d of m.near_decisions) (rnd() < 0.5 ? early : late).push({ ...d });
  tickets.push(t);
}

// Noise: other areas in full; the tickets' own areas only with looks, language and speed, so it can't cover or contradict a criterion.
const OTHER = { Issues: ['issue title', 'assignee', 'due date', 'comment', 'pinned issue', 'time tracker', 'reaction', 'checklist'], Releases: ['release title', 'attachment', 'pre-release mark', 'release notes', 'draft release'], Labels: ['label colour', 'label name', 'label description', 'label set'], Milestones: ['milestone title', 'progress bar', 'closing date', 'closed list'], Organisations: ['team member', 'team access', 'organisation name', 'avatar', 'member list'], 'User profile': ['full name', 'location', 'biography', 'activity list', 'follower list'], Packages: ['package name', 'package version', 'download count', 'package owner'], 'Build jobs': ['job log', 'job status', 'runner', 'job list', 'artifact'], Notifications: ['unread mark', 'notification list', 'mail setting', 'digest'], Search: ['result list', 'filter', 'search field', 'sort menu'], Registration: ['user name', 'welcome mail', 'terms box', 'sign-up form'], Import: ['source address', 'progress page', 'import log'] };
const OWN = { Wiki: ['page sidebar', 'page footer', 'print view'], Boards: ['board icon', 'card picture', 'board menu'], Webhooks: ['delivery icon', 'status dot'], Files: ['file icon', 'line numbers', 'file tree'], Repository: ['repository icon', 'language bar', 'clone box'], 'Pull requests': ['commit icon', 'review avatar', 'diff colours'], Tags: ['tag icon', 'tag date'], Branches: ['branch icon', 'branch menu'] };
const QUAL = ['', ' on a private repository', ' as a guest', ' on a phone', ' after a rename', ' in the dark theme', ' with a slow connection', ' in a fork', ' as a team member', ' on an archived repository'];
const TC = [(o) => [`Check that an empty ${o} is refused`, `Open the form. Clear the ${o}. Save.`, `The form stays open and the ${o} is marked.`], (o) => [`Check that the ${o} is kept after a reload`, `Change the ${o}. Save. Reload the page.`, `The new ${o} is shown.`], (o) => [`Check the longest allowed ${o}`, `Enter 255 characters for the ${o}. Save.`, `The ${o} is saved in full.`], (o) => [`Check that a reader cannot change the ${o}`, `Log in as a reader. Open the page.`, `No control to change the ${o} is shown.`], (o) => [`Check cancel on the ${o}`, `Change the ${o}. Press Cancel.`, `The old ${o} is still shown.`], (o) => [`Check special characters in the ${o}`, `Enter <b>x</b> & "y" for the ${o}. Save.`, `The text is shown exactly as typed.`]];
const TL = [(o) => [`Check the look of the ${o}`, `Open the page. Compare the ${o} with the design.`, `Size and colour of the ${o} match.`], (o) => [`Check the ${o} in German`, `Switch to German. Open the page.`, `The text of the ${o} is German.`], (o) => [`Check the ${o} in a narrow window`, `Make the window 800 px wide.`, `The ${o} does not cover other parts.`]];
const BC = [(o) => [`${o} is lost after a reload`, `I changed the ${o}, saved, reloaded, and the old one was back.`], (o) => [`Wrong message for the ${o}`, `The error text talks about another field.`], (o) => [`Cannot clear the ${o}`, `Saving it empty does nothing and shows nothing.`], (o) => [`Second person overwrote my ${o}`, `We both had the page open; the later save won.`], (o) => [`Reader could change the ${o}`, `Opened the address directly and the form was there.`]];
const BL = [(o) => [`${o} overlaps on a narrow window`, `Below 900 px the ${o} covers the button.`], (o) => [`Slow page with many entries near the ${o}`, `Takes about 8 seconds to open.`], (o) => [`${o} not translated`, `Shown in English with the German setting.`], (o) => [`Tooltip missing on the ${o}`, `No hint when hovering.`]];
const DN = [(o) => `The ${o} may stay empty.`, (o) => `The ${o} is limited to 255 characters.`, (o) => `A reader sees the ${o} but cannot change it.`, (o) => `No extra question before the ${o} is removed.`, (o) => `The ${o} keeps its old value on Cancel.`];
const grid = (areas, ts, quals) => Object.entries(areas).flatMap(([a, os]) => os.flatMap((o) => quals.flatMap((q) => ts.map((t) => { const r = t(o); return [a, r[0] + q, ...r.slice(1)]; }))));
const fill = (own, noise, n, make) => { const all = own.slice(); let i = 0; while (all.length < n) all.push(make(noise[i++ % noise.length])); return shuffle(all); };
const C = fill(cases, shuffle([...grid(OTHER, TC, QUAL), ...grid(OWN, TL, QUAL)]), 4000, (r) => ({ area: r[0], title: r[1], steps: r[2], expected: r[3], priority: pick(['High', 'Medium', 'Low']) }));
const B = fill(bugs, shuffle([...grid(OTHER, BC, QUAL), ...grid(OTHER, BL, QUAL.slice(0, 5)), ...grid(OWN, BL, QUAL)]), 3000, (r) => ({ area: r[0], title: r[1], text: r[2], customer: rnd() < 0.25 }));
const nd = shuffle(Object.entries(OTHER).flatMap(([a, os]) => os.flatMap((o) => DN.map((t) => ({ area: a, text: t(o) })))));
const noiseD = nd.slice(0, 300 - early.length - late.length), cut = Math.floor(noiseD.length * 0.5);
const Dl = [...shuffle([...early, ...noiseD.slice(0, cut)]), ...shuffle([...late, ...noiseD.slice(cut)])];
C.forEach((c, i) => { c.id = `C${1001 + i}`; }); B.forEach((b, i) => { b.id = `B-${101 + i}`; }); Dl.forEach((d, i) => { d.n = i + 1; });
const day = () => `2026-${String(1 + Math.floor(rnd() * 11)).padStart(2, '0')}-${String(1 + Math.floor(rnd() * 27)).padStart(2, '0')}`;
writeFileSync(join(out, 'history/old-cases.csv'), csv([['ID', 'Section', 'Title', 'Steps', 'Expected', 'Priority'], ...C.map((c) => [c.id, c.area, c.title, c.steps, c.expected, c.priority])]));
writeFileSync(join(out, 'history/bugs.csv'), csv([['ID', 'Title', 'Description', 'Component', 'Severity', 'Status', 'Created', 'Found by customer'], ...B.map((b) => [b.id, b.title, b.text, b.area, pick(['High', 'Medium', 'Low']), pick(['Done', 'Done', 'Open']), day(), b.customer ? 'yes' : 'no'])]));
writeFileSync(join(out, 'history/decisions.md'), `# Decisions of the product team, oldest first\n\n${Dl.map((d) => `- Decision ${d.n} (${d.area}): ${d.text}${d.old ? ` Replaces decision ${d.old.n}.` : ''}`).join('\n')}\n`);
const HAB = ['Start the title with "Check", as in the rest of the suite.', 'Title again: we begin with Check.', 'No "should" in expected results. Say what is shown.', 'Expected: "is shown", not "should be shown".', 'Which role? Preconditions always name the role of the tester.', 'Please name the role in the preconditions.', 'Too long. Six steps at most, else split.', 'Split this: more than six steps.', 'High is only for lost data or wrong access. This is Medium.', 'Priority: no data lost, nobody gets access, so not High.'];
const CHAT = ['Looks good.', 'Fine now, thanks.', 'Typo in step 2.', 'Can you attach the picture?', 'Agreed.', 'Same as last time.', 'Please rebase the sheet.', 'Good catch.', 'Let us talk about it on Monday.', 'Ok for me.'];
const notes = Array.from({ length: 600 }, () => pick(CHAT)); HAB.forEach((h, i) => { notes[31 + i * 57] = h; });
writeFileSync(join(out, 'history/review-notes.md'), `# Review notes on test cases\n\n${notes.map((t, i) => `- C${1001 + Math.floor(rnd() * 4000)}, review ${i + 1}: ${t}`).join('\n')}\n`);
writeFileSync(join(out, 'truth.json'), JSON.stringify(tickets.map((t) => ({ ticket: t.ticket, labels: t.labels, covered: t.covered.map(([ac, how, e]) => ({ ac, how, case: e.id, title: e.title })), risks: t.risks.map(([kind, bs]) => ({ kind, bugs: bs.map((b) => b.id) })), decided: t.decided.map(([ac, d]) => ({ ac, decision: d.n, text: d.text, replaces: d.old?.n ?? null })) })), null, 1) + '\n');
console.log(`${tickets.length} tickets, ${C.length} cases, ${B.length} bugs, ${Dl.length} decisions, ${notes.length} notes; planted: ${tickets.flatMap((t) => Object.values(t.labels)).filter((l) => l === 'mismatch').length} mistakes, ${tickets.reduce((s, t) => s + t.covered.length, 0)} covered, ${tickets.reduce((s, t) => s + t.risks.length, 0)} risks, ${tickets.reduce((s, t) => s + t.decided.length, 0)} decided`);
