export const DEFAULT_INPUTS = Object.freeze([80, 50, 20]);
export const DEFAULT_WEIGHTS = Object.freeze([50, 30, 20]);
export const technicalInputs = Object.freeze(['A · Carico del banco prova', 'B · Indice di latenza', 'C · Segnale di errore']);

function bounded(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) throw new TypeError('Valore non finito');
  return Math.max(0, Math.min(100, Math.round(number)));
}
function triple(values) {
  if (!Array.isArray(values) || values.length !== 3) throw new RangeError('Occorrono tre valori');
  return values.map(bounded);
}

export function normalizeWeights(raw) {
  const values = triple(raw), sum = values.reduce((a, b) => a + b, 0);
  return sum ? values.map(n => n / sum) : DEFAULT_WEIGHTS.map(n => n / 100);
}

export function scoreModel(inputs, rawWeights = DEFAULT_WEIGHTS, threshold = 60) {
  const values = triple(inputs), relative = triple(rawWeights), boundary = bounded(threshold);
  const effective = relative.some(value => value > 0) ? relative : DEFAULT_WEIGHTS;
  const sum = effective.reduce((a, b) => a + b, 0), weights = normalizeWeights(effective);
  const contributions = values.map((value, i) => value * weights[i]);
  const numerator = values.reduce((total, value, i) => total + value * effective[i], 0);
  const score = numerator / sum;
  // Con dominio intero, il confronto fra interi evita ambiguità float alla soglia.
  return { inputs: values, weights, contributions, score, threshold: boundary, recommend: numerator >= boundary * sum };
}

// Il dominio degli slider è intero: enumerazione esatta dei 101 valori possibili.
export function counterfactual(inputs, rawWeights, threshold, index) {
  if (![0, 1, 2].includes(index)) throw new RangeError('Input non previsto');
  const current = scoreModel(inputs, rawWeights, threshold);
  let best = null;
  for (let value = 0; value <= 100; value++) {
    const changed = [...current.inputs]; changed[index] = value;
    const result = scoreModel(changed, rawWeights, threshold);
    const delta = value - current.inputs[index];
    if (result.recommend !== current.recommend && (!best || Math.abs(delta) < Math.abs(best.delta))) {
      best = { index, from: current.inputs[index], value, delta, score: result.score, recommend: result.recommend };
    }
  }
  return best;
}
