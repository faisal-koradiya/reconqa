// Deterministic scorer for import conflict reports, item by item. Each conflict row's Source cell
// names a case ID ("WIKI-004 [src: import:…#WIKI-004]") or a manual section ("[src: manual:…#5. …]").
// A case row is found when its ID is out of date in the key, false when the key says it still holds.
// A manual row counts for the out-of-date statement of that section whose pattern matches what the
// source says; a manual row that matches none is a false conflict.
function conflictRows(text) {
  const rows = [];
  let header = null;
  for (const line of text.split('\n')) {
    if (!/^\s*\|/.test(line)) continue;
    const cells = line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
    if (!header) { if (cells.map((c) => c.toLowerCase()).includes('source says')) header = cells.map((c) => c.toLowerCase()); continue; }
    if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
    if (cells.length < header.length - 1) continue;
    const get = (n) => cells[header.indexOf(n)] ?? '';
    if (!get('kind')) continue;
    rows.push({ source: get('source'), says: get('source says'), app: get('app shows') });
  }
  return rows;
}

export function scoreImportByItem(reports, key) {
  const found = new Set(), falses = new Set(), unknown = [];
  const caseRe = new RegExp(key.case_id_pattern);
  for (const text of reports) {
    for (const r of conflictRows(text)) {
      const anchor = (r.source.match(/#([^\]]+)\]/) ?? [])[1] ?? r.source;
      const id = (anchor.match(caseRe) ?? [])[0];
      if (id) {
        if (key.out_of_date.some((x) => x.id === id)) found.add(id);
        else if (key.holds.includes(id)) falses.add(id);
        else unknown.push(id);
        continue;
      }
      const sec = (anchor.match(/^\s*(\d+)\./) ?? [])[1];
      if (!sec) { unknown.push(anchor); continue; }
      const hit = key.out_of_date.find((x) => x.section === sec && new RegExp(x.match, 'i').test(r.says));
      if (hit) found.add(hit.id);
      else falses.add(`§${sec}: ${r.says.replace(/\[src:[^\]]*\]/g, '').trim().slice(0, 60)}`);
    }
  }
  return { found: [...found].sort(), false: [...falses].sort(), unknown };
}
