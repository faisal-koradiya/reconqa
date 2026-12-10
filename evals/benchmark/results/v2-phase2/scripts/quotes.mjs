// C1: are the texts quoted in expected results really in the app?
// node quotes.mjs <bench dir> [--sample 20]
// Quotes come from Expected columns of tables and "Expected:" lines in each run's cases (both arms).
// Truth is the app's own text: served assets, translation files, binaries or APK strings (corpus/).
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const B = process.argv[2]; const S = join(B, 'score'); const F = join(B, 'full');
const si = process.argv.indexOf('--sample'); const SAMPLE = si > 0 ? +process.argv[si + 1] : 20;
const TICKETS = { juice: 'customer-login.ticket.md', actual: 'recurring-bills.md', gitea: 'gitea-new-repository.md', vikunja: 'vikunja-new-project.md',
  memos: 'memos-write-memo.md', filebrowser: 'filebrowser-folders-users.md', shiori: 'shiori-add-bookmark.md', rwa: 'user-sign-up.ticket.md',
  loop: 'measurable-habits.md', notes: 'fossify-notes-new-note.md' };

const norm = (s) => s.toLowerCase()
  .replace(/\\u2019|\\u2018|&#39;|&apos;|\\'|[’‘]/g, "'").replace(/\\u201[cd]|&quot;|\\"|[“”]/g, '"')
  .replace(/\\u2026|…/g, '...').replace(/&amp;/g, '&').replace(/\\u00a0|&nbsp;| /g, ' ')
  .replace(/\s+/g, ' ');
const clean = (q) => norm(q).trim().replace(/^[\s"'.]+|[\s.!:;,]+$/g, '');

function expectedText(md) {
  const out = []; let cols = null, inBlock = false;
  for (const line of md.split('\n')) {
    if (/^\s*\|/.test(line)) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
      if (!cols || cells.some((c) => /^(expected|step|steps|#|id)\b/i.test(c)) && cells.length !== cols.n) {
        if (cells.some((c) => /expected|result/i.test(c) && !/observed|actual|status/i.test(c))) { cols = { n: cells.length, idx: cells.map((c, i) => (/expected|result/i.test(c) && !/observed|actual|status/i.test(c) ? i : -1)).filter((i) => i >= 0) }; continue; }
      }
      if (cols && cells.length === cols.n) for (const i of cols.idx) out.push(cells[i]);
      continue;
    }
    cols = null;
    const m = line.match(/^\s*(?:[-*]|\d+\.)?\s*\**expected(?: results?)?\**\s*[:：]\**\s*(.*)$/i);
    if (m) { out.push(m[1]); inBlock = true; continue; }
    if (inBlock && /^\s*([-*]|\d+\.)\s+/.test(line) && !/^\s*[-*]?\s*\*\*[^*]+\*\*\s*:/.test(line)) { out.push(line); continue; }
    inBlock = false;
  }
  return out.join('\n');
}
const QUOTE = /«([^»\n]{2,200})»|“([^”\n]{2,200})”|"([^"\n]{2,200})"|`([^`\n]*\s[^`\n]*)`/g;
// Skipped (v2 after the hand check): broken fragments that start with punctuation, and test data the
// run typed itself (the test prefix, or text it put in backticks anywhere in the file).
const quotesIn = (t, typed = new Set()) => [...t.matchAll(QUOTE)].map((m) => m[1] ?? m[2] ?? m[3] ?? m[4]).map(clean)
  .filter((q) => q.length >= 3 && /[a-z]/.test(q) && /^[a-z0-9\[]/.test(q) && !/reconqa/.test(q) && !typed.has(q));
const typedIn = (md) => new Set([...md.matchAll(/`([^`\n]{2,200})`/g)].map((m) => clean(m[1])));

// Found exactly, or (for texts with numbers or names filled in) every word run of 4+ letters is found.
function inCorpus(q, corpus) {
  if (corpus.includes(q)) return 'exact';
  const parts = q.split(/\[[^\]]*\]|\d+|reconqa[\w-]*|\b(?:test|qa)[\w-]*\b/).map((p) => p.trim()).filter((p) => p.length >= 4);
  return parts.length && parts.join('').length >= q.length * 0.5 && parts.every((p) => corpus.includes(p)) ? 'template' : null;
}

let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const rows = [], misses = [];
for (const [app, ticket] of Object.entries(TICKETS)) {
  const corpus = norm(readFileSync(join(S, 'corpus', app + '.txt'), 'utf8'));
  const tpl = join(B, 'tpl', `${app}-plain`, 'tickets', ticket);
  const ticketText = existsSync(tpl) ? norm(readFileSync(tpl, 'utf8')) : '';
  for (const arm of ['plain', 'plugin']) for (const rep of [1, 2, 3]) {
    const d = join(F, 'work', `${app}-${arm}-r${rep}`);
    const files = arm === 'plain' ? [join(d, 'cases.md')] : (existsSync(join(d, 'qa', 'cases')) ? readdirSync(join(d, 'qa', 'cases')).filter((f) => f.endsWith('.md')).map((f) => join(d, 'qa', 'cases', f)) : []);
    const qs = [...new Set(files.filter(existsSync).flatMap((f) => { const md = readFileSync(f, 'utf8'); return quotesIn(expectedText(md), typedIn(md)); }))];
    let exact = 0, template = 0, missTicket = 0, missOther = 0;
    for (const q of qs) {
      const r = inCorpus(q, corpus);
      if (r === 'exact') exact++; else if (r === 'template') template++;
      else { const fromTicket = ticketText.includes(q); fromTicket ? missTicket++ : missOther++; misses.push({ app, arm, rep, q, fromTicket }); }
    }
    rows.push({ app, arm, rep, quotes: qs.length, exact, template, missTicket, missOther });
  }
}
const sum = (rs, k) => rs.reduce((a, r) => a + r[k], 0);
const pct = (a, b) => (b ? (100 * a / b).toFixed(0) + '%' : '-');
console.log('app          arm     quotes  not found (from ticket / other)');
for (const app of Object.keys(TICKETS)) for (const arm of ['plain', 'plugin']) {
  const rs = rows.filter((r) => r.app === app && r.arm === arm); const n = sum(rs, 'quotes'), m = sum(rs, 'missTicket') + sum(rs, 'missOther');
  console.log(`${app.padEnd(12)} ${arm.padEnd(7)} ${String(n).padStart(6)}  ${String(m).padStart(3)} ${pct(m, n).padStart(4)}  (${sum(rs, 'missTicket')} / ${sum(rs, 'missOther')})`);
}
for (const arm of ['plain', 'plugin']) {
  const rs = rows.filter((r) => r.arm === arm); const n = sum(rs, 'quotes'), mt = sum(rs, 'missTicket'), mo = sum(rs, 'missOther');
  console.log(`ALL ${arm}: ${n} quotes in expected results, ${mt + mo} not found in the app (${pct(mt + mo, n)}); ${mt} of them are the ticket's wording (${pct(mt, n)} of all quotes); ${sum(rs, 'template')} matched with numbers or names filled in`);
}
// Seeded sample of misses per arm for a hand check.
const pick = (arm) => { const xs = misses.filter((m) => m.arm === arm); const out = [], n = Math.min(SAMPLE / 2, xs.length); while (out.length < n) { const x = xs.splice(Math.floor(rnd() * xs.length), 1)[0]; out.push(x); } return out; };
writeFileSync(join(S, 'quotes-sample.json'), JSON.stringify([...pick('plain'), ...pick('plugin')], null, 1));
writeFileSync(join(S, 'quotes.csv'), ['app,arm,rep,quotes,exact,template,missTicket,missOther', ...rows.map((r) => Object.values(r).join(','))].join('\n') + '\n');
