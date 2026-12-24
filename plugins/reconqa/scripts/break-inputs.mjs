#!/usr/bin/env node
// Extreme mode input catalogue: odd, long and wrong values a robust form or API must survive.
//   node break-inputs.mjs [--project <dir>]   prints the catalogue as JSON
// Fixed list on purpose: the model uses only these (plus the atlas limits ±1), never invents its
// own attack strings. Values use the test-data prefix where a name is expected.
import { load } from './lib/kit.mjs';
import { isMain } from './lib/paths.mjs';

export function catalogue(prefix = 'reconqa') {
  return {
    note: 'Use one value per field and attempt. "codes" names characters you cannot see. Never write a long value out yourself. API: put {{repeat:x:5000}} in the body, the driver fills it in. Browser: type 50 characters, then select all, copy, and paste as often as needed. On Android only plain ASCII can be typed.',
    text: [
      { id: 'empty', value: '' }, { id: 'spaces', value: '   ' }, { id: 'padded', value: `  ${prefix} padded  ` },
      { id: 'long-256', value: 'x'.repeat(256), repeat: 'x × 256' }, { id: 'long-5000', value: null, repeat: 'x × 5000' },
      { id: 'apostrophe', value: `${prefix} O'Brien` }, { id: 'quotes', value: `${prefix} "quoted"` },
      { id: 'html', value: `${prefix} <b>bold</b>` }, { id: 'script-tag', value: `${prefix} <script>alert(1)</script>`, why: 'is it shown as text, not run?' },
      { id: 'sql-like', value: `${prefix}' OR '1'='1`, why: 'is it stored as text, without a server error?' },
      { id: 'percent', value: `${prefix} 100% %s %n` }, { id: 'backslash', value: `${prefix} a\\b` }, { id: 'path', value: '../../etc' },
      { id: 'null-word', value: 'null' }, { id: 'undefined-word', value: 'undefined' },
      { id: 'emoji', value: `${prefix} 😀👍`, nonAscii: true }, { id: 'accents', value: `${prefix} Zoë Ångström`, nonAscii: true },
      { id: 'right-to-left', value: `${prefix} مرحبا`, nonAscii: true }, { id: 'chinese', value: `${prefix} 测试`, nonAscii: true },
      { id: 'zero-width', codes: 'the prefix, then U+200B', value: `${prefix}​`, nonAscii: true, why: 'a hidden character after the name: found by search, seen as a duplicate?' },
      { id: 'invisible-only', value: '\u200b', codes: 'U+200B', nonAscii: true, why: 'looks empty: does a required field accept it?' },
      { id: 'newline', value: `${prefix}\nsecond line`, nonAscii: true },
    ],
    number: [['zero', '0'], ['negative', '-1'], ['minus-zero', '-0'], ['decimal', '0.1'], ['three-decimals', '1.005'], ['exponent', '1e3'], ['infinite', '1e309'],
      ['huge', '99999999999999999999'], ['nan', 'NaN'], ['infinity-word', 'Infinity'], ['comma', '1,000'], ['spaced', ' 5 '], ['arabic-digit', '٣']].map(([id, value]) => ({ id, value })),
    email: [['plain', `${prefix}@example.test`], ['plus', `${prefix}+tag@example.test`], ['no-dot', `${prefix}@example`], ['two-ats', `${prefix}@@example.test`],
      ['dot-before-at', `${prefix}.@example.test`], ['trailing-space', `${prefix}@example.test `], ['long-name', `${'a'.repeat(65)}@example.test`]].map(([id, value]) => ({ id, value })),
    date: [['not-a-leap-day', '2026-02-29'], ['leap-day', '2024-02-29'], ['year-1900', '1900-01-01'], ['year-9999', '9999-12-31'], ['month-13', '2026-13-01'], ['other-order', '31/12/2026'], ['empty', '']].map(([id, value]) => ({ id, value })),
    json: [{ id: 'string', value: 'text', for: 'number fields' }, { id: 'number', value: 123, for: 'string fields' }, { id: 'true', value: true }, { id: 'null', value: null }, { id: 'array', value: [] }, { id: 'object', value: {} }],
    actions: [['submit-twice', 'submit twice quickly'], ['create-3-times', 'repeat the same create 3 times'], ['back-during-save', 'back during save'], ['reload-during-save', 'reload during save'],
      ['change-after-error', 'change a field after its error appeared'], ['leave-and-return', 'leave and come back'], ['actions-twice', 'use every harmless action of a saved record twice in a row, also on the records with the largest and smallest value, then reload']].map(([id, what]) => ({ id, what })),
  };
}

/** The ids a report must account for, per field type. 'limits' = the field's own limit -1, exact and +1. */
export function requiredIds() {
  const c = catalogue(), ids = (k) => c[k].map((x) => x.id);
  return { text: [...ids('text'), 'limits'], number: [...ids('number'), 'limits'], email: ids('email'), date: ids('date'), json: ids('json'), actions: ids('actions'), choice: [] };
}

if (isMain(import.meta.url)) {
  const i = process.argv.indexOf('--project');
  let prefix = 'reconqa';
  try { prefix = load(i > 0 ? process.argv[i + 1] : '.').config?.app?.test_data?.prefix ?? prefix; } catch { /* defaults */ }
  console.log(JSON.stringify(catalogue(prefix), null, 2));
}
