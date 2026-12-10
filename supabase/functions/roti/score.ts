// roundness 0-100 of a finger-drawn path
export function scoreRoti(pts: number[][]): number {
  const n = pts.length;
  if (n < 20) return 0;
  const cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n;
  const radii = pts.map(([x, y]) => Math.hypot(x - cx, y - cy));
  const mean = radii.reduce((s, r) => s + r, 0) / n;
  if (mean < 10) return 0; // a dot is not a roti
  const cv = Math.sqrt(radii.reduce((s, r) => s + (r - mean) ** 2, 0) / n) / mean;
  const gap = Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) / mean;
  const bins = new Set(pts.map(([x, y]) => Math.floor(((Math.atan2(y - cy, x - cx) + Math.PI) / (2 * Math.PI)) * 36) % 36));
  const coverage = bins.size / 36;
  // ponytail: hand-tuned weights; cv 0.05 (careful hand) ~ 90
  let s = 100 - cv * 200 - Math.max(0, gap - 0.25) * 40;
  s *= Math.min(1, coverage / 0.9) ** 2;
  return Math.round(Math.max(0, Math.min(100, s)) * 10) / 10;
}
