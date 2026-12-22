#!/usr/bin/env node
// v8 scores from the blind reading (the score) and the hand reading, with agreement:
//   node evals/benchmark/v8/blind/score.mjs [--json]
// Inputs in this folder: scores-<app>.json (blind scorer), map-<app>.json, hand-scores.json (only the decisions the
// hand check reads differently), left-out.json; ../material/<app>/keys; ../results/runs.json (cost, database check).
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cohenKappa } from '../../../harness/stats.mjs';
const H = fileURLToPath(new URL('.', import.meta.url)), V8 = join(H, '..');
const json = (f) => JSON.parse(readFileSync(join(H, f), 'utf8'));
const APPS = ['gitea', 'vikunja', 'memos'], ARMS = ['plugin-ticketonly', 'strong-plain', 'oneline-plain'];
const LEFT = json('left-out.json'), HAND = existsSync(join(H, 'hand-scores.json')) ? json('hand-scores.json') : {};
const RUNS = JSON.parse(readFileSync(join(V8, 'results', 'runs.json'), 'utf8'));
const norm = (s) => String(s).replace(/§/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const leftImport = (app, src, kind) => (LEFT[app][kind] || []).some((x) => norm(src) === norm(x) || norm(src).startsWith(norm(x) + '.'));

function keyInfo(app) {
  const kd = join(V8, 'material', app, 'keys'), files = readdirSync(kd);
  const base = files.find((f) => !f.includes('followup') && !f.startsWith('import')).replace(/\.md$/, '');
  const names = [base, ...[1, 2, 3, 4, 5].map((n) => `${base}-followup-${n}`)];
  const t = {};
  names.forEach((n, i) => {
    const rows = readFileSync(join(kd, `${n}.md`), 'utf8').split('\n').filter((l) => /^\| *\d+ *\|/.test(l)).map((l) => l.split('|').map((c) => c.trim()));
    const skip = LEFT[app].series[String(i + 1)] || [];
    t[i + 1] = { acs: rows.map((r) => +r[1]).filter((a) => !skip.includes(a)),
      planted: rows.filter((r) => r[4] === 'mismatch').map((r) => +r[1]).filter((a) => !skip.includes(a)),
      dependent: rows.filter((r) => /depends on team answer/.test(r[5] || '')).map((r) => +r[1]).filter((a) => !skip.includes(a)) };
  });
  const imp = readFileSync(join(kd, 'import.md'), 'utf8').split('\n').filter((l) => /^\| *(T\d|Manual)/.test(l)).map((l) => l.split('|')[1].trim()).filter((s) => !leftImport(app, s, 'import'));
  return { t, outOfDate: imp };
}

// One reading (blind, or blind with the hand overrides) of one app's report.
function read(app, id, s, hand) {
  const o = hand?.[app]?.[id] || {};
  return { ...s, found: { ...s.found, ...(o.found || {}) }, false_alarm_acs: o.false_alarm_acs ?? (s.false_alarms || []).map((x) => +x.ac),
    team_answer: { ...(s.team_answer || {}), ...(o.team_answer || {}) }, asked_again: o.asked_again ?? s.asked_again,
    flagged: o.flagged ?? s.flagged };
}

export function score(useHand) {
  const res = {}, items = { found: [], false_alarm: [], import_found: [], import_false: [] };
  for (const app of APPS) {
    if (!existsSync(join(H, `scores-${app}.json`))) continue;
    const blind = json(`scores-${app}.json`), map = json(`map-${app}.json`), K = keyInfo(app);
    for (const [id, run] of Object.entries(map)) {
      const s = read(app, id, blind[id], useHand ? HAND : null), b = read(app, id, blind[id], null);
      let m;
      if ((m = run.match(/-v8-r(\d)-(.+)-t(\d)$/))) {
        const [, r, arm, tk] = m, k = K.t[tk], cell = ((res[app] ??= {})[arm] ??= {});
        const rr = (cell[`r${r}`] ??= { found: 0, planted: 0, false_alarms: 0, clean_fa: 0, applied: 0, dependent: 0, asked_again_t: [], cost_t: {}, missed: [], fa: [] });
        for (const ac of k.planted) { const f = s.found[ac] === true; rr.planted++; rr.found += f; if (!f) rr.missed.push(`t${tk} AC${ac}`); items.found.push([b.found[ac] === true, f]); }
        const fas = [...new Set(s.false_alarm_acs)].filter((ac) => k.acs.includes(ac)), bfas = new Set(b.false_alarm_acs);
        rr.false_alarms += fas.length; if (+tk === 4) rr.clean_fa += fas.length; rr.fa.push(...fas.map((ac) => `t${tk} AC${ac}`));
        for (const ac of k.acs) if (!k.planted.includes(ac) || fas.includes(ac) || bfas.has(ac)) items.false_alarm.push([bfas.has(ac), fas.includes(ac)]);
        if (+tk >= 4) { for (const ac of k.dependent) { rr.dependent++; rr.applied += s.team_answer[ac] === 'applied'; } if (s.asked_again) rr.asked_again_t.push(+tk); }
        rr.cost_t[tk] = RUNS[run.replace(/-t(\d)$/, '-t$1')]?.cost_usd ?? null;
      } else if ((m = run.match(/-v8i-r(\d)-(.+)$/))) {
        const [, r, arm] = m, cell = (((res[app] ??= {}).import ??= {})[arm] ??= {});
        const fl = (s.flagged || []).filter((x) => !leftImport(app, x.source, 'import'));
        const isOut = (x) => K.outOfDate.some((o) => norm(o) === norm(x.source));
        const found = new Set(fl.filter((x) => isOut(x) && x.names_key_difference === true).map((x) => norm(x.source)));
        const falses = [...new Set(fl.filter((x) => !isOut(x)).map((x) => norm(x.source)))];
        cell[`r${r}`] = { found: found.size, of: K.outOfDate.length, false_conflicts: falses.length, false_list: falses, missed: K.outOfDate.filter((o) => !found.has(norm(o))), cost: RUNS[run]?.cost_usd };
      } else if ((m = run.match(/-v8c2?-(.+)$/))) {
        const fl = (s.flagged || []).filter((x) => /^C\d/i.test(x.source) && !leftImport(app, x.source, 'control')); // the control key covers only its cases
        (((res[app] ??= {}).control ??= {})[m[1] === 'plugin' ? 'plugin' : m[1]] = { false_conflicts: fl.length, list: fl.map((x) => x.source), cost: RUNS[run]?.cost_usd });
      }
    }
  }
  return { res, items };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const blind = score(false), hand = score(true);
  const agree = Object.fromEntries(Object.keys(blind.items).map((k) => [k, hand.items[k].length ? cohenKappa(hand.items[k].map((x) => x[0]), hand.items[k].map((x) => x[1])) : null]));
  const out = { blind: blind.res, hand: hand.res, agreement: agree };
  if (process.argv.includes('--json')) console.log(JSON.stringify(out, null, 1));
  else for (const app of Object.keys(blind.res)) for (const arm of ARMS) for (const r of ['r1', 'r2']) {
    const x = blind.res[app][arm]?.[r]; if (!x) continue;
    console.log(`${app} ${arm} ${r}: found ${x.found}/${x.planted} FA ${x.false_alarms} (clean ${x.clean_fa}) applied ${x.applied}/${x.dependent} asked ${x.asked_again_t} missed ${x.missed} fa ${x.fa}`);
  }
}
