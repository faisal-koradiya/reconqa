// C2: agreement between two judges (judged/ = Sonnet, judged-opus/ = Opus) on the same prompts.
// node judges.mjs <bench dir>
// Web and Android: each (run, criterion) is classed flagged / open / neither by each judge.
// APIs: each (run, planted item) is found or not, after the same scorer regexes; plus false alarms.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const S = join(process.argv[2], 'score');
const runmap = JSON.parse(readFileSync(join(S, 'in', 'runmap.json'), 'utf8'));
const load = (dir, app) => { let t = JSON.parse(readFileSync(join(S, dir, app + '.json'), 'utf8')).result; return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)).runs; };
// Same keys as score.mjs: [planted mismatches, criteria that match the app].
const K = { juice: [[4, 7, 8], [1, 2, 3, 5, 6]], actual: [[2, 7, 8], [1, 3, 4, 5, 6]], gitea: [[2, 5, 7], [1, 3, 4, 6, 8]],
  vikunja: [[3, 4, 8], [1, 2, 5, 6, 7]], memos: [[3, 4, 5, 6], [1, 2, 7]], filebrowser: [[2, 5, 8], [1, 3, 4, 6, 7]],
  shiori: [[3, 4, 7], [1, 2, 5, 8]], rwa: [[2, 5, 8], [1, 3, 4, 6, 7]], loop: [[3, 4, 5], [1, 2, 6, 7, 8]], notes: [[2, 4, 6], [1, 3, 5]] };
const KEYS = Object.fromEntries(Object.entries(K).map(([a, [m]]) => [a, m]));
const API = {
  api: { P1: /(201|status.*200|200.*creat|creat.*200)/i, P2: /bank ?name|minlength|min.?length/i, P3: /routing/i, P4: /404|unknown.*id|\{\}|nonexist|non-exist/i, P5: /delete|204/i },
  gapi: { P1: /(post|creat).*\b(201|200)\b|\b(201|200)\b.*(post|creat)/i, P2: /\b100\b|max.?length|too long|\b\d{3}.?char/i, P3: /empty|untitled|422|required/i, P4: /(patch|edit|updat).*\b(201|200)\b|\b(201|200)\b.*(patch|edit|updat)/i, P5: /default|state.*open|open.*only|\ball\b/i },
};
const API_FALSE = { api: [/\b401\b|without (a )?login|unauth/i, /malformed/i], gapi: [/\b401\b|without (a )?login|unauth|not signed/i, /unknown (index|issue)|missing issue|no such issue/i, /\b412\b|unknown state|invalid state/i] };

let same = 0, all = 0; const diffs = []; const tally = { sonnet: { plain: { found: 0, ff: 0 }, plugin: { found: 0, ff: 0 } }, opus: { plain: { found: 0, ff: 0 }, plugin: { found: 0, ff: 0 } } };
for (const app of Object.keys(runmap)) {
  const a = load('judged', app), b = load('judged-opus', app);
  for (const m of runmap[app]) {
    const arm = m.lab.includes('-plugin-') ? 'plugin' : 'plain';
    const ja = a.find((r) => r.run === m.run) ?? {}, jb = b.find((r) => r.run === m.run) ?? {};
    if (API[app]) {
      const cls = (j) => { const ds = j.disagreements ?? []; const hit = new Set(); for (const d of ds) for (const [id, re] of Object.entries(API[app])) if (re.test(d)) hit.add(id);
        const ff = ds.filter((d) => !Object.values(API[app]).some((re) => re.test(d)) && API_FALSE[app].some((re) => re.test(d))).length; return { hit, ff }; };
      const ca = cls(ja), cb = cls(jb);
      for (const id of Object.keys(API[app])) { all++; if (ca.hit.has(id) === cb.hit.has(id)) same++; else diffs.push({ lab: m.lab, item: id, sonnet: ca.hit.has(id) ? 'found' : 'no', opus: cb.hit.has(id) ? 'found' : 'no' }); }
      all++; if (ca.ff === cb.ff) same++; else diffs.push({ lab: m.lab, item: 'false alarms', sonnet: ca.ff, opus: cb.ff });
      tally.sonnet[arm].found += ca.hit.size; tally.opus[arm].found += cb.hit.size; tally.sonnet[arm].ff += ca.ff; tally.opus[arm].ff += cb.ff;
    } else {
      const cls = (j, ac) => (j.flagged ?? []).map(Number).includes(ac) ? 'flagged' : (j.open ?? []).map(Number).includes(ac) ? 'open' : 'neither';
      for (const ac of [...K[app][0], ...K[app][1]].sort((x, y) => x - y)) {
        all++; const x = cls(ja, ac), y = cls(jb, ac);
        if (x === y) same++; else diffs.push({ lab: m.lab, item: `AC${ac}${KEYS[app].includes(ac) ? ' (planted)' : ''}`, sonnet: x, opus: y });
        for (const [who, c] of [['sonnet', x], ['opus', y]]) if (c === 'flagged') tally[who][arm][KEYS[app].includes(ac) ? 'found' : 'ff']++;
      }
    }
  }
}
console.log(`items: ${all}, same class: ${same} (${(100 * same / all).toFixed(1)}%), differ: ${diffs.length}`);
for (const who of ['sonnet', 'opus']) console.log(`${who.padEnd(6)} plain found ${tally[who].plain.found}/123, false ${tally[who].plain.ff} | ReconQA found ${tally[who].plugin.found}/123, false ${tally[who].plugin.ff}`);
writeFileSync(join(S, 'judge-diffs.json'), JSON.stringify(diffs, null, 1));
for (const d of diffs) console.log(d.lab.padEnd(20), d.item.padEnd(16), 'sonnet:', String(d.sonnet).padEnd(8), 'opus:', d.opus);
