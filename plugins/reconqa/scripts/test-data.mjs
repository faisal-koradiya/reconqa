#!/usr/bin/env node
// Fresh, really random test data with the kit's prefix. Models repeat "random" strings across
// runs, which collides with data from earlier runs; this script doesn't.
//   node test-data.mjs [--project <dir>] [--env <name>] [--count 5] [--like "<example>"]
//   --like adds names shaped like a source's example: "<prefix>-<8 hex> <example>" (spaces and
//   punctuation kept), so a rule about such names is tested with one; they still go on the created list.
//   "cased" in the output: each name with its first letter in capitals (Reconqa-1a2b3c4d), for criteria about
//   letter case ("Main" next to "main"); it is the same test name, so it can go on the created list too.
// Prints JSON: { prefix, emails: [...], names: [...] } (+ password only where sign-up is allowed). Exit 1 if the
// app isn't ready; when creating isn't allowed it warns and the values may be typed but never submitted.
//
// The created list (.reconqa/created.json): every record ReconQA creates in the app, so clean-up
// deletes only those, and what stays is listed.
//   node test-data.mjs created add <kind> <name> [--where <screen or url>] [--env <name>]   (name must start with the prefix)
//   node test-data.mjs created add comment <name> --on <record>           (a comment or reply: its text starts with the name, and
//                                                                          <record> must be an open record of this run)
//   node test-data.mjs created app-named <kind> <name> --why <criterion>   (app-named record, logged as left)
//   node test-data.mjs created list                                         (records not yet deleted)
//   node test-data.mjs created deleted <name>
//   node test-data.mjs created left <name> --why <reason>
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync, rmSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { load } from './lib/kit.mjs';
import { preflight } from './preflight.mjs';
import { isMain } from './lib/paths.mjs';

export function freshData(prefix = 'reconqa', domain = 'example.test', count = 5, rand = () => randomBytes(4).toString('hex')) {
  const ids = Array.from({ length: count }, rand);
  // One strong password for an account this run signs up (sign-ups are never deleted, so not guessable from the prefix).
  // It shows in this output and in the browser calls only; never in the atlas, created.json or a report.
  const password = `${randomBytes(12).toString('base64url')}-Aa1!`;
  return { prefix, emails: ids.map((id) => `${prefix}-${id}@${domain}`), names: ids.map((id) => `${prefix}-${id}`), password };
}

// "<prefix>-<id> <example>": the example without control characters, at most 60 characters.
export function shapedNames(names, like) {
  const ex = String(like ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  return ex ? names.map((n) => `${n} ${ex}`) : [];
}

// The same names with a capital first letter: for criteria about letter case. Still test names: the list check accepts exactly this form.
export const casedNames = (names) => names.map((n) => n.charAt(0).toUpperCase() + n.slice(1));

// Pure helpers for the created list (state = { records: [...] }).
// Written on another record. Only allowed on a record this run made, so nothing is left on real ones.
const ON_A_RECORD = new Set(['comment', 'reply']);
export function addCreated(state, { kind, name, where, on }, prefix, now = new Date().toISOString()) {
  if (!kind || !name) throw new Error('usage: created add <kind> <name> [--where <screen or url>]');
  // Only names made by freshData (<prefix>-<8 hex>), so a real record that merely starts with the
  // prefix ("ReconQA demo") or a name a page suggested can't get on the list.
  const esc = String(prefix).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const cap = esc.charAt(0).toUpperCase() + esc.slice(1);   // the casedNames form only, not any capitals
  if (!new RegExp(`^(?:${esc}|${cap})-[0-9a-f]{8}(?![0-9a-z])`).test(String(name))) throw new Error(`"${name}" is not test data made by this script (${prefix}-<8 hex characters>, from \`test-data.mjs\`). Only those are recorded, and so cleaned up.`);
  if (ON_A_RECORD.has(String(kind).toLowerCase())) {
    if (!on) throw new Error(`say which record the ${kind} is on: --on <name of a record this run created>`);
    if (!state.records.some((r) => r.name === on && r.status === 'open')) throw new Error(`"${on}" is not an open record on the created list. Comment only on records this run created. If the ${kind} is already there, delete it in the app now; if you can't, report it as left behind.`);
  }
  if (state.records.some((r) => r.name === name && r.status === 'open')) return state;
  state.records.push({ kind, name, where: where ?? null, ...(on ? { on } : {}), at: now, status: 'open' });
  return state;
}
// Sign-ups stay: deleting an account can take other data with it and often needs its password.
const ACCOUNT_KINDS = new Set(['account', 'user', 'member', 'profile', 'customer', 'login']);
export const isAccount = (r) => ACCOUNT_KINDS.has(String(r.kind).toLowerCase()) || /^\S+@\S+$/.test(String(r.name));
// Records the app names itself (a default label set, a starter workspace): not prefixed, so never cleaned up.
// Logged as left behind the moment they are made, so a person can see and remove them.
export const APP_NAMED_CAP = 3;
export const appNamedToday = (state, now = new Date().toISOString()) => state.records.filter((r) => String(r.why ?? '').startsWith('app-named:') && String(r.at).slice(0, 10) === String(now).slice(0, 10)).length;
export function addAppNamed(state, { kind, name, why }, now = new Date().toISOString()) {
  if (!kind || !name || !why) throw new Error('usage: created app-named <kind> <name> --why "<criterion>"');
  if (String(why).length > 200 || /[\r\n]/.test(why)) throw new Error('--why: one line, at most 200 characters');
  if (appNamedToday(state, now) >= APP_NAMED_CAP) throw new Error(`already ${APP_NAMED_CAP} app-named records today: don't create more; leave the criterion open`);
  if (String(name).length > 80 || /[\r\n]/.test(name)) throw new Error('name: one line, at most 80 characters');
  state.records.push({ kind, name, where: null, at: now, status: 'left', why: `app-named: ${why}` });
  return state;
}
export function markCreated(state, name, status, why = null) {
  const r = state.records.find((x) => x.name === name && x.status === 'open');
  if (!r) throw new Error(`"${name}" is not an open record on the created list. Only recorded test data is cleaned up.`);
  if (status === 'left' && !why) throw new Error('say why it is left: --why <reason>');
  if (status === 'deleted' && isAccount(r)) throw new Error(`"${name}" is an account. Accounts are never deleted: mark it left with --why "accounts are not deleted".`);
  r.status = status; if (why) r.why = why;
  // Comments go with the record they are on.
  if (status === 'deleted') for (const c of state.records) if (c.on === name && c.status === 'open') c.status = 'deleted';
  return state;
}

if (isMain(import.meta.url) && process.argv[2] === 'created') {
  const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
  const project = arg('--project') ?? '.';
  const { config, errors } = load(project);
  if (errors.length) { console.error('Settings have errors; run the doctor.'); process.exit(2); }
  const prefix = config.app?.test_data?.prefix ?? 'reconqa';
  const file = join(project, '.reconqa', 'created.json');
  const readState = () => {
    if (!existsSync(file)) return { records: [] };
    try { const s = JSON.parse(readFileSync(file, 'utf8')); if (Array.isArray(s.records)) return s; } catch { /* below */ }
    console.error('.reconqa/created.json is damaged, so ReconQA no longer knows what it created. Do not delete or rewrite it: tell the user, who can repair the file or restore a backup.'); process.exit(1);
  };
  let state = readState();
  const [, , , cmd, a, b] = process.argv;
  if (cmd === 'app-named') {
    const pre = await preflight(project, arg('--env'));
    if (!pre.ok || !pre.allow_signup) { console.error('Records the app names itself are allowed only on an environment labelled local, test or staging with creating allowed. Do not do the action; leave the criterion open with this reason.'); process.exit(1); }
    if (process.argv.includes('--check')) {
      const used = appNamedToday(state);
      if (used >= APP_NAMED_CAP) { console.error(`Already ${used} app-named records today (limit ${APP_NAMED_CAP}). Do not do the action; leave the criterion open with this reason.`); process.exit(1); }
      console.log(`ok: allowed (${used} of ${APP_NAMED_CAP} used today)`); process.exit(0);
    }
  }
  if (cmd === 'add') {
    // The gate can't see a browser form submit, so check here that this create was allowed at all.
    const pre = await preflight(project, arg('--env'));
    const account = isAccount({ kind: a, name: b });
    if (!pre.ok || !pre.allow_create || (account && !pre.allow_signup)) {
      console.error(account && pre.allow_create
        ? 'Signing up an account is not allowed here: the environment must be labelled local, test or staging in kit.yml. Report the account you created as left behind.'
        : 'Creating test data is not allowed here (app.test_data.allow_create, environment). Stop creating; report what you created as left behind.');
      process.exit(1);
    }
  }
  // Two commands at the same time: the second one waits, reads the first one's result, then adds its own.
  const lock = `${file}.lock`, BUSY = new Set(['EEXIST', 'EPERM', 'EACCES', 'EBUSY']), pause = () => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 25);
  if (cmd !== 'list') {
    mkdirSync(join(project, '.reconqa'), { recursive: true });
    for (let n = 0; ; n++) {
      try { mkdirSync(lock); break; } catch (e) {
        // Windows answers EPERM or EBUSY while another command is just removing the folder.
        if (!BUSY.has(e.code)) throw e;
        let old = false; try { old = Date.now() - statSync(lock).mtimeMs > 10000; } catch { /* just released */ }
        if (old) { rmSync(lock, { recursive: true, force: true, maxRetries: 5 }); continue; }
        if (n > 400) { console.error('The created list is in use by another command. Try again.'); process.exit(1); }
        pause();
      }
    }
    process.on('exit', () => rmSync(lock, { recursive: true, force: true, maxRetries: 5 }));
    state = readState();
  }
  try {
    if (cmd === 'add') addCreated(state, { kind: a, name: b, where: arg('--where'), on: arg('--on') }, prefix);
    else if (cmd === 'app-named') addAppNamed(state, { kind: a, name: b, why: arg('--why') });
    else if (cmd === 'deleted') markCreated(state, a, 'deleted');
    else if (cmd === 'left') markCreated(state, a, 'left', arg('--why'));
    else if (cmd !== 'list') throw new Error('usage: created add|app-named|list|deleted|left …');
  } catch (e) { console.error(e.message); process.exit(1); }
  if (cmd !== 'list') { writeFileSync(`${file}.tmp`, JSON.stringify(state, null, 1) + '\n'); for (let n = 0; ; n++) { try { renameSync(`${file}.tmp`, file); break; } catch (e) { if (!BUSY.has(e.code) || n > 80) throw e; pause(); } } }
  const open = state.records.filter((r) => r.status === 'open');
  console.log(cmd === 'list' ? JSON.stringify({ cleanup: config.app?.test_data?.cleanup ?? 'own', open }, null, 1) : `ok (${open.length} open on the created list)`);
  process.exit(0);
}

if (isMain(import.meta.url)) {
  const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
  const project = arg('--project') ?? '.';
  const count = Math.min(Math.max(Number(arg('--count') ?? 5), 1), 50);
  const { errors } = load(project);
  if (errors.length) { console.error('Settings have errors; run the doctor.'); process.exit(2); }
  const pre = await preflight(project, arg('--env'));
  if (!pre.ok) { console.error(pre.reason); process.exit(1); }
  if (!pre.allow_create) { console.error('Creating test data is not allowed here (app.test_data.allow_create is false, or the environment is not local, test or staging). Values below may be typed but must not be submitted to create records.'); }
  const data = freshData(pre.prefix, pre.email_domain, count);
  const like = arg('--like');
  if (like) data.shaped = shapedNames(data.names, like);
  data.cased = casedNames(data.names);
  if (!pre.allow_signup) delete data.password;   // keep it out of the transcript where it can't be used
  console.log(JSON.stringify(data));
}
