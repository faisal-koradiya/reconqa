#!/usr/bin/env node
// ReconQA doctor: checks everything a project needs and says exactly how to fix what's missing.
//   node doctor.mjs [--project <dir>] [--json]
// Exit 0 = nothing blocking, 1 = at least one problem. No model calls, no installs, no secrets printed.
import { existsSync, readFileSync } from 'node:fs';
import { loadConnectors } from './lib/connectors.mjs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { load, formatError, PLUGIN_ROOT } from './lib/kit.mjs';
import { preflight } from './preflight.mjs';
import { summariseState } from './lib/auth-state.mjs';
import { findServers, isPlaywright, isGithub, isAtlassian, checkPlaywright, playwrightAddCommand, playwrightArgs, SECOND_USER_SERVER, checkPlaywrightSecond, playwrightSecondAddCommand } from './lib/mcp-config.mjs';
import { PLAYWRIGHT_MCP, NODE_MIN_MAJOR } from './lib/versions.mjs';
import { isMain } from './lib/paths.mjs';

const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };

// The browser helper drives Google Chrome by default. Where Chrome's stable channel installs itself.
export function chromeCandidates(env = process.env, platform = process.platform, home = homedir()) {
  if (platform === 'win32') return [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA]
    .filter(Boolean).map((d) => join(d, 'Google', 'Chrome', 'Application', 'chrome.exe'));
  if (platform === 'darwin') return ['/Applications/Google Chrome.app', join(home, 'Applications', 'Google Chrome.app')];
  return ['/opt/google/chrome/chrome'];
}

// Is there an allow rule for this MCP server's tools in any settings file Claude Code reads?
export function hasAllowRule(projectDir, serverName, home = homedir()) {
  const files = [join(projectDir, '.claude', 'settings.json'), join(projectDir, '.claude', 'settings.local.json'), join(home, '.claude', 'settings.json')];
  const want = `mcp__${serverName}`;
  return files.some((f) => (readJson(f)?.permissions?.allow ?? []).some((r) => r === want || r === `${want}__*` || r.startsWith(`${want}__`)));
}

// A browser call has no time limit by default, so one frozen page can block a run for hours.
// Limit in ms: the server's own "timeout" (from 1000) wins, then MCP_TOOL_TIMEOUT from the settings files or the environment.
export function callLimit(projectDir, server, home = homedir(), env = process.env) {
  if (server.timeout >= 1000) return server.timeout;
  const files = [join(projectDir, '.claude', 'settings.local.json'), join(projectDir, '.claude', 'settings.json'), join(home, '.claude', 'settings.json')];
  for (const v of [...files.map((f) => readJson(f)?.env?.MCP_TOOL_TIMEOUT), env.MCP_TOOL_TIMEOUT]) if (Number(v) > 0) return Number(v);
  return null;
}
export const MAX_CALL_LIMIT = 600000;

export async function doctor(projectDir, { home = homedir(), fetchImpl = fetch } = {}) {
  const project = resolve(projectDir);
  const checks = [];
  const add = (level, title, detail = '', fix = '') => checks.push({ level, title, detail, fix });

  const major = Number(process.versions.node.split('.')[0]);
  if (major < NODE_MIN_MAJOR) add('fail', `Node.js ${process.versions.node}`, `ReconQA needs Node.js ${NODE_MIN_MAJOR} or newer.`, 'Install the LTS version from https://nodejs.org');
  else add('ok', `Node.js ${process.versions.node}`, 'The write gate and the checks can run.');

  if (!existsSync(join(project, '.reconqa', 'kit.yml'))) {
    add('fail', 'No ReconQA settings in this folder', `${join(project, '.reconqa', 'kit.yml')} does not exist.`, 'Run /reconqa:setup here (or start Claude Code in your project folder).');
    return checks;
  }
  const { config, errors } = load(project);
  if (errors.length) {
    add('fail', 'Settings have errors', errors.slice(0, 5).map((e) => formatError(e, project)).join('\n'), 'Fix the lines above in .reconqa/kit.yml, or run /reconqa:setup again.');
    return checks;
  }
  add('ok', 'Settings are valid', '.reconqa/kit.yml');

  // App
  const pre = await preflight(project, undefined, { fetchImpl });
  const android = config.app?.target === 'android';
  const api = config.app?.target === 'api';
  if (pre.ok && api) add('ok', `API answers at ${pre.url}`, `HTTP ${pre.status}, environment: ${pre.kind}. ${pre.allow_create ? 'Creating test records is on.' : 'Only reads (GET) unless allow_create is on and this is a test server.'}`);
  else if (pre.ok && android) add('ok', `Device ${pre.device} is ready and ${pre.package} is installed`, pre.emulator ? 'Emulator.' : 'Real phone (allow_real_device is on): use a test phone only.');
  else if (pre.ok) add('ok', `App answers at ${pre.url}`, `HTTP ${pre.status}, environment: ${pre.kind}.`);
  else add('fail', 'App check failed', pre.reason, android ? 'Start the emulator or connect the test phone, install the app, or correct app.android in .reconqa/kit.yml.' : api ? 'Start the API, or correct app.api.base_url in .reconqa/kit.yml.' : 'Start the app, or correct app.url in .reconqa/kit.yml.');

  // Saved login
  const statePath = config.app?.auth?.browser_state;
  const stateFile = statePath ? join(project, statePath) : null;
  const stateExists = !!stateFile && existsSync(stateFile);
  if (api) {
    const a = config.app?.api ?? {};
    const names = [a.token_env, ...Object.values(a.login?.body_env ?? {})].filter(Boolean);
    const apiServer = findServers(project, { home }).find((x) => x.args.some((y) => /drivers[\\/]api[\\/]server\.mjs$/.test(y)));
    const missing = names.filter((n) => !process.env[n] && !apiServer?.envKeys?.includes(n));
    if (!names.length) add('info', 'No API login set', 'Requests are sent without a login.', 'If the API needs one, add app.api.token_env or app.api.login to .reconqa/kit.yml.');
    else if (missing.length) add('warn', 'API login values are not set', `Not given to the API driver: ${missing.join(', ')}.`, `Register the driver with them (see adapters/app/http-api.md), e.g.  claude mcp add reconqa-api --scope local -e ${missing[0]}=… -- node <plugin>/drivers/api/server.mjs  (never in kit.yml).`);
    else add('ok', 'API login values are set', `${names.join(', ')} (values not shown).`);
  } else if (android) add('info', 'Login on Android', 'ReconQA uses the test account already signed in to the app on the device.', 'Sign in on the device yourself once, with a test account.');
  else if (!stateExists) add('info', 'No saved login', 'Exploring starts logged out. That is fine for public pages and sign-up.', 'If the area needs a login, run /reconqa:login.');
  else {
    const s = summariseState(stateFile, config.app?.url);
    const exp = s.earliestExpiry ? ` Earliest expiry: ${s.earliestExpiry.toISOString().slice(0, 16).replace('T', ' ')} UTC.` : '';
    if (s.ok) add('ok', 'Saved login found', `${s.cookies} cookie(s) and ${s.storage} storage item(s) for the app.${exp}`);
    else add('fail', 'Saved login is not usable', s.problems.join('; ') + '.', 'Run /reconqa:login to save a fresh one.');
    if (s.ok && s.partly) add('warn', 'Part of the saved login has expired', 'It may still work.', 'If a page asks you to sign in, run /reconqa:login.');
    if (s.worldReadable) add('warn', 'Saved login can be read by other users of this computer', statePath, `chmod 600 ${statePath}`);
    const ig = spawnSync('git', ['check-ignore', '-q', statePath], { cwd: project });
    if (ig.status === 1) add('fail', 'Saved login is not ignored by git', 'It could be committed and shared.', 'Add the line  .reconqa/auth/  to .gitignore');
  }

  // Screenshots of failed steps and bugs can show other people's data: they stay out of git unless the team wants them there.
  if (!config.output?.commit_screenshots) {
    const o = config.output ?? {}, open = [['atlas', 'qa/atlas'], ['runs', 'qa/runs'], ['bugs', 'qa/bugs'], ['breaks', 'qa/breaks']].map(([k, d]) => o[k] ?? d)
      .filter((d) => spawnSync('git', ['check-ignore', '-q', join(d, 'shots', 'x', 'a.png')], { cwd: project }).status === 1);
    if (open.length) add('warn', 'Screenshots are not ignored by git', `${open.join(', ')}: they can show data of your test server and could be committed.`, 'Add the line  qa/**/shots/  to .gitignore');
  }

  // Browser helper
  const servers = findServers(project, { home });
  const driver = config.capabilities?.app_driver?.tool ?? 'playwright';
  const pwAll = driver === 'playwright' ? servers.filter(isPlaywright) : [];
  const pw = pwAll.filter((x) => x.name !== SECOND_USER_SERVER);
  const pw2 = pwAll.find((x) => x.name === SECOND_USER_SERVER);
  if (driver === 'none') add('info', 'No browser helper chosen', 'capabilities.app_driver.tool is none: exploring and running cases are off.', 'Set capabilities.app_driver.tool: playwright (or claude-in-chrome) in .reconqa/kit.yml');
  else if (driver === 'claude-in-chrome') {
    add('info', 'Browser helper: your own Chrome (Claude in Chrome extension)', 'ReconQA cannot see from here whether the extension is connected.',
      'Start Claude Code with  claude --chrome  (or type /chrome), and connect the extension. Use a separate Chrome profile that only has test logins.');
    if (!hasAllowRule(project, 'claude-in-chrome', home)) add('warn', 'Claude Code will ask before every browser step', 'Exploring works, but you will see many permission questions.', 'Add to .claude/settings.local.json:  {"permissions": {"allow": ["mcp__claude-in-chrome__*"]}}');
  } else if (driver === 'http-api') {
    const srv = servers.find((x) => x.args.some((a) => /drivers[\\/]api[\\/]server\.mjs$/.test(a)));
    const addCmd = `claude mcp add reconqa-api --scope project -- node "${join(PLUGIN_ROOT, 'drivers', 'api', 'server.mjs')}"`;
    if (!srv) add('fail', 'API driver is not set up for this project', 'Exploring and running cases need it.', `Run in this folder, then restart Claude Code:\n  ${addCmd}`);
    else {
      add('ok', `API driver "${srv.name}" (${srv.scope} scope)`, 'Built in; talks only to app.api.base_url.');
      const prefix = config.capabilities?.app_driver?.server_prefix;
      if (srv.name !== 'reconqa-api' && prefix !== `mcp__${srv.name}__`) add('fail', 'API driver name does not match the settings', `Server is "${srv.name}", settings expect mcp__reconqa-api__.`, `Set capabilities.app_driver.server_prefix: mcp__${srv.name}__ in .reconqa/kit.yml`);
      if (!hasAllowRule(project, srv.name, home)) add('warn', 'Claude Code will ask before every API request', 'Exploring works, but you will see many permission questions.', `Add to .claude/settings.local.json:  {"permissions": {"allow": ["mcp__${srv.name}__*"]}}`);
    }
  } else if (driver === 'android-adb') {
    const srv = servers.find((x) => x.args.some((a) => /drivers[\\/]android[\\/]server\.mjs$/.test(a)));
    const addCmd = `claude mcp add reconqa-android --scope project -- node "${join(PLUGIN_ROOT, 'drivers', 'android', 'server.mjs')}"`;
    if (!srv) add('fail', 'Android driver is not set up for this project', 'Exploring and running cases need it.', `Run in this folder, then restart Claude Code:\n  ${addCmd}`);
    else {
      add('ok', `Android driver "${srv.name}" (${srv.scope} scope)`, 'Built in; talks only to app.android.device and app.android.package.');
      const prefix = config.capabilities?.app_driver?.server_prefix;
      if (srv.name !== 'reconqa-android' && prefix !== `mcp__${srv.name}__`) add('fail', 'Android driver name does not match the settings', `Server is "${srv.name}", settings expect mcp__reconqa-android__.`, `Set capabilities.app_driver.server_prefix: mcp__${srv.name}__ in .reconqa/kit.yml`);
      if (!hasAllowRule(project, srv.name, home)) add('warn', 'Claude Code will ask before every Android step', 'Exploring works, but you will see many permission questions.', `Add to .claude/settings.local.json:  {"permissions": {"allow": ["mcp__${srv.name}__*"]}}`);
    }
  } else if (driver !== 'playwright') {
    add('info', `Browser helper: ${driver} (your own tool map)`, `ReconQA checks its tools with adapters/app/${driver}.json but cannot check how the helper is installed.`, `Make sure its MCP server is connected (/mcp in Claude Code).`);
  }
  if (driver !== 'playwright') { /* the Playwright checks below do not apply */ } else {
  const addCmd = playwrightAddCommand(config, { stateExists });
  if (!pw.length) add('fail', 'Browser helper (Playwright MCP) is not set up for this project', 'Exploring and bug drafts need it.', `Run in this folder, then restart Claude Code:\n  ${addCmd}`);
  else {
    const s = pw[0];
    const r = checkPlaywright(s, config, { stateExists });
    const where = `"${s.name}" (${s.scope} scope)`;
    if (r.problems.length) add('fail', `Browser helper ${where} needs a change`, r.problems.join('; ') + '.',
      s.scope === 'project' ? `In .mcp.json, set "command" to "npx" and the "args" of "${s.name}" to:\n  ${JSON.stringify(playwrightArgs(config, { stateExists }))}\nthen restart Claude Code.` : `Run in this folder, then restart Claude Code:\n  claude mcp remove ${s.name} -s ${s.scope}\n  ${addCmd.replace('claude mcp add playwright', `claude mcp add ${s.name}`)}`);
    else add('ok', `Browser helper ${where}`, s.args.find((a) => a.startsWith('@playwright/mcp')));
    for (const w of r.warnings) add('warn', 'Browser helper', w);
    const prefix = config.capabilities?.app_driver?.server_prefix;
    if (prefix && prefix !== `mcp__${s.name}__`) add('fail', 'Browser helper name does not match the settings', `Server is "${s.name}", settings expect ${prefix}.`, `Set capabilities.app_driver.server_prefix: mcp__${s.name}__ in .reconqa/kit.yml`);
    if (!hasAllowRule(project, s.name, home)) add('warn', 'Claude Code will ask before every browser step', 'Exploring works, but you will see many permission questions.', `Add to .claude/settings.local.json:  {"permissions": {"allow": ["mcp__${s.name}__*"]}}`);
  }
  const noLimit = [pw[0], pw2].filter(Boolean).filter((s) => { const ms = callLimit(project, s, home); return !ms || ms > MAX_CALL_LIMIT; });
  if (noLimit.length) add('warn', 'A frozen page could block a run for hours', `No time limit for browser steps (${noLimit.map((s) => `"${s.name}"`).join(', ')}).`, 'Add to .claude/settings.local.json, then restart Claude Code:  {"env": {"MCP_TOOL_TIMEOUT": "120000"}}   (2 minutes)');
  // Optional: a second browser for a second user, so the saved login is never signed out.
  if (!pw2) add('info', 'No second-user browser', 'Checks that need a second user (another account opening or commenting) stay open, because signing out would end the saved login.', `To test them, run in this folder, then restart Claude Code:\n  ${playwrightSecondAddCommand(config)}`);
  else {
    const r2 = checkPlaywrightSecond(pw2, config);
    if (r2.problems.length) add('fail', `Second-user browser "${pw2.name}" needs a change`, r2.problems.join('; ') + '.', `Run in this folder, then restart Claude Code:\n  claude mcp remove ${pw2.name} -s ${pw2.scope}\n  ${playwrightSecondAddCommand(config)}`);
    else add('ok', `Second-user browser "${pw2.name}" (${pw2.scope} scope)`, 'Starts signed out; used for a second user.');
    if (!hasAllowRule(project, pw2.name, home)) add('warn', 'Claude Code will ask before every second-user browser step', 'It works, but you will see many permission questions.', `Add to .claude/settings.local.json:  {"permissions": {"allow": ["mcp__${pw2.name}__*"]}}`);
  }
  }
  if (driver !== 'none' && !android && !api && !chromeCandidates().some((p) => existsSync(p))) add('warn', 'Google Chrome not found', 'The browser helper and /reconqa:login use Chrome.', `Install it from https://www.google.com/chrome, or run: npx -y -p ${PLAYWRIGHT_MCP} playwright install chrome`);

  // Test management
  const tm = config.capabilities?.test_management ?? {};
  if (tm.tool === 'testrail') {
    const srv = servers.find((x) => x.args.some((a) => /drivers[\\/]testrail[\\/]server\.mjs$/.test(a)));
    const addCmd = `claude mcp add reconqa-testrail --scope local -e ${tm.user_env ?? 'TESTRAIL_USER'}=<your email> -e ${tm.key_env ?? 'TESTRAIL_API_KEY'}=<your key> -- node "${join(PLUGIN_ROOT, 'drivers', 'testrail', 'server.mjs')}"`;
    if (!srv) add('fail', 'TestRail helper is not set up', '/reconqa:upload needs it.', `Run in this folder, then restart Claude Code:\n  ${addCmd}`);
    else {
      const missing = [tm.user_env, tm.key_env].filter((n) => n && !srv.envKeys?.includes(n) && !process.env[n]);
      if (missing.length) add('warn', 'TestRail login not given to the helper', `Missing: ${missing.join(', ')}.`, `Register it again with them:\n  claude mcp remove ${srv.name} -s ${srv.scope}\n  ${addCmd}`);
      else add('ok', `TestRail helper "${srv.name}" (${srv.scope} scope)`, `Project ${tm.project_id}, section ${tm.section_id}; uploads are previewed and asked.`);
    }
  }

  // Connectors to other team tools
  for (const c of loadConnectors(project)) {
    const srv = servers.find((x) => c.spec?.prefix === `mcp__${x.name.replace(/[^A-Za-z0-9_-]/g, '_')}__`);
    if (c.problems.length) add('fail', `Connector ${c.name} can't be used`, c.problems[0], `Fix .reconqa/connectors/${c.file}, or run /reconqa:connect ${c.name}`);
    else if (!srv && !/^mcp__claude_ai_/.test(c.spec.prefix)) add('warn', `Connector ${c.name} is described but not registered`, 'Claude Code does not know its server in this project.', `Run /reconqa:connect ${c.name} to see the command.`);
    else add('ok', `Connector ${c.name} (${c.spec.source === 'built-here' ? 'built here' : c.spec.source})`, `Reads: ${c.spec.reads.length} tool(s); writes: ${c.spec.writes.length ? `${c.spec.writes.length}, each one asked` : 'none'}; everything else on it is blocked.`);
  }

  // Tracker
  const tr = config.capabilities?.tracker ?? {};
  const filing = config.tracker_policy?.filing ?? 'draft-only';
  if (!tr.tool || tr.tool === 'none') add('info', 'No tracker connected', 'Bug drafts are saved as files in qa/bugs; you copy them into your tracker.');
  else {
    const name = (tr.server_prefix ?? '').replace(/^mcp__|__$/g, '');
    const jira = tr.tool === 'jira';
    const gh = servers.find((s) => (name && s.name === name) || (jira ? isAtlassian(s) : isGithub(s)));
    if (!gh) add(filing === 'draft-only' ? 'warn' : 'fail', `Tracker helper for ${tr.tool} not found`, `Filing mode: ${filing}.`, `See plugins/reconqa/adapters/tracker/${tr.tool}.md in the ReconQA folder.`);
    else add('ok', `Tracker helper "${gh.name}" (${gh.scope} scope)`, `${jira ? 'Project' : 'Repo'}: ${(jira ? tr.project : tr.repo) ?? 'not set'}; filing mode: ${filing}.`);
    if (jira && !tr.site) add('fail', 'Jira site not set', 'The write gate refuses every filing without it.', 'Set capabilities.tracker.site: <yourteam.atlassian.net or the cloudId> in .reconqa/kit.yml');
    if (jira && !tr.project) add('fail', 'Jira project not set', 'The write gate refuses every filing without it.', 'Set capabilities.tracker.project: <project key, e.g. QA> in .reconqa/kit.yml');
    if (!jira && !tr.repo) add('fail', 'Tracker repo not set', 'The write gate refuses every filing without it.', 'Set capabilities.tracker.repo: owner/name in .reconqa/kit.yml');
  }

  // Write gate
  if (existsSync(join(PLUGIN_ROOT, 'hooks', 'hooks.json'))) add('ok', 'Write gate installed', 'It asks before any tracker write and blocks deletes.');
  else add('fail', 'Write gate files missing', 'hooks/hooks.json not found in the plugin.', 'Reinstall the plugin.');
  return checks;
}

const ICON = { ok: '[ok]  ', warn: '[warn]', fail: '[FAIL]', info: '[info]' };
export function render(checks) {
  const lines = [];
  for (const c of checks) {
    lines.push(`${ICON[c.level]} ${c.title}`);
    if (c.detail) for (const l of c.detail.split('\n')) lines.push(`       ${l}`);
    if (c.fix) { const [first, ...rest] = c.fix.split('\n'); lines.push(`       Fix: ${first}`); for (const l of rest) lines.push(`       ${l}`); }
  }
  const n = (l) => checks.filter((c) => c.level === l).length;
  lines.push('', n('fail') ? `${n('fail')} problem(s) to fix, ${n('warn')} warning(s).` : `Ready. ${n('warn')} warning(s).`);
  return lines.join('\n');
}

if (isMain(import.meta.url)) {
  const i = process.argv.indexOf('--project');
  const checks = await doctor(i > 0 ? process.argv[i + 1] : '.');
  console.log(process.argv.includes('--json') ? JSON.stringify(checks, null, 2) : render(checks));
  process.exit(checks.some((c) => c.level === 'fail') ? 1 : 0);
}
