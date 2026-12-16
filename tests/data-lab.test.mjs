import test from 'node:test';
import assert from 'node:assert/strict';
import { random } from '../src/labs/data/random.js';
import { BIAS_CONFIG, generateDataset, trainingSet } from '../src/labs/data/dataset.js';
import { classify, predict } from '../src/labs/data/knn.js';
import { confusionMatrix, classificationMetrics } from '../src/labs/data/metrics.js';

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, `${a} ≠ ${b}`);

test('PRNG e dataset sono riproducibili; seed diversi producono coordinate diverse', () => {
  const a = random(137), b = random(137);
  assert.deepEqual(Array.from({ length: 100 }, a), Array.from({ length: 100 }, b));
  assert.deepEqual(generateDataset(), generateDataset());
  assert.notDeepEqual(generateDataset(4).fixed, generateDataset(5).fixed);
});

test('training e test separati, comuni fissi e rari annidati; nessuna mutazione del test', () => {
  const data = generateDataset(), before = JSON.stringify(data.test);
  const low = trainingSet(data, 2), high = trainingSet(data, 80);
  assert.equal(low.length, 242); assert.equal(high.length, 320);
  assert.equal(data.test.length, 240); assert.equal(data.test.filter(p => p.group === 'rare').length, 12);
  assert.deepEqual(low.slice(0, 240), high.slice(0, 240));
  assert.deepEqual(low, high.slice(0, 242));
  const testIds = new Set(data.test.map(p => p.id));
  for (const point of high) assert.ok(!testIds.has(point.id));
  const coordinates = new Set(data.test.map(p => `${p.x},${p.y}`));
  for (const point of high) assert.ok(!coordinates.has(`${point.x},${point.y}`));
  predict(high, data.test); assert.equal(JSON.stringify(data.test), before);
  assert.equal(trainingSet(data, -4).length, 240); assert.equal(trainingSet(data, 1000).length, 320);
});

test('k-NN: vicini euclidei, voto di maggioranza, k troncato al training', () => {
  const train = [{ id:'a', x:0, y:0, label:0 }, { id:'b', x:1, y:0, label:1 }, { id:'c', x:1, y:1, label:1 }];
  assert.equal(classify(train, { x:.05, y:0 }, 1).label, 0);
  assert.equal(classify(train, { x:.05, y:0 }, 3).label, 1);
  assert.equal(classify(train, { x:1, y:1 }, 9).neighbors.length, 3);
  assert.equal(classify([], { x:0, y:0 }).label, null);
  assert.throws(() => classify(train, {x:0,y:0}, 0), RangeError);
});

test('pareggi riproducibili: distanza totale, classe 0 e ID alla frontiera', () => {
  const closePositive = [{id:'a',x:3,y:0,label:0},{id:'b',x:1,y:0,label:1}];
  assert.equal(classify(closePositive,{x:0,y:0},2).label,1);
  const equal = [{id:'b',x:-1,y:0,label:1},{id:'a',x:1,y:0,label:0}];
  assert.equal(classify(equal,{x:0,y:0},2).label,0);
  assert.equal(classify(equal,{x:0,y:0},1).label,0);
  const first = classify(equal,{x:0,y:0},1), reversed = classify([...equal].reverse(),{x:0,y:0},1);
  assert.equal(first.label,reversed.label);
  assert.deepEqual(first.neighbors.map(n=>n.sample.id),reversed.neighbors.map(n=>n.sample.id));
});

test('matrice di confusione e metriche verificate su un esempio noto', () => {
  const truth = [{label:1,group:'rare'},{label:1,group:'rare'},{label:1,group:'common'},{label:0},{label:0}];
  const cm = confusionMatrix(truth, [1,0,1,1,0].map(label => ({label})));
  assert.deepEqual(cm,{tp:2,tn:1,fp:1,fn:1,unclassified:0,rareTP:1,rareFN:1});
  const m = classificationMetrics(cm);
  near(m.accuracy,.6); near(m.sensitivity,2/3); near(m.rareSensitivity,.5); assert.equal(m.falseNegatives,1);
  assert.throws(() => confusionMatrix(truth, []),RangeError);
});

test('denominatori nulli e predizioni assenti non diventano percentuali inventate', () => {
  const cm = confusionMatrix([{label:1,group:'rare'}],[{label:null}]);
  assert.equal(cm.unclassified,1);
  const m = classificationMetrics(cm);
  assert.equal(m.accuracy,null); assert.equal(m.sensitivity,null); assert.equal(m.rareSensitivity,null);
});

test('preset reale: buona accuratezza, sottotipo raro perso; riequilibrio migliora la sensibilità rara', () => {
  const data = generateDataset();
  const evaluate = n => classificationMetrics(confusionMatrix(data.test,predict(trainingSet(data,n),data.test,BIAS_CONFIG.k)));
  const low = evaluate(BIAS_CONFIG.presetRare), high = evaluate(80);
  assert.ok(low.accuracy >= .9); assert.ok(low.rareSensitivity <= .2);
  assert.equal(low.falseNegatives,12); assert.ok(high.rareSensitivity > low.rareSensitivity);
  // Il miglioramento non è imposto a ogni metrica; restano falsi positivi.
  assert.ok(confusionMatrix(data.test,predict(trainingSet(data,80),data.test)).fp > 0);
});
