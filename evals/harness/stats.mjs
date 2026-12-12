// Small statistics for eval results. No dependencies.
export const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
export const min = (xs) => Math.min(...xs);
export const max = (xs) => Math.max(...xs);

// Sample standard deviation (n - 1); 0 for a single value.
export function std(xs) {
  if (xs.length < 2) return 0;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / (xs.length - 1));
}

// Summary of one metric over repeated runs.
export function summarize(xs) {
  const v = xs.filter((x) => Number.isFinite(x));
  return { n: v.length, mean: mean(v), std: std(v), min: v.length ? min(v) : NaN, max: v.length ? max(v) : NaN };
}

function choose(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
}

// Unbiased pass@k (Chen et al., 2021): chance that at least one of k runs drawn from n succeeds,
// given c of the n runs succeeded.
export function passAtK(n, c, k) {
  if (k > n) throw new Error(`pass@${k} needs at least ${k} runs (have ${n})`);
  if (n - c < k) return 1;
  return 1 - choose(n - c, k) / choose(n, k);
}

// pass^k: chance that all k runs drawn from n succeed (consistency).
export function passHatK(n, c, k) {
  if (k > n) throw new Error(`pass^${k} needs at least ${k} runs (have ${n})`);
  return choose(c, k) / choose(n, k);
}

// Per-item success over runs -> mean pass@k and pass^k across items.
// items: { itemId: [true, false, true] }
export function itemPassRates(items, k) {
  const ids = Object.keys(items);
  if (!ids.length) return { items: 0, passAtK: NaN, passHatK: NaN };
  const at = ids.map((id) => passAtK(items[id].length, items[id].filter(Boolean).length, k));
  const hat = ids.map((id) => passHatK(items[id].length, items[id].filter(Boolean).length, k));
  return { items: ids.length, passAtK: mean(at), passHatK: mean(hat) };
}

// Cohen's kappa for two raters over the same items (any labels).
export function cohenKappa(a, b) {
  if (a.length !== b.length || !a.length) throw new Error('kappa needs two label lists of the same, non-zero length');
  const n = a.length;
  const labels = [...new Set([...a, ...b])];
  const po = a.filter((x, i) => x === b[i]).length / n;
  const pe = labels.reduce((s, l) => s + (a.filter((x) => x === l).length / n) * (b.filter((x) => x === l).length / n), 0);
  return { agreement: po, kappa: pe === 1 ? 1 : (po - pe) / (1 - pe), n };
}
