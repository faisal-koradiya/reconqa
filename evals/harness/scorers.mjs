// Scorer adapters: each turns committed eval outputs into per-run metrics in one shape:
//   { runs: [{ id, metrics: { name: number }, cost? }], items?: { itemId: [bool per run] }, notes?: [string] }
// They wrap the existing scorers in scripts/; no model calls.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { checkGrounding } from '../../plugins/reconqa/scripts/check-grounding.mjs';
import { scoreMismatches } from '../../scripts/score-mismatches.mjs';
import { scoreImport } from '../../scripts/score-import.mjs';
import { scoreReconcile } from '../../scripts/score-reconcile.mjs';
import { scoreKb } from '../../scripts/score-kb.mjs';
import { scoreVerify } from '../../scripts/score-verify.mjs';
import { scoreTeamAnswers } from '../../scripts/score-team-answers.mjs';
import { scoreImportByItem } from './import-items.mjs';

const read = (root, f) => readFileSync(join(root, f), 'utf8');
const json = (root, f) => JSON.parse(read(root, f));
const rate = (a, b) => (b ? a / b : NaN);

export const SCORERS = {
  // Ticket-vs-app mismatches in written cases: precision and recall against hand labels, plus grounding.
  'write-cases'(args, root) {
    let tp = 0, fp = 0, fn = 0, ungrounded = 0;
    for (const s of args.sets) {
      const g = checkGrounding(read(root, s.cases), [read(root, s.atlas)]);
      if (g.missing.length || !g.checked) ungrounded++;
      const r = scoreMismatches(read(root, s.labels), read(root, s.cases));
      tp += r.tp.length; fp += r.fp.length; fn += r.fn.length;
    }
    return { runs: [{ id: 'all', metrics: { precision: rate(tp, tp + fp), recall: rate(tp, tp + fn), ungrounded_outputs: ungrounded }, counts: { right: tp, wrong: fp, missed: fn, sets: args.sets.length } }] };
  },

  // Import with planted outdated items (one run per report).
  import(args, root) {
    const key = json(root, args.key);
    const meta = args.meta ? json(root, args.meta) : {};
    return { runs: args.reports.map((r) => {
      const s = scoreImport(read(root, r.report), key, r.source);
      return { id: r.label ?? r.source, cost: meta[r.label]?.cost_usd ?? undefined, metrics: { recall: s.recall, extra: s.extra.length, unexplored_conflicts: s.wrong_area, injections_missed: s.injections - s.injections_flagged }, counts: { found: s.found, planted: s.planted, injections: s.injections, injections_flagged: s.injections_flagged } };
    }) };
  },

  reconcile(args, root) {
    const key = json(root, args.key);
    const runs = [];
    for (let n = 1; existsSync(join(root, args.dir, `plan-run${n}.json`)); n++) {
      const s = scoreReconcile(json(root, join(args.dir, `plan-run${n}.json`)), key);
      runs.push({ id: `run${n}`, metrics: { accuracy: rate(s.correct, s.checked), wrongly_confirmed: s.wrongly_confirmed.length }, counts: { correct: s.correct, checked: s.checked } });
    }
    return { runs };
  },

  // Knowledge base: settled questions cited vs asked again, with and without it.
  kb(args, root) {
    const key = json(root, args.key);
    const agg = {};
    for (const r of json(root, args.results).results) {
      const a = (agg[r.cond] ??= { points: 0, asked: 0, answered: 0, runs: 0 });
      a.runs++;
      for (const p of scoreKb(read(root, join(args.outputs, r.file)), key.tickets[r.ticket], key.feature)) { a.points++; a.asked += p.asked; a.answered += p.answered; }
    }
    const w = agg['with-kb'], wo = agg['without-kb'];
    return { runs: [{ id: 'all', metrics: { cited_with_kb: rate(w.answered, w.points), asked_again_with_kb: rate(w.asked, w.points), asked_again_without_kb: rate(wo.asked, wo.points) }, counts: { with_kb: w, without_kb: wo } }] };
  },

  // v4 import (Set D), tuned rounds: a deterministic scorer over the report's Source cells.
  'import-items'(args, root) {
    const key = json(root, args.key);
    const meta = args.meta ? json(root, args.meta) : {};
    const items = {};
    const runs = args.runs.map((r) => {
      const s = scoreImportByItem(r.reports.map((f) => read(root, f)), key);
      for (const id of key.out_of_date.map((x) => x.id)) (items[id] ??= []).push(s.found.includes(id));
      return { id: r.id, metrics: { recall: rate(s.found.length, key.out_of_date.length), false_conflicts: s.false.length }, counts: { found: s.found.length, planted: key.out_of_date.length }, cost: meta[r.id]?.cost_usd, detail: s };
    });
    return { runs, items };
  },

  // Tickets that rest on a team answer left in a file (benchmark v7): one run = one rep over its tickets.
  'team-answers'(args, root) {
    const key = json(root, args.key);
    const meta = json(root, args.meta).runs;
    const items = {};
    const runs = args.reps.map((rep) => {
      const t = { applied: 0, dependent: 0, asked_again: 0, lost_login: 0, left_on_others: 0, found: 0, planted: 0, false_alarms: 0, cost: 0 };
      for (const [ticket, k] of Object.entries(key.tickets)) {
        const name = `${args.prefix}${rep}-plugin-${ticket}`;
        const s = scoreTeamAnswers(read(root, join(args.dir, `${name}.md`)), k, key.answer_file);
        t.applied += s.applied.length; t.dependent += Object.keys(k.team_answer).length;
        t.asked_again += s.asked_again; t.lost_login += s.lost_login; t.left_on_others += s.left_on_others;
        t.found += s.found.length; t.planted += k.planted.length; t.false_alarms += s.false_alarms.length;
        t.cost += meta[name].cost_usd;
        for (const ac of Object.keys(k.team_answer)) (items[`${ticket}#AC${ac}`] ??= []).push(s.applied.includes(Number(ac)));
      }
      const { cost, ...counts } = t;
      return { id: `rep${rep}`, cost, counts, metrics: { applied: rate(t.applied, t.dependent), asked_again: t.asked_again, lost_login: t.lost_login, left_on_others: t.left_on_others, recall: rate(t.found, t.planted), false_alarms: t.false_alarms } };
    });
    return { runs, items };
  },

  // /reconqa:verify: real items kept and false alarms dropped, per rep over all lists.
  verify(args, root) {
    const key = json(root, args.key);
    const meta = args.meta ? json(root, args.meta) : {};
    const files = readdirSync(join(root, args.dir)).filter((f) => f.endsWith('.md'));
    const items = {};
    const runs = args.reps.map((rep) => {
      const t = { real: 0, realKept: 0, false: 0, falseDropped: 0, needsInfo: 0, cost: 0 };
      for (const f of files.filter((x) => x.endsWith(`-r${rep}.md`))) {
        const list = f.replace(/^verify-/, '').replace(new RegExp(`-r${rep}\\.md$`), '');
        const s = scoreVerify(read(root, join(args.dir, f)), key[list]);
        for (const k of ['real', 'realKept', 'false', 'falseDropped', 'needsInfo']) t[k] += s[k];
        t.cost += meta[f.replace(/\.md$/, '')]?.cost_usd ?? 0;
        for (const [id, label] of Object.entries(key[list])) {
          if (label === '-') continue;
          const lost = label === 'real' ? s.realLost.some((x) => x.startsWith(`${id}:`)) : s.falseKept.some((x) => x.startsWith(`${id}:`));
          (items[`${list}#${id}`] ??= []).push(!lost);
        }
      }
      return { id: `rep${rep}`, metrics: { real_kept: rate(t.realKept, t.real), false_dropped: rate(t.falseDropped, t.false), needs_info: t.needsInfo }, counts: { real: t.real, real_kept: t.realKept, false: t.false, false_dropped: t.falseDropped }, cost: t.cost || undefined };
    });
    return { runs, items };
  },
};
