export const environment = Object.freeze({value:38,threshold:30,unit:'°C'});
export function evaluateRule({value,threshold}) {
  if (!Number.isFinite(value) || !Number.isFinite(threshold)) throw new TypeError('Premesse numeriche non valide');
  return value > threshold;
}
