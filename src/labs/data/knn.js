export function classify(training, point, k = 5) {
  if (!Number.isInteger(k) || k < 1) throw new RangeError('k deve essere un intero positivo');
  const neighbors = training.map((sample, index) => ({
    sample, index, distance: Math.hypot(point.x - sample.x, point.y - sample.y),
  })).sort((a, b) => {
    const delta = a.distance - b.distance;
    if (delta !== 0) return delta;
    const aId = String(a.sample.id ?? a.index), bId = String(b.sample.id ?? b.index);
    return aId < bId ? -1 : aId > bId ? 1 : a.index - b.index;
  }).slice(0, k);
  if (!neighbors.length) return { label: null, neighbors, votes: [0, 0] };
  const votes = [0, 0], distances = [0, 0];
  for (const neighbor of neighbors) {
    const label = neighbor.sample.label;
    if (label !== 0 && label !== 1) throw new TypeError('Etichetta diversa da 0 o 1');
    votes[label]++; distances[label] += neighbor.distance;
  }
  // Parità di voti: distanza totale minore; parità ulteriore: classe 0.
  const label = votes[0] === votes[1] ? Number(distances[1] < distances[0]) : Number(votes[1] > votes[0]);
  return { label, neighbors, votes };
}

export function predict(training, test, k = 5) {
  return test.map(point => classify(training, point, k));
}
