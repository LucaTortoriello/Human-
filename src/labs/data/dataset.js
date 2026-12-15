import { random, normal } from './random.js';

export const BIAS_CONFIG = Object.freeze({ trainSeed: 314159, testSeed: 271828, k: 5, maxRare: 80, presetRare: 2 });
export const groupNames = Object.freeze({ negative: 'Negativo', common: 'Positivo comune', rare: 'Positivo raro' });

function cloud(rng, prefix, count, group, cx, cy, sx, sy = sx) {
  return Array.from({ length: count }, (_, i) => Object.freeze({
    id: `${prefix}-${i + 1}`, group, label: group === 'negative' ? 0 : 1,
    x: Math.max(.02, Math.min(.98, cx + sx * normal(rng))),
    y: Math.max(.02, Math.min(.98, cy + sy * normal(rng))),
  }));
}

export function generateDataset(trainSeed = BIAS_CONFIG.trainSeed, testSeed = BIAS_CONFIG.testSeed) {
  const trainRng = random(trainSeed), testRng = random(testSeed);
  const fixed = Object.freeze([
    ...cloud(trainRng, 'train-n', 128, 'negative', .26, .30, .085),
    ...cloud(trainRng, 'train-n-edge', 32, 'negative', .73, .38, .065),
    ...cloud(trainRng, 'train-c', 80, 'common', .30, .78, .075),
  ]);
  const rarePool = Object.freeze(cloud(trainRng, 'train-r', BIAS_CONFIG.maxRare, 'rare', .82, .22, .04));
  const test = Object.freeze([
    ...cloud(testRng, 'test-n', 112, 'negative', .26, .30, .085),
    ...cloud(testRng, 'test-n-edge', 32, 'negative', .73, .38, .065),
    ...cloud(testRng, 'test-c', 84, 'common', .30, .78, .075),
    ...cloud(testRng, 'test-r', 12, 'rare', .82, .22, .04),
  ]);
  return Object.freeze({ fixed, rarePool, test });
}

export function trainingSet(dataset, rareCount) {
  const n = Math.max(0, Math.min(BIAS_CONFIG.maxRare, Math.round(Number(rareCount) || 0)));
  // Sottoinsiemi annidati: nessun ricampionamento di negativi, comuni o test.
  return [...dataset.fixed, ...dataset.rarePool.slice(0, n)];
}
