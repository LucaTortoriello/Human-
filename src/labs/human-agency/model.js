import { CONFIG, startPoint, endPoint, checkpoints, pathLength, pointAtLength, distance, clamp, assistPoint } from './geometry.js';
import { createMetrics, recordSample, summarize } from './metrics.js';

export const modes = Object.freeze({
  manual: { label: 'A · Manuale', note: 'Muovi tu il cursore. Il sistema registra il percorso senza correggerlo.' },
  automatic: { label: 'B · Automazione totale', note: 'Il codice esegue il percorso in circa 5 secondi. Tu osservi e puoi interromperlo.' },
  assisted: { label: 'C · Assistenza adattiva', note: 'Muovi tu il cursore. Una correzione parziale cresce con la deviazione; non esegue il compito al tuo posto.' },
  transfer: { label: 'Prova finale · Senza assistenza', note: 'Una nuova prova manuale facoltativa. Il confronto non dimostra apprendimento.' },
});

export class AgencyTrial {
  constructor(mode = 'manual', strength = 60) {
    if (!Object.hasOwn(modes, mode)) throw new Error('Modalità sconosciuta');
    this.mode = mode;
    this.strength = clamp(Number(strength) || 0, 0, 100);
    this.status = 'ready';
    this.raw = { ...startPoint };
    this.output = { ...startPoint };
    this.rawTrace = [];
    this.outputTrace = [];
    this.metrics = createMetrics();
    this.gate = 0;
    this.remainder = 0;
    this.autoDistance = 0;
    this.elapsed = 0;
  }

  start(now) {
    if (this.status !== 'ready') return;
    this.startedAt = now;
    this.status = 'running';
    this.sample(this.mode === 'automatic' ? null : this.raw, this.output);
  }

  sample(raw, output) {
    if (raw) this.rawTrace.push({ ...raw });
    this.outputTrace.push({ ...output });
    recordSample(this.metrics, raw, output);
  }

  updateClock(now) {
    if (this.status === 'running') this.elapsed = Math.max(0, now - this.startedAt);
  }

  processPoint(raw, now, measured = true) {
    this.raw = { ...raw };
    this.output = this.mode === 'assisted' ? assistPoint(raw, this.strength) : { ...raw };
    if (measured) this.sample(raw, this.output);
    if (this.gate < checkpoints.length && distance(this.output, checkpoints[this.gate]) <= CONFIG.tolerance) this.gate++;
    // Anche il comando umano deve raggiungere l’arrivo: la correzione non conclude il compito.
    if (this.gate === checkpoints.length && distance(raw, endPoint) <= CONFIG.finishRadius && distance(this.output, endPoint) <= CONFIG.finishRadius) {
      if (!measured) this.sample(raw, this.output);
      this.updateClock(now);
      this.status = 'completed';
    }
  }

  moveTo(point, now) {
    if (this.status !== 'running' || this.mode === 'automatic') return;
    const target = { x: clamp(point.x, 12, CONFIG.width - 12), y: clamp(point.y, 12, CONFIG.height - 12) };
    const from = { ...this.raw };
    const length = distance(from, target);
    if (length < 1e-8) return;
    let traveled = CONFIG.sampleStep - this.remainder;
    for (; traveled <= length + 1e-8; traveled += CONFIG.sampleStep) {
      const t = Math.min(1, traveled / length);
      this.processPoint({ x: from.x + t * (target.x - from.x), y: from.y + t * (target.y - from.y) }, now);
      if (this.status !== 'running') return;
    }
    this.remainder = (this.remainder + length) % CONFIG.sampleStep;
    this.processPoint(target, now, false);
    this.updateClock(now);
  }

  advanceAutomatic(now) {
    if (this.status !== 'running' || this.mode !== 'automatic') return;
    this.updateClock(now);
    const target = pathLength * clamp(this.elapsed / CONFIG.autoDuration, 0, 1);
    while (this.autoDistance + CONFIG.sampleStep <= target) {
      this.autoDistance += CONFIG.sampleStep;
      this.output = pointAtLength(this.autoDistance);
      this.sample(null, this.output);
    }
    this.output = pointAtLength(target);
    this.gate = Math.min(checkpoints.length, Math.floor(target / pathLength * checkpoints.length));
    if (target === pathLength) {
      if (distance(this.outputTrace.at(-1), endPoint) > 1e-8) this.sample(null, endPoint);
      this.status = 'completed';
    }
  }

  interrupt(now) {
    if (this.status !== 'running') return;
    this.updateClock(now);
    this.status = 'interrupted';
  }

  summary() { return summarize(this.metrics, this.elapsed, this.mode === 'automatic'); }
  result() { return this.status === 'completed' ? { ...this.summary(), mode: this.mode, strength: this.mode === 'assisted' ? this.strength : null, authorship: null } : null; }
}
