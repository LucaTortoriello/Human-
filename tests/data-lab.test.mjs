import test from 'node:test';
import assert from 'node:assert/strict';
import { random } from '../src/labs/data/random.js';
import { BIAS_CONFIG, generateDataset, trainingSet } from '../src/labs/data/dataset.js';
import { classify, predict } from '../src/labs/data/knn.js';
import { confusionMatrix, classificationMetrics, normalize, entropy, totalVariation, distributionMetrics } from '../src/labs/data/metrics.js';
import { CollapseExperiment, COLLAPSE_CONFIG, sampleCategory } from '../src/labs/data/generative.js';
import { representations } from '../src/labs/data/ontology.js';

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
  assert.equal(entropy([]),null); assert.equal(entropy([0,0]),null);
  assert.equal(totalVariation([0,0],[1,0]),null);
  assert.equal(distributionMetrics([0,0],[1,1],[]).rareFrequency,null);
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

test('normalizzazione, entropia (bit) e total variation su distribuzioni note', () => {
  assert.deepEqual(normalize([2,2,0]),[.5,.5,0]);
  assert.deepEqual(normalize([0,0]),[0,0]);
  near(entropy([1,1]),1); near(entropy([0,5]),0); near(entropy([1,1,1,1]),2);
  near(totalVariation([1,0],[0,1]),1); near(totalVariation([1,1],[1,1]),0); near(totalVariation([3,1],[1,3]),.5);
  assert.throws(() => normalize([-1,1]),RangeError);
  assert.throws(() => totalVariation([1],[1,1]),RangeError);
});

test('campionamento categorico non resuscita categorie a probabilità zero', () => {
  for (const u of [0,.001,.5,.999999]) assert.equal(sampleCategory([0,4,0],u),1);
  assert.equal(sampleCategory([0,0],.5),null);
  assert.equal(sampleCategory([1,1],.1),0); assert.equal(sampleCategory([1,1],.9),1);
});

test('generazioni riproducibili, dimensione finita e frequenze normalizzate', () => {
  const a = new CollapseExperiment(), b = new CollapseExperiment();
  assert.deepEqual(a.step(10),b.step(10));
  assert.equal(a.history.length,11);
  for (const row of a.history) for (const key of ['pure','mixed']) {
    assert.equal(row[key].counts.reduce((x,y)=>x+y,0),200);
    near(normalize(row[key].counts).reduce((x,y)=>x+y,0),1);
    assert.ok(row[key].counts.every(n=>Number.isInteger(n) && n>=0));
  }
});

test('condizioni comparabili: quota zero coincide, riferimento immutato e quota totale preserva esattamente', () => {
  const zero = new CollapseExperiment({quota:0}); const before = [...zero.reference];
  const s = zero.step(10); assert.deepEqual(s.pure.counts,s.mixed.counts); assert.deepEqual(zero.reference,before);
  const full = new CollapseExperiment({quota:100});
  assert.deepEqual(full.step(10).mixed.counts,COLLAPSE_CONFIG.counts);
});

test('seed dimostrativo 137: perdita rara effettiva entro 10 generazioni, senza decrementi prescritti', () => {
  const e = new CollapseExperiment(); const s = e.step(10);
  assert.equal(s.pure.counts[7],0); assert.equal(s.pure.present,7); assert.equal(s.mixed.present,8);
  assert.ok(s.pure.distance > s.mixed.distance);
  e.step(10); assert.equal(e.pure[7],0);
  assert.ok(e.history.some((row,i,rows)=>i>0 && row.pure.entropy>rows[i-1].pure.entropy));
});

test('reset generativo ricostruisce la sequenza; limite generazioni e preset bias ripristinabili', () => {
  const e = new CollapseExperiment(); const first = e.step(10);
  e.reset(); assert.equal(e.generation,0); assert.equal(e.history.length,1);
  assert.deepEqual(e.pure,COLLAPSE_CONFIG.counts); assert.deepEqual(e.step(10),first);
  e.reset(50); assert.equal(e.quota,50); assert.equal(e.generation,0);
  e.step(1000); assert.equal(e.generation,COLLAPSE_CONFIG.maxGenerations);
  const d=generateDataset(); const original=trainingSet(d,2); trainingSet(d,80); assert.deepEqual(trainingSet(d,2),original);
});

test('sette rappresentazioni distinte con valore, contesto, esclusioni e limiti', () => {
  assert.equal(representations.length,7); assert.equal(new Set(representations.map(p=>p.id)).size,7);
  for(const item of representations) for(const key of ['value','phenomenon','excluded','context','limit','time']) assert.ok(item[key].length>0);
});
