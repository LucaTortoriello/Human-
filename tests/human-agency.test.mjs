import test from 'node:test';
import assert from 'node:assert/strict';
import { AgencyTrial } from '../src/labs/human-agency/model.js';
import { CONFIG, ideal, startPoint, endPoint, assistPoint, distance } from '../src/labs/human-agency/geometry.js';
import { createMetrics, recordSample, summarize } from '../src/labs/human-agency/metrics.js';

test('il controllo manuale non corregge e completa il percorso ideale', () => {
  const trial = new AgencyTrial('manual'); trial.start(100);
  ideal.slice(1).forEach((p, i) => trial.moveTo(p, 101 + i));
  assert.equal(trial.status, 'completed');
  assert.equal(trial.gate, 8);
  assert.ok(trial.metrics.count > 180);
  assert.equal(trial.summary().meanCorrection, 0);
  assert.ok(trial.summary().meanDeviation < .01);
  assert.equal(trial.summary().insidePercent, 100);
  assert.ok(trial.result().elapsed > 0);
});

test('l’automazione genera campioni e termina solo con l’avanzamento temporale', () => {
  const trial = new AgencyTrial('automatic'); trial.start(0);
  trial.moveTo(endPoint, 10); assert.equal(trial.output.x, startPoint.x);
  trial.advanceAutomatic(2500);
  assert.equal(trial.status, 'running');
  assert.ok(trial.outputTrace.length > 50);
  assert.equal(trial.rawTrace.length, 0);
  trial.advanceAutomatic(CONFIG.autoDuration);
  assert.equal(trial.status, 'completed');
  assert.deepEqual(trial.output, { ...endPoint });
  assert.ok(trial.summary().meanDeviation < 1e-8);
  assert.equal(trial.summary().meanRawDeviation, null);
  assert.equal(trial.summary().meanCorrection, null);
});

test('assistenza deterministica parziale, zona libera e nessun movimento senza input', () => {
  const raw = { x: 200, y: 180 };
  const none = assistPoint(raw, 0), half = assistPoint(raw, 50), full = assistPoint(raw, 100);
  assert.deepEqual(none, raw);
  assert.deepEqual(assistPoint(raw, 100), full);
  assert.ok(distance(raw, half) > 0);
  assert.ok(distance(raw, full) > distance(raw, half));
  assert.deepEqual(assistPoint(startPoint, 100), startPoint);
  const trial = new AgencyTrial('assisted', 100); trial.start(0);
  trial.advanceAutomatic(100000); trial.updateClock(100000);
  assert.equal(trial.status, 'running'); assert.deepEqual(trial.raw, startPoint);
  trial.moveTo(raw, 100001);
  assert.notDeepEqual(trial.raw, trial.output);
  assert.ok(trial.summary().meanCorrection > 0);
  assert.ok(trial.summary().meanDeviation < trial.summary().meanRawDeviation);
});

test('raggiungere direttamente l’arrivo non salta i riferimenti ordinati', () => {
  for (const mode of ['manual', 'assisted', 'transfer']) {
    const trial = new AgencyTrial(mode, 100); trial.start(0); trial.moveTo(endPoint, 100);
    assert.equal(trial.status, 'running'); assert.equal(trial.result(), null);
  }
});

test('assistenza e prova finale completano soltanto con un percorso umano', () => {
  for (const mode of ['assisted', 'transfer']) {
    const trial = new AgencyTrial(mode, 100); trial.start(0);
    ideal.slice(1).forEach((p, i) => trial.moveTo(p, i + 1));
    assert.equal(trial.status, 'completed');
    assert.ok(distance(trial.raw, endPoint) <= CONFIG.finishRadius);
  }
});

test('campioni spaziali invarianti rispetto alla frequenza degli input sullo stesso segmento', () => {
  const once = new AgencyTrial(), many = new AgencyTrial(); once.start(0); many.start(0);
  once.moveTo({ x: 260, y: 180 }, 100);
  for (let x = 61; x <= 260; x++) many.moveTo({ x, y: 180 }, x);
  assert.deepEqual(once.metrics, many.metrics);
  assert.deepEqual(once.rawTrace, many.rawTrace);
});

test('uscite contate come transizioni, percentuali e medie derivate dai campioni', () => {
  const metrics = createMetrics();
  const outside = { x: 60, y: 300 };
  for (const p of [startPoint, outside, outside, startPoint, outside]) recordSample(metrics, p, p);
  const m = summarize(metrics, 300);
  assert.equal(m.exits, 2); assert.equal(m.samples, 5); assert.equal(m.insidePercent, 40);
  assert.equal(m.meanCorrection, 0);
  assert.ok(m.meanDeviation > 0);
  assert.equal(summarize(createMetrics(), 0).meanDeviation, null);
});

test('interruzione congela cursore, campioni e tempo, senza risultato completato', () => {
  for (const mode of ['manual', 'automatic', 'assisted']) {
    const trial = new AgencyTrial(mode); trial.start(0);
    if (mode === 'automatic') trial.advanceAutomatic(1000);
    else trial.moveTo({ x: 100, y: 150 }, 1000);
    trial.interrupt(1200);
    const before = JSON.stringify(trial);
    trial.advanceAutomatic(10000); trial.moveTo(endPoint, 10000); trial.updateClock(10000);
    assert.equal(JSON.stringify(trial), before); assert.equal(trial.result(), null);
  }
});
