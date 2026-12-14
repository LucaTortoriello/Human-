import { CONFIG, distance, nearestPoint } from './geometry.js';

export function createMetrics() {
  return { count: 0, deviation: 0, rawDeviation: 0, correction: 0, inside: 0, exits: 0, wasInside: true };
}

export function recordSample(metrics, raw, output) {
  const deviation = nearestPoint(output).distance;
  const inside = deviation <= CONFIG.tolerance + 1e-8;
  metrics.count++;
  metrics.deviation += deviation;
  if (raw) {
    metrics.rawDeviation += nearestPoint(raw).distance;
    metrics.correction += distance(raw, output);
  }
  if (inside) metrics.inside++;
  if (metrics.wasInside && !inside) metrics.exits++;
  metrics.wasInside = inside;
}

export function summarize(metrics, elapsed, automatic = false) {
  const n = metrics.count;
  return {
    samples: n, elapsed,
    meanDeviation: n ? metrics.deviation / n : null,
    meanRawDeviation: n && !automatic ? metrics.rawDeviation / n : null,
    meanCorrection: n && !automatic ? metrics.correction / n : null,
    exits: metrics.exits,
    insidePercent: n ? 100 * metrics.inside / n : null,
  };
}
