import { random, shuffle } from './random.js';
import { normalize, distributionMetrics } from './metrics.js';

export const COLLAPSE_CONFIG = Object.freeze({ seed: 137, counts: Object.freeze([70, 44, 28, 20, 16, 12, 6, 4]), quota: 25, maxGenerations: 100 });
export const categories = Object.freeze(['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'R1', 'R2']);

export function sampleCategory(probabilities, u) {
  const p = normalize(probabilities);
  let cumulative = 0, last = null;
  for (let i = 0; i < p.length; i++) {
    if (p[i] > 0) last = i;
    cumulative += p[i];
    if (u < cumulative) return i;
  }
  return last; // Nessuna categoria se la distribuzione è vuota.
}

export class CollapseExperiment {
  constructor({ seed = COLLAPSE_CONFIG.seed, quota = COLLAPSE_CONFIG.quota } = {}) {
    this.seed = seed >>> 0;
    this.referenceCounts = [...COLLAPSE_CONFIG.counts];
    this.reference = Object.freeze(shuffle(this.referenceCounts.flatMap((n, i) => Array(n).fill(i)), random(this.seed)));
    this.size = this.reference.length;
    this.reset(quota);
  }

  reset(quota = this.quota) {
    this.quota = Math.max(0, Math.min(100, Math.round(Number(quota) || 0)));
    this.generation = 0;
    this.pure = [...this.referenceCounts]; this.mixed = [...this.referenceCounts];
    this.history = [this.snapshot()];
  }

  step(steps = 1) {
    const count = Math.max(0, Math.min(COLLAPSE_CONFIG.maxGenerations - this.generation, Math.floor(steps)));
    for (let j = 0; j < count; j++) {
      const rng = random((this.seed + Math.imul(this.generation + 1, 0x9E3779B9)) >>> 0);
      const pureP = normalize(this.pure), mixedP = normalize(this.mixed);
      const pure = Array(categories.length).fill(0), mixed = Array(categories.length).fill(0);
      const retained = Math.round(this.size * this.quota / 100);
      for (let i = 0; i < this.size; i++) {
        // Stessi numeri casuali per i due scenari; a quota 0 coincidono esattamente.
        const u = rng();
        pure[sampleCategory(pureP, u)]++;
        mixed[i < retained ? this.reference[i] : sampleCategory(mixedP, u)]++;
      }
      this.pure = pure; this.mixed = mixed; this.generation++;
      this.history.push(this.snapshot());
    }
    return this.snapshot();
  }

  snapshot() {
    return {
      generation: this.generation, quota: this.quota,
      pure: { counts: [...this.pure], ...distributionMetrics(this.pure, this.referenceCounts) },
      mixed: { counts: [...this.mixed], ...distributionMetrics(this.mixed, this.referenceCounts) },
    };
  }
}
