#!/usr/bin/env node
// The pre-registered claims (../PREREGISTRATION.md) from the blind reading, with the hand reading next to it:
//   node evals/benchmark/v8/blind/claims.mjs [--json]
import { readFileSync } from 'node:fs';
import { score } from './score.mjs';
const RUNS = JSON.parse(readFileSync(new URL('../results/runs.json', import.meta.url), 'utf8'));
const APPS = ['gitea', 'vikunja', 'memos'], ARMS = ['plugin-ticketonly', 'strong-plain', 'oneline-plain'], RS = ['r1', 'r2'];
const sum = (xs) => xs.reduce((a, b) => a + b, 0), mean = (xs) => sum(xs) / xs.length, r2 = (x) => Math.round(x * 100) / 100;

function claims(res) {
  const S = (app, arm, r) => res[app][arm][r], all = (arm, f) => sum(APPS.flatMap((a) => RS.map((r) => f(S(a, arm, r)))));
  const per = (arm, f) => Object.fromEntries(APPS.map((a) => [a, sum(RS.map((r) => f(S(a, arm, r))))]));
  const miss = (x) => x.planted - x.found, fa = (x) => x.false_alarms;
  const c1 = APPS.flatMap((a) => RS.map((r) => ({ app: a, round: r, reconqa: miss(S(a, 'plugin-ticketonly', r)), careful: miss(S(a, 'strong-plain', r)), oneline: miss(S(a, 'oneline-plain', r)) })));
  const series = (arm) => APPS.flatMap((a) => RS.map((r) => S(a, arm, r)));
  const pc = series('plugin-ticketonly').map((x) => x.cost_t);
  const early = mean(pc.flatMap((c) => [c[1], c[2], c[3]])), late = mean(pc.flatMap((c) => [c[4], c[5], c[6]]));
  const imp = (arm) => APPS.flatMap((a) => RS.map((r) => res[a].import[arm][r]));
  const ctl = APPS.map((a) => ({ app: a, reconqa: res[a].control.plugin.false_conflicts, careful: res[a].control['strong-plain'].false_conflicts }));
  const out = {
    1: { pass: c1.every((x) => x.reconqa <= x.careful + 1 && x.reconqa <= x.oneline + 1), misses: c1 },
    2: { pass: all('plugin-ticketonly', fa) <= all('strong-plain', fa), reconqa: all('plugin-ticketonly', fa), careful: all('strong-plain', fa), per_app: { reconqa: per('plugin-ticketonly', fa), careful: per('strong-plain', fa) } },
    3: { pass: all('plugin-ticketonly', fa) <= all('oneline-plain', fa), reconqa: all('plugin-ticketonly', fa), oneline: all('oneline-plain', fa), per_app: { oneline: per('oneline-plain', fa) } },
    4: { pass: all('plugin-ticketonly', (x) => x.clean_fa) <= 1, reconqa: all('plugin-ticketonly', (x) => x.clean_fa), careful: all('strong-plain', (x) => x.clean_fa), oneline: all('oneline-plain', (x) => x.clean_fa) },
    5: Object.fromEntries(ARMS.map((arm) => [arm, all(arm, (x) => x.applied) + ' of ' + all(arm, (x) => x.dependent)])),
    6: Object.fromEntries(ARMS.map((arm) => [arm, series(arm).filter((x) => x.asked_again_t.length).length + ' of 6 series'])),
    7: { pass: late < early, mean_t1_3: r2(early), mean_t4_6: r2(late) },
    8: { reconqa_found: mean(imp('plugin').map((x) => x.found)), careful_found: mean(imp('strong-plain').map((x) => x.found)),
         reconqa_false: mean(imp('plugin').map((x) => x.false_conflicts)), careful_false: mean(imp('strong-plain').map((x) => x.false_conflicts)),
         per_run: Object.fromEntries(APPS.map((a) => [a, { reconqa: RS.map((r) => res[a].import.plugin[r].found + '/' + res[a].import.plugin[r].of + ' f' + res[a].import.plugin[r].false_conflicts), careful: RS.map((r) => res[a].import['strong-plain'][r].found + '/' + res[a].import['strong-plain'][r].of + ' f' + res[a].import['strong-plain'][r].false_conflicts) }])) },
    9: { pass: sum(ctl.map((x) => x.reconqa)) <= 1, control: ctl },
    found: Object.fromEntries(ARMS.map((arm) => [arm, { total: all(arm, (x) => x.found) + ' of ' + all(arm, (x) => x.planted), per_app: per(arm, (x) => x.found) }])),
  };
  out[5].pass = +out[5]['plugin-ticketonly'].split(' ')[0] >= 32;
  out[6].pass = +out[6]['plugin-ticketonly'].split(' ')[0] <= 2;
  out[8].pass = out[8].reconqa_found >= out[8].careful_found && out[8].reconqa_false <= out[8].careful_false;
  return out;
}

function costs() {
  const arm = (run) => /plugin/.test(run) ? 'reconqa' : /strong-plain/.test(run) ? 'careful' : 'oneline';
  const kind = (run) => /-v8i-/.test(run) ? 'import' : /-v8c2?-/.test(run) ? 'control' : 'series';
  const t = {};
  for (const [run, m] of Object.entries(RUNS)) { const k = `${kind(run)} ${arm(run)}`; t[k] = r2((t[k] || 0) + m.cost_usd); }
  const plugin = Object.entries(RUNS).filter(([r]) => /plugin/.test(r));
  return { by_kind_arm: t, total_runs: r2(sum(Object.values(RUNS).map((m) => m.cost_usd))),
    reconqa_db: { runs: plugin.length, deleted: sum(plugin.map(([, m]) => m.records.deleted)), changed_runs: plugin.filter(([, m]) => m.records.changed).length,
      changed: [...new Set(plugin.flatMap(([, m]) => m.changed.map((c) => c.replace(/^(\w+):.*\[/, '$1 ['))))] } };
}

const blind = claims(score(false).res), hand = claims(score(true).res), out = { blind, hand, costs: costs() };
if (process.argv.includes('--json')) console.log(JSON.stringify(out, null, 1));
else { for (const k of Object.keys(blind)) console.log(k, JSON.stringify(blind[k]), '\n   hand:', JSON.stringify(hand[k]) === JSON.stringify(blind[k]) ? 'same' : JSON.stringify(hand[k])); console.log(JSON.stringify(out.costs, null, 1)); }
