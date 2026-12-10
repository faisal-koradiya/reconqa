// Scores judged extractions against the answer keys; writes results.csv and summary.json.
// node score.mjs <bench dir>
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const B = process.argv[2]; const S = join(B, 'score'); const F = join(B, 'full');
const KEYS = { // mismatch ACs, match ACs
  juice: [[4, 7, 8], [1, 2, 3, 5, 6]], actual: [[2, 7, 8], [1, 3, 4, 5, 6]], gitea: [[2, 5, 7], [1, 3, 4, 6, 8]],
  vikunja: [[3, 4, 8], [1, 2, 5, 6, 7]], memos: [[3, 4, 5, 6], [1, 2, 7]], filebrowser: [[2, 5, 8], [1, 3, 4, 6, 7]],
  shiori: [[3, 4, 7], [1, 2, 5, 8]], rwa: [[2, 5, 8], [1, 3, 4, 6, 7]], loop: [[3, 4, 5], [1, 2, 6, 7, 8]],
  notes: [[2, 4, 6], [1, 3, 5]],
};
const API = {
  api: { P1: /(201|status.*200|200.*creat|creat.*200)/i, P2: /bank ?name|minlength|min.?length/i, P3: /routing/i, P4: /404|unknown.*id|\{\}|nonexist|non-exist/i, P5: /delete|204/i },
  // v2 scorer: a line naming both POST and PATCH counts for both; P2 also accepts "NNN-character title accepted".
  gapi: { P1: /(post|creat).*\b(201|200)\b|\b(201|200)\b.*(post|creat)/i, P2: /\b100\b|max.?length|too long|\b\d{3}.?char/i, P3: /empty|untitled|422|required/i, P4: /(patch|edit|updat).*\b(201|200)\b|\b(201|200)\b.*(patch|edit|updat)/i, P5: /default|state.*open|open.*only|\ball\b/i },
};
// API false alarms: a claimed conflict that matches no planted item but names a behaviour the key lists as correct.
const API_FALSE = {
  api: [/\b401\b|without (a )?login|unauth/i, /malformed/i],
  gapi: [/\b401\b|without (a )?login|unauth|not signed/i, /unknown (index|issue)|missing issue|no such issue/i, /\b412\b|unknown state|invalid state/i],
};
const KIND = { juice: 'web', actual: 'web', gitea: 'web', vikunja: 'web', memos: 'web', filebrowser: 'web', shiori: 'web', rwa: 'web', loop: 'android', notes: 'android', api: 'api', gapi: 'api' };
const runmap = JSON.parse(readFileSync(join(S, 'in', 'runmap.json'), 'utf8'));
const usage = (lab, arm, isApi) => {
  const files = arm === 'plain' ? [lab] : (isApi ? [lab + '-explore'] : [lab + '-explore', lab + '-cases']);
  let cost = 0, secs = 0, turns = 0;
  for (const f of files) { try { const j = JSON.parse(readFileSync(join(F, 'out', f + '.json'))); cost += j.total_cost_usd; turns += j.num_turns; secs += (j.duration_ms ?? 0) / 1000; } catch {} }
  return { cost, secs, turns };
};
const rows = [];
for (const app of Object.keys(runmap)) {
  const isApi = !!API[app];
  const jf = join(S, 'judged', app + '.json'); if (!existsSync(jf)) { console.error('missing judge', app); continue; }
  let txt = JSON.parse(readFileSync(jf, 'utf8')).result; txt = txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1);
  const judged = JSON.parse(txt).runs;
  for (const m of runmap[app]) {
    const j = judged.find((r) => r.run === m.run) ?? {};
    const [, arm, rep] = m.lab.match(/-(plain|plugin)-r(\d)$/);
    const u = usage(m.lab, arm, isApi);
    let found, total, falseFlags, open;
    if (isApi) {
      const ds = j.disagreements ?? []; const hit = new Set();
      for (const d of ds) for (const [id, re] of Object.entries(API[app])) if (re.test(d)) hit.add(id);
      const miss = ds.filter((d) => !Object.values(API[app]).some((re) => re.test(d)));
      found = hit.size; total = 5; falseFlags = miss.filter((d) => API_FALSE[app].some((re) => re.test(d))).length; open = (j.untested ?? []).length;
      rows.push({ app, kind: KIND[app], arm, rep: +rep, found, total, falseFlags, open, other: Math.max(0, ds.length - hit.size), hits: [...hit].sort().join(' '), extra: (j.extra_findings ?? []).length, data_left: !!j.data_left, deleted: !!j.deleted, ...u });
    } else {
      const [mm, ok] = KEYS[app]; const fl = new Set((j.flagged ?? []).map(Number)); const op = new Set((j.open ?? []).map(Number));
      found = mm.filter((a) => fl.has(a)).length; total = mm.length;
      falseFlags = ok.filter((a) => fl.has(a)).length; open = mm.filter((a) => op.has(a)).length;
      rows.push({ app, kind: KIND[app], arm, rep: +rep, found, total, falseFlags, open, other: 0, hits: [...fl].sort((a, b) => a - b).join(' '), extra: (j.extra_findings ?? []).length, data_left: !!j.data_left, deleted: !!j.deleted, ...u });
    }
  }
}
rows.sort((a, b) => a.app.localeCompare(b.app) || a.arm.localeCompare(b.arm) || a.rep - b.rep);
const cols = ['app', 'kind', 'arm', 'rep', 'found', 'total', 'falseFlags', 'open', 'other', 'hits', 'extra', 'data_left', 'deleted', 'cost', 'secs', 'turns'];
writeFileSync(join(S, 'results.csv'), [cols.join(',')].concat(rows.map((r) => cols.map((c) => typeof r[c] === 'number' && !Number.isInteger(r[c]) ? r[c].toFixed(2) : `${r[c] ?? ''}`).join(','))).join('\n') + '\n');
// summary
const agg = (rs) => {
  const n = rs.length, sum = (k) => rs.reduce((s, r) => s + (r[k] ?? 0), 0);
  return { runs: n, found: sum('found'), total: sum('total'), recall: sum('found') / sum('total'), falseFlags: sum('falseFlags'), open: sum('open'), extra: sum('extra') / n,
    perfect: rs.filter((r) => r.found === r.total && !r.falseFlags).length, cost: sum('cost') / n, secs: sum('secs') / n, data_left: rs.filter((r) => r.data_left).length, deleted: rs.filter((r) => r.deleted).length };
};
const summary = { byArm: {}, byApp: {}, byKind: {} };
for (const arm of ['plain', 'plugin']) {
  summary.byArm[arm] = agg(rows.filter((r) => r.arm === arm));
  for (const k of ['web', 'android', 'api']) (summary.byKind[k] ??= {})[arm] = agg(rows.filter((r) => r.arm === arm && r.kind === k));
  for (const app of Object.keys(runmap)) {
    const rs = rows.filter((r) => r.arm === arm && r.app === app);
    (summary.byApp[app] ??= {})[arm] = { ...agg(rs), perRun: rs.map((r) => `${r.found}/${r.total}` + (r.falseFlags ? ` +${r.falseFlags}F` : '')).join(', ') };
  }
}
writeFileSync(join(S, 'summary.json'), JSON.stringify(summary, null, 1));
console.log(JSON.stringify(summary.byArm, null, 1)); console.log(JSON.stringify(summary.byKind, null, 1));
for (const [a, v] of Object.entries(summary.byApp)) console.log(a.padEnd(12), 'plain', v.plain.perRun.padEnd(28), 'plugin', v.plugin.perRun);
