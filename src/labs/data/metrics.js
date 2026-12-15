export const ratio = (numerator, denominator) => denominator > 0 ? numerator / denominator : null;

export function confusionMatrix(test, predictions) {
  if (test.length !== predictions.length) throw new RangeError('Predizioni e test devono avere la stessa lunghezza');
  const matrix = { tp: 0, tn: 0, fp: 0, fn: 0, unclassified: 0, rareTP: 0, rareFN: 0 };
  test.forEach((point, i) => {
    const predicted = predictions[i].label;
    if (predicted === null) { matrix.unclassified++; return; }
    if (![0, 1].includes(predicted) || ![0, 1].includes(point.label)) throw new TypeError('Etichetta non binaria');
    if (point.label === 1) {
      matrix[predicted === 1 ? 'tp' : 'fn']++;
      if (point.group === 'rare') matrix[predicted === 1 ? 'rareTP' : 'rareFN']++;
    } else matrix[predicted === 0 ? 'tn' : 'fp']++;
  });
  return matrix;
}

export function classificationMetrics(matrix) {
  const { tp, tn, fp, fn, rareTP, rareFN } = matrix;
  return { accuracy: ratio(tp + tn, tp + tn + fp + fn), sensitivity: ratio(tp, tp + fn), rareSensitivity: ratio(rareTP, rareTP + rareFN), falseNegatives: fn };
}

export function normalize(counts) {
  if (counts.some(n => !Number.isFinite(n) || n < 0)) throw new RangeError('Frequenze non valide');
  const total = counts.reduce((a, b) => a + b, 0);
  return counts.map(n => total ? n / total : 0);
}

export function entropy(counts) {
  const p = normalize(counts);
  if (!p.some(n => n > 0)) return null;
  return -p.reduce((sum, n) => sum + (n > 0 ? n * Math.log2(n) : 0), 0) || 0;
}

export function totalVariation(a, b) {
  if (a.length !== b.length) throw new RangeError('Categorie non allineate');
  const p = normalize(a), q = normalize(b);
  if (!p.some(n => n > 0) || !q.some(n => n > 0)) return null;
  return .5 * p.reduce((sum, n, i) => sum + Math.abs(n - q[i]), 0);
}

export function distributionMetrics(counts, reference, rareIndices = [6, 7]) {
  const total = counts.reduce((a, b) => a + b, 0);
  return { present: counts.filter(n => n > 0).length, rareCount: rareIndices.reduce((sum, i) => sum + (counts[i] ?? 0), 0), rareFrequency: ratio(rareIndices.reduce((sum, i) => sum + (counts[i] ?? 0), 0), total), entropy: entropy(counts), distance: totalVariation(counts, reference) };
}
