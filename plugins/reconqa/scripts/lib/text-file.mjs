// Reads a text file a person exported: UTF-8 or UTF-16 (Excel's "Unicode text"). Anything else is refused with the way
// out, instead of quietly turning accents into "�".
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

export function readText(file) {
  const b = readFileSync(file);
  const utf16 = b[0] === 0xff && b[1] === 0xfe ? 'utf-16le' : b[0] === 0xfe && b[1] === 0xff ? 'utf-16be' : null;
  if (!utf16 && b.includes(0)) throw new Error(`${basename(file)} is not a text file. In a spreadsheet, use "Save as" or "Download" and choose "CSV UTF-8"`);
  let text;
  try { text = new TextDecoder(utf16 ?? 'utf-8', { fatal: true }).decode(b); }
  catch { throw new Error(`${basename(file)} is not saved as UTF-8, so accents and special letters would be damaged. In Excel, use "Save as" and choose "CSV UTF-8 (Comma delimited)"; in a text editor, choose the encoding UTF-8`); }
  return text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
}
