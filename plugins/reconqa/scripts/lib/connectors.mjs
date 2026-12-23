// Connectors: MCP servers for team tools ReconQA has no built-in adapter for. Each one has a small description in
// .reconqa/connectors/<name>.json that says which of its tools only read and which write. The write gate uses it:
// reads pass to Claude Code's own permission question, listed writes are asked with the payload, and everything
// else on that server is blocked. With an "api" part, ReconQA's own read-only helper (drivers/connector) serves it.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { looksSecret } from './kit.mjs';

export const CONNECTOR_DIR = join('.reconqa', 'connectors');
export const FOR = ['tracker', 'test-management', 'docs'];
export const SOURCES = ['official', 'community', 'built-here'];
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/, PREFIX = /^mcp__[A-Za-z0-9_-]+__$/, TOOL = /^[A-Za-z0-9_-]{1,64}$/, ENV = /^[A-Z][A-Z0-9_]*$/;
const PARAM = /^[a-z][a-z0-9_]*$/i;
// Servers other maps already control: a connector must not loosen their rules.
const RESERVED = /^mcp__(github|atlassian|playwright\d*|claude-in-chrome|reconqa-(testrail|api|android)|claude_ai_Atlassian[A-Za-z0-9_-]*)__$/i;
export const isLoopback = (h) => ['localhost', '127.0.0.1', '[::1]'].includes(h);

const tokens = (op) => op.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase().split(/[_-]+/);
const CHANGES = new Set(['create', 'update', 'delete', 'remove', 'destroy', 'purge']);
// Always a change, unless the name starts with a reading word (get_add_ons).
const CLEAR_CHANGE = new Set(['add', 'edit', 'send', 'write', 'submit', 'move', 'assign', 'unassign', 'upload', 'approve', 'reject', 'archive', 'save', 'publish', 'resolve', 'reopen', 'rename', 'insert', 'modify', 'replace', 'cancel', 'enable', 'disable', 'invite']);
// Also a noun (test_run, link, comment): a change when it comes first, or when no reading word is in the name.
const MAY_CHANGE = new Set(['set', 'post', 'put', 'patch', 'import', 'execute', 'run', 'transition', 'link', 'close', 'merge', 'clone', 'copy', 'start', 'stop', 'complete', 'comment', 'lock', 'unlock', 'trigger', 'sync', 'share']);
const READS = new Set(['get', 'list', 'search', 'find', 'read', 'fetch', 'show', 'describe', 'count', 'view', 'query', 'lookup']);
export const isDelete = (op) => tokens(op).some((t) => ['delete', 'remove', 'destroy', 'purge'].includes(t));
export const looksLikeWrite = (op) => {
  const t = tokens(op), reads = t.some((x) => READS.has(x));
  if (t.some((x) => CHANGES.has(x))) return true;
  if (READS.has(t[0])) return false;
  return t.some((x) => CLEAR_CHANGE.has(x)) || MAY_CHANGE.has(t[0]) || (!reads && t.some((x) => MAY_CHANGE.has(x)));
};
export const validPrefix = (p) => typeof p === 'string' && PREFIX.test(p);
// One tool can do several things: { method: "delete" } is a delete too. Returns 'method "delete"' or null.
export function deleteArg(v) {
  if (!v || typeof v !== 'object') return null;
  for (const [k, x] of Object.entries(v)) {
    if (typeof x === 'string' && /^(method|action|operation|op|command|mode|type|verb)$/i.test(k) && isDelete(x)) return `${k} "${x}"`;
    const inner = deleteArg(x); if (inner) return inner;
  }
  return null;
}

// Problems in one description (strings); empty when it can be used.
export function checkConnector(name, c) {
  const p = [];
  if (!NAME.test(name)) p.push('the file name must be lowercase words with dashes, e.g. bugzilla.json');
  if (!c || typeof c !== 'object' || Array.isArray(c)) return [...p, 'must be a JSON object'];
  const strings = []; const walk = (v) => { if (typeof v === 'string') strings.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); }; walk(c);
  if (strings.some(looksSecret)) p.push('holds something that looks like a key or password: only the NAME of an environment variable goes here');
  if (!FOR.includes(c.for)) p.push(`"for" must be one of ${FOR.join(', ')}`);
  if (!SOURCES.includes(c.source)) p.push(`"source" must be one of ${SOURCES.join(', ')}`);
  if (!/^https?:\/\/\S+$/.test(c.docs ?? '')) p.push('"docs" must be the web address of the maker\'s own page for this connector or API');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.checked ?? '')) p.push('"checked" must be the date someone checked it, e.g. 2026-12-23');
  if (!PREFIX.test(c.prefix ?? '')) p.push('"prefix" must look like mcp__<name in Claude Code>__');
  else if (RESERVED.test(c.prefix)) p.push(`${c.prefix} already has its own rules in ReconQA; set it up in kit.yml instead`);
  for (const k of ['reads', 'writes']) {
    if (!Array.isArray(c[k])) { p.push(`"${k}" must be a list of tool names (it may be empty)`); continue; }
    for (const t of c[k]) if (typeof t !== 'string' || !TOOL.test(t)) p.push(`"${k}" has a bad tool name ${JSON.stringify(t)}`);
  }
  if (p.length) return p;
  if (!c.reads.length) p.push('"reads" is empty: there is nothing ReconQA could use');
  for (const t of c.reads) if (looksLikeWrite(t)) p.push(`"${t}" is listed as reading, but its name says it changes something: move it to "writes" or leave it out`);
  for (const t of c.writes) { if (isDelete(t)) p.push(`"${t}" deletes: ReconQA never deletes in your tools`); if (c.reads.includes(t)) p.push(`"${t}" is in both lists`); }
  if (c.api !== undefined) p.push(...checkApi(name, c));
  else if (c.source === 'built-here') p.push('a connector built here needs an "api" part');
  return p;
}

function checkApi(name, c) {
  const p = [], a = c.api;
  if (!a || typeof a !== 'object' || Array.isArray(a)) return ['"api" must be an object'];
  if (c.source !== 'built-here') p.push('"api" is only for a connector built here');
  if (c.prefix !== `mcp__reconqa-${name}__`) p.push(`"prefix" must be mcp__reconqa-${name}__ for a connector built here`);
  if (c.writes.length) p.push('a connector built here only reads: "writes" must be empty');
  let u; try { u = new URL(a.base_url); } catch { p.push('api.base_url must be a web address'); }
  if (u) {
    // The address is printed inside a command the user runs: nothing a shell could read as more than an address.
    if (!/^https?:\/\/[A-Za-z0-9.\-:[\]/_~]+$/.test(a.base_url)) p.push('api.base_url may hold only letters, digits and . - _ ~ : /');
    if (u.username || u.password || u.search || u.hash) p.push('api.base_url must not hold a user, a password or "?…"');
    if (!(u.protocol === 'https:' || (u.protocol === 'http:' && isLoopback(u.hostname)))) p.push('api.base_url must use https (or be on this computer): the key is sent with every request');
  }
  const au = a.auth ?? {};
  if (au.type !== undefined && !['none', 'header', 'bearer', 'basic'].includes(au.type)) p.push('api.auth.type must be none, header, bearer or basic');
  if (['header', 'bearer', 'basic'].includes(au.type) && !ENV.test(au.key_env ?? '')) p.push('api.auth.key_env must be the NAME of an environment variable, e.g. BUGZILLA_API_KEY');
  if (au.type === 'header' && !/^[A-Za-z0-9-]+$/.test(au.header ?? '')) p.push('api.auth.header must be the header\'s name, e.g. X-API-Key');
  if (au.type === 'basic' && !ENV.test(au.user_env ?? '')) p.push('api.auth.user_env must be the NAME of an environment variable');
  if (a.headers !== undefined && (!a.headers || typeof a.headers !== 'object' || Array.isArray(a.headers))) p.push('api.headers must be an object');
  else for (const [k, v] of Object.entries(a.headers ?? {})) {
    if (!/^[A-Za-z0-9-]+$/.test(k) || typeof v !== 'string' || !/^[\x20-\x7e]{1,200}$/.test(v)) p.push(`api.headers.${k} must be a plain name and text`);
    if (/auth|cookie|token|key|secret|passw/i.test(k) || /^(host|content-length|connection)$/i.test(k)) p.push(`api.headers.${k}: a key goes in api.auth, never here`);
  }
  const tools = a.tools && typeof a.tools === 'object' && !Array.isArray(a.tools) ? a.tools : {};
  if (!Object.keys(tools).length) p.push('api.tools is empty');
  if ([...Object.keys(tools)].sort().join() !== [...c.reads].sort().join()) p.push('"reads" must list exactly the tools in api.tools');
  for (const [t, d] of Object.entries(tools)) {
    const bad = (m) => p.push(`api.tools.${t}: ${m}`);
    if (!d || typeof d !== 'object') { bad('must be an object'); continue; }
    if (!d.about || typeof d.about !== 'string') bad('"about" must say in one line what it reads');
    if (d.method !== undefined && d.method !== 'GET') bad('only GET is possible: a connector built here never writes');
    if (typeof d.path !== 'string' || !/^\/[\w\-./{}~@:]*$/.test(d.path) || /\.\.|\/\//.test(d.path)) { bad('"path" must start with / and be a plain path, with {name} for a value'); continue; }
    const params = d.params ?? {};
    for (const [k, v] of Object.entries(params)) if (!PARAM.test(k) || typeof v !== 'string') bad(`params.${k} must be a name and one line of explanation`);
    for (const m of d.path.matchAll(/\{([^}]*)\}/g)) if (!Object.hasOwn(params, m[1])) bad(`{${m[1]}} is not in "params"`);
    for (const [k, v] of Object.entries(d.query ?? {})) if (!['string', 'number', 'boolean'].includes(typeof v)) bad(`query.${k} must be a plain value`);
    if (d.keep !== undefined && (!Array.isArray(d.keep) || d.keep.some((x) => typeof x !== 'string'))) bad('"keep" must be a list like ["bugs.id", "bugs.summary"]');
  }
  return p;
}

// Every description in the project: [{ name, file, spec, problems }].
export function loadConnectors(project) {
  const dir = join(project, CONNECTOR_DIR);
  if (!existsSync(dir)) return [];
  const all = readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const name = f.slice(0, -5);
    let spec; try { spec = JSON.parse(readFileSync(join(dir, f), 'utf8')); } catch (e) { return { name, file: f, spec: null, problems: [`not valid JSON (${e.message})`] }; }
    return { name, file: f, spec, problems: checkConnector(name, spec) };
  });
  for (const c of all) if (c.spec && all.some((o) => o !== c && o.spec?.prefix === c.spec.prefix)) c.problems.push(`another connector uses ${c.spec.prefix} too`);
  return all;
}

// What the user approves when registering a connector built here, as [option, value] pairs for its server.
export function approvedArgs(spec) {
  const a = spec.api?.auth ?? {}, keyed = a.type && a.type !== 'none';
  return [['--address', spec.api?.base_url], ...(keyed ? [['--key', a.key_env]] : []), ...(keyed && a.user_env ? [['--user', a.user_env]] : [])];
}
// Null when the description still says what was approved; otherwise a plain message.
export function changedSince(spec, argv) {
  const want = approvedArgs(spec).flat(), again = 'Check the file, then register it again with the command from /reconqa:connect.';
  if (!argv.length) return `this connector was registered without its address. ${again}`;
  return want.join('\n') === argv.join('\n') ? null : `the address or the key's name in the description is not the one you approved. The key is not sent. ${again}`;
}
