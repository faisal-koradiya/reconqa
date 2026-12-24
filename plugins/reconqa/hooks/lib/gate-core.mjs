// ReconQA write gate: pure decision logic, shared by the PreToolUse and PostToolUse hooks.
// decide(input, { projectDir }) -> { decision: 'none'|'allow'|'ask'|'deny', reason, fingerprint? }
// 'none' = ReconQA has no opinion (normal Claude Code permissions apply).
// Threat model: stops mistakes (wrong target, duplicate, delete, unreviewed write, leaked secret),
// not a determined attacker with a shell.
import { existsSync, readFileSync, readdirSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, dirname, basename } from 'node:path';
import { realPath, samePath } from '../../scripts/lib/paths.mjs';
import { fileURLToPath } from 'node:url';
import { readCompiled, looksSecret } from '../../scripts/lib/kit.mjs';
import { findProject } from './find-project.mjs';
import { loadAppMaps, driverPrefixes, TM_ADAPTERS } from '../../scripts/lib/app-maps.mjs';
import { ANSWER_FILE } from '../../scripts/lib/team-answers.mjs';
import { loadConnectors, isDelete, validPrefix, deleteArg } from '../../scripts/lib/connectors.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ADAPTERS = resolve(HERE, '..', '..', 'adapters', 'tracker');
export const USED_FILE = join('.reconqa', 'pending', 'used.jsonl');

const FILE_TOOLS = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit']);
const PENDING = /\.reconqa[\\/]+pending\b/;
const KIT_FILE = /\.reconqa[\\/]+kit(\.local)?\.ya?ml\b/;
// Connector descriptions say which tools of a team server may read and write, and where a key is sent.
const CONNECTOR_FILE = /\.reconqa[\\/]+connectors\b/;
const CONNECTOR_ASK = 'ReconQA: this changes a connector description (.reconqa/connectors/): which tools of a team server may be used, and the address its key is sent to. Check it before approving.';
// The created list decides what clean-up may delete: only test-data.mjs writes it.
const CREATED_LIST = /\.reconqa[\\/]+created\.json\b/;
// Files ReconQA made for upload checks: only scripts/test-file.mjs or the Write tool put something there.
export const TEST_FILES = join('.reconqa', 'test-files');
const TEST_FILES_RE = /\.reconqa[\\/]+test-files\b/;
export const MAX_TEST_FILE = 30 * 1024 * 1024;
// Pages (atlas, cases, reports) never belong in .reconqa/, which holds only config and hook state.
const PAGE_IN_CONFIG = /(^|[\\/])\.reconqa[\\/](.*[\\/])?[^\\/]*\.md$/i;
const SHELL_FILE_WRITE = /(>|\btee\b|\bsed\b[^|;&]*\s(?:-[a-zA-Z]*i|--in-place)|\bperl\s+-[a-z]*i|\bmv\b|\bcp\b|\brm\b|\btruncate\b|Set-Content|Out-File|Add-Content|\b(node|nodejs|python3?|perl|ruby|deno|bun|php)\b[^|;&]*\s(-e|-c|-p|-r|--eval|--print)\b)/i;
// ReconQA's own scripts that write the knowledge base or convert pre-UI text. They are asked like a
// file edit (the skill shows a dry run first; the gate makes sure the user really saw it).
const SCRIPT_WRITES = [
  [/\bkb\.mjs\b[^|;&]*\s(add-decision|add-issue|add-risk|new-feature|init|add\s+(?:cases|bugs|decisions|notes))\b/, 'kb'],
  [/\bkit\.mjs\b[^|;&]*\sadd-rule\b/, 'rule'],
  [/\breconcile\.mjs\b[^|;&]*\sapply\b/, 'reconcile'],
];
// gh with its options before or after the subject: `gh -R o/r issue create`, `gh issue -R o/r create`.
const GH_OPTS = '(?:\\s+-{1,2}[\\w-]+(?:[\\s=]+[^\\s-]\\S*)?)*';
const gh = (what, verbs) => new RegExp(`\\bgh${GH_OPTS}\\s+${what}${GH_OPTS}\\s+(?:${verbs})\\b`, 'i');
// Shell routes that write to a tracker or repo host. Pattern checks stop mistakes, not attackers.
const SHELL_WRITES = [
  gh('issue', 'create|edit|close|reopen|delete|comment|transfer|lock|unlock|pin|unpin|develop'),
  gh('pr', 'create|edit|close|merge|comment|review|ready|reopen'),
  gh('(?:repo|release|label|gist|secret|variable|ssh-key|gpg-key|cache|ruleset|project)', 'create|edit|delete|remove|set|upload|rename|archive|clone-to|sync|transfer|add'),
  gh('workflow', 'run|enable|disable'), gh('run', 'rerun|cancel|delete'),
  /\bgh\b[^|;&]*\sapi\b[^|;&]*(-X[\s=]*|--method[\s=]+)(POST|PUT|PATCH|DELETE)\b/i,
  /\bgh\b[^|;&]*\sapi\b[^|;&]*\s(-[fF]|--field\b|--raw-field\b|--input\b)/,
  /\bcurl\b[^|;&]*(\s-[a-zA-Z]*X[\s=]*|--request[\s=]+)(POST|PUT|PATCH|DELETE)\b/i,
  /\bcurl\b[^|;&]*\s(--data[a-z-]*|--form(-string)?|--json|--upload-file)(\s|=)/i,
  // -d, -F, -T, also with their value attached (-d@bug.json) or after flags without a value (-sSd).
  /\bcurl\b[^|;&]*\s-[fsSkLgiIvGNaOJRjlnpq0-9#]*[dFT]/,
  /\bwget\b[^|;&]*--(post-data|post-file|method|body-data|body-file)\b/i,
  /\b(http|https|xh|xhs)\s+(POST|PUT|PATCH|DELETE)\s/i,
  /\b(Invoke-RestMethod|Invoke-WebRequest|irm|iwr)\b[^|;&]*-Method\s+(Post|Put|Patch|Delete)\b/i,
];
// Shell routes that write to a device or message broker. ReconQA drives devices only through a
// driver whose tool map the gate checks (after launch), never through raw shell commands.
const DEVICE_WRITES = [
  // adb: anything that installs, pushes, pulls files, runs a shell, reads all logs or changes the device.
  // Only devices, get-state and version pass (logcat and bugreport can hold other apps' personal data).
  /\badb\b[^|;&]*\s(install|install-multiple|install-multi-package|uninstall|push|sync|shell|exec-out|exec-in|reboot|reboot-bootloader|root|unroot|remount|sideload|disable-verity|enable-verity|emu|restore|tcpip|usb|forward|reverse|pull|backup|bugreport|connect|pair|jdwp|logcat)\b/i,
  // MQTT publish clients.
  /\b(mosquitto_pub|mosquitto_rr)\b/i,
  /\b(mqtt|mqttx|mqtt-cli)\s+(pub|publish)\b/i,
  // Serial ports: redirect, tee or dd into a port device; terminal programs opened on a port; port setup.
  /(>|\btee\b(\s+-a)?|\bof=)\s*\/dev\/(tty(USB|ACM|S|AMA|THS|SAC|mxc)\w*|(tty|cu)\.[\w.-]+|serial\/\S+|rfcomm\d+)/i,
  /(^|[\s;&|(])(picocom|minicom|microcom|screen|cu|socat|miniterm(\.py)?|pyserial-miniterm|putty|plink)\s[^|;&]*(\/dev\/(tty|cu|serial|rfcomm)|\bCOM\d+\b)/i,
  /\bstty\b[^|;&]*\s-[fF]\s*\/dev\//,
  />\s*\\?\\?\.?\\?COM\d+\b/i,
  /\bmode\s+COM\d+/i,
  /\bSystem\.IO\.Ports\.SerialPort\b/i,
];
// Shell commands that print environment variables. The API driver's test-account values may be in
// the environment; Claude must never read them (they are for the driver only).
const ENV_DUMP = /\bprintenv\b|(^|[;&|(]\s*)((\/usr)?(\/bin\/)?env|set|export|typeset|declare|compgen)(\s+-[a-z]+)*\s*($|[;&|)>])|\bdeclare\s+-[a-z]*[px]|\btypeset\s+-[a-z]*x|\bcompgen\s+-[a-z]*[ev]|\bps\b[^|;&]*\s-?[a-z]*e[a-z]*w|\bps\s+[a-z]*e[a-z]*\b|\benviron\b|process\s*(\.|\[)\s*['"`]?env|os\.environ|getenv|%ENV|\bENV\s*[\[.]|\bp\s+ENV\b|\$env:|\benv:[\\/]|Get-ChildItem\s+env:|\bdir\s+env:|\[Environment\]::/i;
const ENV_DENY = 'ReconQA blocks shell commands that print environment variables: they can hold the API test account\'s login. The API driver reads them itself; nothing else needs them.';
function credentialNames(project) {
  const c = readCompiled(project);
  if (!c.ok) return [];
  const a = c.config.app?.api ?? {};
  // Names were validated by the schema; re-check so a bad value cannot become a broken regex.
  const conn = loadConnectors(project).flatMap((x) => [x.spec?.api?.auth?.key_env, x.spec?.api?.auth?.user_env]);
  return [a.token_env, ...Object.values(a.login?.body_env ?? {}), ...conn].filter((n) => typeof n === 'string' && /^[A-Z_][A-Z0-9_]*$/.test(n));
}

// Quoted text can hold ; & and | ("application/json; charset=utf-8"), which would end a command too early.
const QUOTED = /"(?:\\[\s\S]|[^"\\])*"|'[^']*'/g;
const unquote = (cmd) => cmd.replace(/\\\r?\n/g, ' ').replace(QUOTED, (q) => q.slice(1, -1).replace(/[|;&\n]/g, ' '));
// The single commands of a line, each with its quoted text blanked out in .bare (same length).
function commands(cmd) {
  const s = cmd.replace(/\\\r?\n/g, '  '), bare = s.replace(QUOTED, (q) => q[0] + 'x'.repeat(q.length - 2) + q[0]), out = [];
  let at = 0;
  for (const m of [...bare.matchAll(/[|;&\n]+/g), { index: s.length, 0: '' }]) { out.push({ text: s.slice(at, m.index), bare: bare.slice(at, m.index) }); at = m.index + m[0].length; }
  return out;
}

const EMAIL = /\b[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}\b/g;

const canonical = (v) => Array.isArray(v) ? v.map(canonical)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])])) : v;
// Content fingerprint: the same payload sent through two different tools is still a duplicate.
export const fingerprint = (input, ignore = []) => createHash('sha256')
  .update(JSON.stringify(canonical(Object.fromEntries(Object.entries(input).filter(([k]) => !ignore.includes(k)))))).digest('hex');

const deny = (reason) => ({ decision: 'deny', reason: `ReconQA: ${reason}` });
const none = () => ({ decision: 'none' });

function adapters() {
  const out = {};
  for (const f of readdirSync(ADAPTERS).filter((x) => x.endsWith('.json'))) out[f.slice(0, -5)] = JSON.parse(readFileSync(join(ADAPTERS, f), 'utf8'));
  return out;
}
const opName = (tool) => tool.slice(tool.lastIndexOf('__') + 2);

// Claude Code shows the call's whole input in the same question, but folds this reason text after
// about 11 lines. So long fields get their start and size here, never a silent cut.
const LONG = 200;
function summarise(op, input, repo) {
  const parts = [`${op} on ${repo}`];
  for (const [k, v] of Object.entries(input)) {
    if (k === 'owner' || k === 'repo' || k === 'cloudId') continue;
    const s = typeof v === 'string' ? v : JSON.stringify(v);
    const flat = s.replace(/\s+/g, ' ');
    parts.push(`${k}: ${s.length > LONG ? `${flat.slice(0, 120)} … [only the start: the full text is ${s.length} characters; scroll up in this question to read it all]` : flat}`);
  }
  return parts.join(' · ');
}

// Secrets and real people's email addresses must not leave the machine in a filed issue.
export function sensitive(input, testDomain = 'example.test') {
  const strings = [];
  const walk = (v) => { if (typeof v === 'string') strings.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(input);
  for (const s of strings) {
    if (looksSecret(s)) return 'it contains something that looks like a secret (token, key or password in a URL)';
    for (const m of s.matchAll(EMAIL)) {
      const domain = m[0].split('@')[1].toLowerCase();
      if (domain !== testDomain && !domain.endsWith(`.${testDomain}`) && !/(^|\.)users\.noreply\.github\.com$/.test(domain)) return `it contains an email address that is not test data (${m[0].replace(/^(.).*@/, '$1…@')})`;
    }
  }
  return null;
}

// The knowledge base steers future cases and bug checks, so every change to it is shown first.
const KB_ASK = 'ReconQA: this changes the knowledge base (decisions, known issues, feature rules). What is written there steers future test cases, so check the change before approving.';
function kbPattern(project) {
  let dir = 'qa/kb';
  try { const c = readCompiled(project); if (c.ok && c.config.output?.kb) dir = c.config.output.kb; } catch { /* default */ }
  const parts = dir.split(/[\\/]+/).filter((x) => x && x !== '.').map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`(^|[\\\\/\\s'"=])${parts.join('[\\\\/]+(?:\\.[\\\\/]+)*')}([\\\\/]|$|[\\s'"])`);
}

// Cases written before the screen existed (header "Atlas: none yet") carry ‹expected: …› text from
// the ticket. Only reconcile.mjs may turn it into «…» after finding it in the atlas.
const PRE_UI_ASK = 'ReconQA: this adds «…» screen text to (or removes the "Atlas: none yet" header from) cases written before the screen existed. Only /reconqa:reconcile should do that, after finding the text in the atlas. Approve only if you checked the text on the real screen.';
const marks = (s) => (String(s ?? '').match(/«[^»\n]+»/g) ?? []).length;
function addsUiMarksToPreUi(tool, args, target, project) {
  const preUi = (t) => /\bAtlas:\s*none yet\b/i.test(String(t ?? '').split('\n').slice(0, 6).join('\n'));
  let current = null;
  try { const f = resolve(project, target); if (existsSync(f)) current = readFileSync(f, 'utf8'); } catch { /* unreadable: treat as new */ }
  if (tool === 'Write') return (preUi(current) && (!preUi(args.content) || marks(args.content) > marks(current))) || (preUi(args.content) && marks(args.content) > marks(current));
  if (!preUi(current)) return false;
  // Removing the "Atlas: none yet" header is how a later edit could add «» unasked: ask for that too.
  const dropsHeader = (o, n) => /Atlas:\s*none yet/i.test(String(o ?? '')) && !/Atlas:\s*none yet/i.test(String(n ?? ''));
  if (tool === 'Edit') return marks(args.new_string) > marks(args.old_string) || dropsHeader(args.old_string, args.new_string);
  if (tool === 'MultiEdit') return (args.edits ?? []).some((e) => marks(e?.new_string) > marks(e?.old_string) || dropsHeader(e?.old_string, e?.new_string));
  return false;
}

// A test app whose data ReconQA may create: allowed in the settings, no environment marked production or left
// without a kind, and the app's own address is one of them (or this machine).
export function isTestApp(app = {}) {
  if (app.test_data?.allow_create !== true || !app.url) return false;
  const envs = app.environments ?? [];
  if (envs.some((e) => !['local', 'test', 'staging'].includes(e?.kind))) return false;
  try { if (['localhost', '127.0.0.1', '[::1]'].includes(new URL(app.url).hostname)) return true; } catch { return false; }
  return envs.some((e) => e.url === app.url);
}
// Null when every file is one ReconQA made for this test; otherwise why not.
function testFilesProblem(paths, project, testDomain) {
  const dir = realPath(join(project, TEST_FILES));
  if (!dir) return 'it is not in .reconqa/test-files/';
  for (const p of paths) {
    if (typeof p !== 'string' || resolve(p) !== resolve('/', p)) return 'the path is not a full path';
    try {
      const st = lstatSync(p);
      if (!st.isFile() || st.nlink > 1) return `${basename(p)} is a link or not a plain file`;
      if (!samePath(dirname(realPath(p) ?? p), dir)) return `${basename(p)} is not in .reconqa/test-files/`;
      if (st.size > MAX_TEST_FILE) return `${basename(p)} is larger than 30 MB`;
      const text = readFileSync(p, 'latin1');
      if (looksSecret(text)) return `${basename(p)} contains something that looks like a secret`;
      // A text file (no zero bytes) with real people's addresses is not test data.
      if (!text.includes('\0') && sensitive(text, testDomain)) return `${basename(p)} contains an email address that is not test data`;
    } catch { return `${basename(p)} can't be read`; }
  }
  return null;
}
// Steps that need a yes in general, but are safe in one narrow form on a test app. Without them ReconQA
// could not prove a wrong saved value or try an upload in a run nobody watches.
function safeForm(op, args, cfg, project) {
  if (op === 'browser_network_request') return ['request-body', 'response-body'].includes(args.part) && args.filename === undefined && isTestApp(cfg.app);
  if (op !== 'browser_file_upload' && op !== 'browser_drop') return false;
  if (args.paths === undefined || (Array.isArray(args.paths) && !args.paths.length)) return true; // closes the file window (or drops no file): sends nothing from this computer
  return Array.isArray(args.paths) && !!project && isTestApp(cfg.app) && testFilesProblem(args.paths, project, cfg.app?.test_data?.email_domain) === null;
}

// App driver tools: deny by default. Returns a decision, or null when the tool is on no driver prefix.
function appDriverDecision(tool, cfg, appAdapterDir, args = {}, project = null) {
  const maps = { ...loadAppMaps(TM_ADAPTERS), ...loadAppMaps(appAdapterDir) };
  const details = Object.keys(args).length ? ` Details: ${JSON.stringify(args).slice(0, 300)}` : '';
  const hit = driverPrefixes(maps, cfg.capabilities?.app_driver ?? {}).find((x) => tool.startsWith(x.prefix));
  if (!hit) {
    // A driver installed under another name (e.g. through another plugin): its risky tools are still
    // recognised by name, whatever the prefix.
    const op = tool.slice(tool.lastIndexOf('__') + 2);
    for (const [name, map] of Object.entries(maps)) {
      if (map.deny.includes(op)) return deny(`${tool} looks like the ${name} driver's ${op}, which is blocked: ${map.deny_reasons?.[op] ?? 'it is on the deny list'}.`);
      if (map.ask.includes(op)) return { decision: 'ask', reason: `ReconQA: ${tool} looks like the ${name} driver's ${op}, which ${map.ask_reasons?.[op] ?? "changes the browser's stored state"}. Check it before approving.` };
    }
    return null;
  }
  const op = tool.slice(hit.prefix.length);
  const { map, name } = hit;
  // A TestRail upload is asked with the batch summary the helper saved at preview time (in
  // .reconqa/pending/, which the model cannot write), so the question shows what will be sent.
  if (name === 'testrail' && op === 'testrail_upload') {
    const id = String(args.batch ?? '');
    const f = project && /^(cases|results)-[0-9a-f]{8}$/.test(id) ? join(project, '.reconqa', 'pending', `testrail-${id}.json`) : null;
    if (!f || !existsSync(f)) return deny('this upload has no saved preview. Run the preview first.');
    let s; try { s = JSON.parse(readFileSync(f, 'utf8')); } catch { return deny('the saved preview for this upload cannot be read.'); }
    const list = (s.titles ?? s.results ?? []).join('; ');
    return { decision: 'ask', reason: `ReconQA upload to TestRail, check before approving: ${s.what} from ${s.file}${list ? `: ${list.slice(0, 900)}` : ''}${list.length > 900 || (s.titles ?? s.results ?? []).length >= 12 ? ' … [list may go on: check the preview above for all of it]' : ''}` };
  }
  if (map.deny.includes(op)) return deny(`${op} is blocked for the ${name} driver: ${map.deny_reasons?.[op] ?? 'it is on the deny list'}.`);
  // Clean-up of the run's own test data: the driver itself limits these to records the run created.
  // Only the exact value "own" (or no value: the default) skips the question.
  if (map.allow_own_cleanup?.includes(op) && (cfg.app?.test_data?.cleanup ?? 'own') === 'own') return none();
  if (name === 'playwright' && safeForm(op, args, cfg, project)) return none();
  if (map.ask.includes(op)) return { decision: 'ask', reason: `ReconQA: ${op} ${map.ask_reasons?.[op] ?? "changes the browser's stored state (cookies, storage or login)"}. Check it before approving.${details}` };
  if (map.allow.includes(op)) return none();
  return deny(`${op} is not in the ${name} tool map, so it is blocked. A newer driver version may have added it; update adapters/app/${name}.json after checking what it does.`);
}

// The same write sent before in this project? (used.jsonl is written by the PostToolUse hook only.)
const sentBefore = (project, fp) => { const f = join(project, USED_FILE); return existsSync(f) && readFileSync(f, 'utf8').split('\n').some((l) => l.includes(fp)); };

// Tools of a server described in .reconqa/connectors/: listed reads pass, listed writes are asked with the
// payload, everything else is blocked. Returns null when the tool belongs to no described server.
function connectorDecision(tool, cfg, args, project) {
  const all = loadConnectors(project);
  const c = all.filter((x) => typeof x.spec?.prefix === 'string' && tool.startsWith(x.spec.prefix)).sort((a, b) => b.spec.prefix.length - a.spec.prefix.length)[0];
  if (!c) {
    // A description without a usable prefix may be the one for this server, and its name doesn't have to tell.
    const broken = all.find((x) => !validPrefix(x.spec?.prefix));
    return broken ? deny(`.reconqa/connectors/${broken.file} can't be read, and it may be the one for this tool: ${broken.problems[0]}. Fix or delete that file; until then ReconQA blocks tools it doesn't know.`) : null;
  }
  if (c.problems.length) return deny(`.reconqa/connectors/${c.file} can't be used: ${c.problems[0]}.`);
  const op = tool.slice(c.spec.prefix.length);
  if (isDelete(op)) return deny(`${op} deletes. Deletes are never allowed.`);
  if (c.spec.reads.includes(op)) return none();
  if (!c.spec.writes.includes(op)) return deny(`${op} is not listed in .reconqa/connectors/${c.file}, so it is blocked.`);
  if (cfg.tracker_policy?.filing !== 'file-after-approval') return deny('tracker_policy.filing is draft-only: drafts stay local. Set it to file-after-approval to write to a team tool.');
  const del = deleteArg(args);
  if (del) return deny(`${op} with ${del} is a delete. Deletes are never allowed.`);
  const leak = sensitive(args, cfg.app?.test_data?.email_domain);
  if (leak) return deny(`not sending this: ${leak}. Remove it first.`);
  const fp = fingerprint({ connector: c.name, args });
  if (sentBefore(project, fp)) return deny('this exact write was already sent once. Change the content if a second write is really needed.');
  return { decision: 'ask', reason: `ReconQA write to ${c.name}, check before approving (also WHERE it goes: ReconQA can't check the project for this tool): ${summarise(op, args, c.name)}`, fingerprint: fp, op, project };
}

export function decide(input, { projectDir, appAdapterDir } = {}) {
  const tool = String(input?.tool_name ?? '');
  const args = input?.tool_input && typeof input.tool_input === 'object' ? input.tool_input : {};
  const project = findProject([projectDir, input?.cwd]);
  if (!project) return none(); // not inside a ReconQA project

  // Rules that need no config.
  if (FILE_TOOLS.has(tool)) {
    const target = String(args.file_path ?? args.notebook_path ?? '');
    if (PENDING.test(target)) return deny('only the approval hooks write to .reconqa/pending/.');
    if (CREATED_LIST.test(target)) return deny('.reconqa/created.json decides what clean-up may delete; only `test-data.mjs created` writes it.');
    if (PAGE_IN_CONFIG.test(target)) return deny('.reconqa/ holds only config. Write atlas pages to the folder in output.atlas (kit compile prints it, by default qa/atlas), and cases, bugs and reports to their output.* folders.');
    if (KIT_FILE.test(target)) return { decision: 'ask', reason: 'ReconQA: this changes the ReconQA config (tracker, filing and safety settings live here). Check the change before approving.' };
    if (CONNECTOR_FILE.test(target)) return { decision: 'ask', reason: CONNECTOR_ASK };
    if (kbPattern(project).test(target)) return { decision: 'ask', reason: KB_ASK };
    // A file named like a team answer steers later cases (write-cases follows it): only people write those.
    if (/\.(md|txt)$/i.test(target) && ANSWER_FILE.test(basename(target).replace(/\.(md|txt)$/i, ''))) return { decision: 'ask', reason: 'ReconQA: this file is named like a team answers or decisions file, which later test cases will follow. Only a person should write it. Check before approving.' };
    if (addsUiMarksToPreUi(tool, args, target, project)) return { decision: 'ask', reason: PRE_UI_ASK };
    return none();
  }
  if (tool === 'Bash' || tool === 'PowerShell') {
    const cmd = String(args.command ?? '');
    // "cd .reconqa && sed -i … kit.yml": the file rules below look for the whole path.
    const full = /\b(?:cd|pushd|Set-Location)\s+["']?[^;&|\n]*\.reconqa\b/i.test(cmd) ? cmd.replace(/(^|[\s"'=<>])(?:\.[\\/])?(kit(?:\.local)?\.ya?ml|created\.json|pending|connectors|test-files)\b/g, '$1.reconqa/$2') : cmd;
    if (PENDING.test(full)) return deny('shell access to .reconqa/pending/ is blocked.');
    if (CREATED_LIST.test(full) && SHELL_FILE_WRITE.test(cmd)) return deny('.reconqa/created.json decides what clean-up may delete; only `test-data.mjs created` writes it.');
    const plain = unquote(cmd);
    if (SHELL_WRITES.some((re) => re.test(cmd) || re.test(plain))) return deny('writes to an external tool through the shell are blocked. Use the tracker tool so the write can be checked and approved.');
    if (DEVICE_WRITES.some((re) => re.test(cmd))) return deny('writes to a device through the shell (adb, MQTT publish, serial port) are blocked. ReconQA drives devices only through a driver tool that the gate checks.');
    if (ENV_DUMP.test(cmd)) return deny(ENV_DENY);
    if (/[A-Z_]{3,}/.test(cmd)) {
      const hit = credentialNames(project).find((n) => new RegExp(`\\b${n}\\b`).test(cmd));
      if (hit) return deny(`${hit} holds the API test account's login (app.api in kit.yml); only the API driver may read it.`);
    }
    for (const [re, what] of SCRIPT_WRITES) {
      if ((re.test(cmd) || re.test(plain)) && (commands(cmd).some((c) => re.test(unquote(c.text)) && !/\s--dry-run\b/.test(c.bare)) || !/\s--dry-run\b/.test(cmd))) return { decision: 'ask', reason: what === 'kb' ? KB_ASK : what === 'rule' ? 'ReconQA: this adds a team rule to .reconqa/kit.yml that every later case must follow. Approve only if you agreed with the rule.' : 'ReconQA: this converts expected texts in a cases file to confirmed screen text. Approve only after you saw the dry run and agreed with it.' };
    }
    if (kbPattern(project).test(cmd) && SHELL_FILE_WRITE.test(cmd)) return { decision: 'ask', reason: KB_ASK };
    if (/[«‹›]/.test(cmd) && SHELL_FILE_WRITE.test(cmd)) return { decision: 'ask', reason: PRE_UI_ASK };
    if (CONNECTOR_FILE.test(full) && SHELL_FILE_WRITE.test(cmd)) return { decision: 'ask', reason: CONNECTOR_ASK };
    if (TEST_FILES_RE.test(full) && SHELL_FILE_WRITE.test(cmd)) return { decision: 'ask', reason: 'ReconQA: files in .reconqa/test-files/ may be uploaded to the test app without a question. Make them with `test-file.mjs` instead; approve only if this copies nothing private.' };
    if (KIT_FILE.test(full) && SHELL_FILE_WRITE.test(cmd)) return { decision: 'ask', reason: 'ReconQA: this shell command may change the ReconQA config. Check it before approving.' };
    return none();
  }
  if (!tool.startsWith('mcp__')) return none();

  const compiled = readCompiled(project);
  if (!compiled.ok) return deny(`${compiled.reason} (MCP tools are blocked until the config is valid.)`);
  const cfg = compiled.config;
  const driver = appDriverDecision(tool, cfg, appAdapterDir, args, project);
  if (driver) return driver;
  const tracker = cfg.capabilities?.tracker ?? {};
  const maps = adapters();
  const adapter = tracker.tool && tracker.tool !== 'none' ? maps[tracker.tool] : null;
  if (tracker.tool && tracker.tool !== 'none' && !adapter) return deny(`no tool map for tracker "${tracker.tool}".`);
  const prefix = adapter ? (tracker.server_prefix || adapter.default_prefix) : null;
  const op = opName(tool);

  if (!prefix || !tool.startsWith(prefix)) {
    const c = connectorDecision(tool, cfg, args, project);
    if (c) return c;
  }

  // A tracker-like tool that is NOT on the configured tracker server: a wrong server_prefix, a second
  // install of the same server, or a tracker ReconQA doesn't manage. Never let it through silently.
  if (!prefix || !tool.startsWith(prefix)) {
    const all = Object.values(maps);
    if (all.some((m) => m.deletes.includes(op))) return deny(`${tool} looks like a tracker delete. Deletes are never allowed.`);
    if (all.some((m) => m.writes.includes(op))) {
      return deny(`${tool} looks like a tracker write, but it is not on the configured tracker server${prefix ? ` (${prefix})` : ''}, so its target cannot be checked. Use the configured server, or set capabilities.tracker.server_prefix to this one.`);
    }
    return none();
  }

  // Where does this call write? GitHub: owner/repo fields. Jira: a project key, or an issue key "QA-12".
  let onRepo, target, targetLabel;
  if (adapter.target_fields) {
    const tf = adapter.target_fields;
    const proj = (tf.project ?? []).map((f) => args[f]).find((v) => v !== undefined && v !== null && v !== '');
    const key = (tf.issue_key ?? []).map((f) => args[f]).find((v) => v !== undefined && v !== null && v !== '');
    const fromKey = key !== undefined ? (String(key).match(/^([A-Z][A-Z0-9_]*)-\d+$/) ?? [])[1] : undefined;
    const got = [proj, fromKey].filter((v) => v !== undefined).map(String);
    target = tracker.project ?? null;
    targetLabel = got.join(' / ') || '?';
    onRepo = !!target && got.length > 0 && got.every((g) => g === target) && (key === undefined || fromKey !== undefined);
    // The same project key can exist on another site: the site must match too.
    if (tf.site) {
      const site = tf.site.map((f) => args[f]).find((v) => v !== undefined && v !== null && v !== '');
      const want = tracker.site ?? null;
      const siteOk = !!want && site !== undefined && String(site).toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '') === String(want).toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      if (!siteOk) { onRepo = false; targetLabel = `${targetLabel} on site ${site ?? '?'}`; if (!want) target = target && null; }
    }
  } else {
    const [owner, name] = String(tracker.repo ?? '/').split('/');
    const rf = adapter.repo_fields ?? {};
    target = tracker.repo ?? null;
    targetLabel = `${args[rf.owner] ?? '?'}/${args[rf.name] ?? '?'}`;
    onRepo = String(args[rf.owner] ?? '').toLowerCase() === owner.toLowerCase() && String(args[rf.name] ?? '').toLowerCase() === name.toLowerCase();
  }

  if (adapter.deletes.includes(op)) return deny(`${op} is a delete. Deletes are never allowed.`);
  if (adapter.reads.includes(op)) return onRepo ? { decision: 'allow', reason: 'ReconQA: tracker read on the configured repo.' } : none();
  if (!adapter.writes.includes(op)) return deny(`${op} is not in the ${tracker.tool} tool map, so it is blocked.`);

  const method = adapter.write_methods_field ? String(args[adapter.write_methods_field] ?? '') : '';
  if (/delete|remove/i.test(method)) return deny(`${op} with ${adapter.write_methods_field} "${method}" is a delete.`);
  for (const d of adapter.delete_like ?? []) if (d.values.includes(String(args[d.field] ?? '').toLowerCase())) return deny(`setting ${d.field} to "${args[d.field]}" counts as a delete and is not allowed.`);

  const policy = cfg.tracker_policy ?? {};
  if (policy.filing !== 'file-after-approval') return deny('tracker_policy.filing is draft-only: drafts stay local. Set it to file-after-approval to file.');
  const targetKey = adapter.target_fields ? `capabilities.tracker.project${adapter.target_fields.site ? ' and capabilities.tracker.site' : ''}` : 'capabilities.tracker.repo';
  if (!target) return deny(`${targetKey} is not set, so writes have no allowed target.`);
  if (!onRepo) return deny(`writes are only allowed to ${target}; this call targets ${targetLabel}.`);
  // Extra fields (a list of {name|id|key|query, value}, or an object) can also set the project or the assignee.
  const extra = (adapter.extra_fields ?? []).flatMap((f) => { const v = args[f]; return Array.isArray(v) ? v : v && typeof v === 'object' ? Object.keys(v).map((name) => ({ name })) : []; });
  const extraNames = extra.flatMap((e) => [e?.name, e?.id, e?.key]).map((x) => String(x ?? '').trim().toLowerCase());
  if (extra.some((e) => e?.query)) return deny('an extra field is described in free words ("query"), so it cannot be checked. Name the field instead.');
  if (extraNames.includes('project')) return deny('an extra field sets the project. Use the project setting only.');
  if (policy.assignee !== 'allowed' && extraNames.includes('assignee')) return deny('assigning people is off (tracker_policy.assignee: never). Remove "assignee" from the extra fields.');
  if (policy.assignee !== 'allowed') {
    for (const f of adapter.assignee_fields ?? []) {
      const v = args[f];
      if (v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)) return deny(`assigning people is off (tracker_policy.assignee: never). Remove "${f}".`);
    }
  }
  const leak = sensitive(args, cfg.app?.test_data?.email_domain);
  if (leak) return deny(`not sending this: ${leak}. Remove it from the draft first.`);

  const fp = fingerprint(args, [adapter.write_methods_field].filter(Boolean));
  if (sentBefore(project, fp)) {
    return deny('this exact write was already sent once. Change the content if a second write is really needed.');
  }
  const local = join(project, '.reconqa', 'kit.local.yml');
  const personal = existsSync(local) && /^\s*(tracker_policy|capabilities)\s*:/m.test(readFileSync(local, 'utf8'))
    ? ' NOTE: your personal kit.local.yml changes tracker settings.' : '';
  return { decision: 'ask', reason: `ReconQA write, check before approving: ${summarise(op, args, target)}${personal}`, fingerprint: fp, op, project };
}
