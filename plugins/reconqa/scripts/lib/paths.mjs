// The one place for path handling. Three spellings of the same file caused bugs before:
// backslashes on Windows, /var against /private/var on macOS, and a plugin or project folder reached
// through a link. Everything that compares, prints or limits paths uses these helpers; a test refuses
// hand-written versions elsewhere. Node built-ins only: the safety hook loads this too.
import { lstatSync, realpathSync } from 'node:fs';
import nodePath from 'node:path';
import { fileURLToPath } from 'node:url';

// Forward slashes, for text a person or a file reads. Only the system's own separator is changed: on
// Linux and macOS a backslash is a normal character in a file name. (`path` is a parameter for the tests.)
export const slash = (p, { path = nodePath } = {}) => String(p).split(path.sep).join('/');

// Absolute path with every link followed. A file that doesn't exist yet gets the real path of its nearest
// existing folder. A broken link has no real path: null, so callers refuse it instead of writing through it.
export function realPath(p) {
  let dir = nodePath.resolve(p);
  const rest = [];
  for (;;) {
    let there = true;
    try { lstatSync(dir); } catch (e) { if (e.code !== 'ENOENT' && e.code !== 'ENOTDIR') return null; there = false; }
    if (there) {
      // .native also expands Windows short names (RUNNER~1) and fixes the letter case on disk.
      try { return nodePath.join(realpathSync.native(dir), ...rest); } catch { return null; }
    }
    const up = nodePath.dirname(dir);
    if (up === dir) return null;
    rest.unshift(nodePath.basename(dir));
    dir = up;
  }
}

// Strictly below `base`, comparing the spelling only (no disk access). "..notes.md" is a normal name.
export function below(base, p, { path = nodePath } = {}) {
  const r = path.relative(base, p);
  return r !== '' && r !== '..' && !r.startsWith('..' + path.sep) && !path.isAbsolute(r);
}

// Really inside `base`, links followed on both sides.
export function inside(base, p) {
  const b = realPath(base), f = realPath(p);
  return b !== null && f !== null && below(b, f);
}

export function samePath(a, b) {
  const x = realPath(a), y = realPath(b);
  return x !== null && y !== null && nodePath.relative(x, y) === '';
}

// `p` as seen from `base`, with forward slashes, for messages and saved files.
export function relPath(base, p) {
  const b = nodePath.resolve(base), f = nodePath.resolve(p);
  if (b === f || below(b, f)) return slash(nodePath.relative(b, f));
  const rb = realPath(b), rf = realPath(f);
  return slash(rb && rf && below(rb, rf) ? nodePath.relative(rb, rf) : nodePath.relative(b, f));
}

// A folder or file starting with a dot anywhere in a relative path (.reconqa, .git), either slash.
export const hasDotPart = (rel) => String(rel).split(/[\\/]/).some((x) => x.startsWith('.'));

// A path a tool was given, resolved for reading or writing: the absolute path, or null when it is
// outside the project, in a dot-folder (also through a link), or a broken link.
export function projectFile(project, rel) {
  const f = nodePath.resolve(project, String(rel));
  if (hasDotPart(rel) || !inside(project, f)) return null;
  return hasDotPart(nodePath.relative(realPath(project), realPath(f))) ? null : f;
}

// Was this file started directly (node <file>)? Comparing spellings fails on Windows and through links,
// and then a checker does nothing and exits 0, which reads as a pass.
export function isMain(metaUrl) {
  return !!process.argv[1] && samePath(fileURLToPath(metaUrl), process.argv[1]);
}
