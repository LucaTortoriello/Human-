// Coordinate logiche SVG: non sono millimetri né misure corporee.
export const CONFIG = Object.freeze({ width: 800, height: 360, tolerance: 18, finishRadius: 12, sampleStep: 4, autoDuration: 5000, maxCorrection: .65 });
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
export const ideal = Object.freeze(Array.from({ length: 321 }, (_, i) => {
  const t = i / 320;
  return Object.freeze({ x: 60 + 680 * t, y: 180 - 94 * Math.sin(2 * Math.PI * t) });
}));
export const startPoint = ideal[0];
export const endPoint = ideal.at(-1);
export const lengths = [0];
for (let i = 1; i < ideal.length; i++) lengths.push(lengths[i - 1] + distance(ideal[i - 1], ideal[i]));
export const pathLength = lengths.at(-1);

export function pointAtLength(s) {
  const value = clamp(s, 0, pathLength);
  const i = Math.max(1, lengths.findIndex(n => n >= value));
  const t = (value - lengths[i - 1]) / (lengths[i] - lengths[i - 1]);
  return { x: ideal[i - 1].x + t * (ideal[i].x - ideal[i - 1].x), y: ideal[i - 1].y + t * (ideal[i].y - ideal[i - 1].y) };
}

export function nearestPoint(p) {
  let best = { distance: Infinity, point: startPoint };
  for (let i = 1; i < ideal.length; i++) {
    const a = ideal[i - 1], b = ideal[i];
    const dx = b.x - a.x, dy = b.y - a.y;
    const t = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy), 0, 1);
    const point = { x: a.x + dx * t, y: a.y + dy * t };
    const deviation = distance(p, point);
    if (deviation < best.distance) best = { distance: deviation, point };
  }
  return best;
}

export function assistPoint(raw, strength) {
  const nearest = nearestPoint(raw);
  // Zona libera interna; guadagno crescente con la deviazione, sempre < 1.
  const gain = CONFIG.maxCorrection * clamp(strength, 0, 100) / 100 * clamp((nearest.distance - 5) / (CONFIG.tolerance * 2), 0, 1);
  return { x: raw.x + gain * (nearest.point.x - raw.x), y: raw.y + gain * (nearest.point.y - raw.y) };
}

export const checkpoints = Object.freeze(Array.from({ length: 8 }, (_, i) => pointAtLength(pathLength * (i + 1) / 8)));
export function pathData(points) {
  return points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}
