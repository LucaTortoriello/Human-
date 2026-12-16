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
