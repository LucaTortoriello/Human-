import { AgencyTrial, modes } from './model.js';
import { checkpoints, distance, pathData } from './geometry.js';
import { session as exploreSession } from './session.js';

const decimal = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const number = n => n === null ? '—' : decimal.format(n);
const directions = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
const keys = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };

export function mountAgency(main,{session=exploreSession}={}) {
  const root = main.querySelector('#agency-lab');
  const $ = selector => root.querySelector(selector);
  const surface = $('#agency-surface');
  const events = new AbortController();
  const listen = (element, type, fn, options = {}) => element.addEventListener(type, fn, { ...options, signal: events.signal });
  let trial = new AgencyTrial(session.mode, session.strength);
  let frame = 0, pointer = null, lastPointer = null, committed = false, disposed = false, lastPaint = 0;

  function releasePointer() {
    const id = pointer;
    pointer = null;
    lastPointer = null;
    if (id !== null && surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
  }

  function cancelFrame() { cancelAnimationFrame(frame); frame = 0; }
  function announce(message) { $('#agency-state').textContent = message; }

  function paintGeometry() {
    const automatic = trial.mode === 'automatic';
    $('#agency-output-path').setAttribute('d', pathData([...trial.outputTrace, trial.output]));
    $('#agency-raw-path').setAttribute('d', automatic ? '' : pathData([...trial.rawTrace, trial.raw]));
    const assisted = trial.mode === 'assisted';
    // SVG usa l’attributo visibility: la proprietà hidden non è uniforme fra browser SVG.
    $('#agency-raw-cursor').setAttribute('visibility', assisted ? 'visible' : 'hidden');
    $('#agency-correction-line').setAttribute('visibility', assisted ? 'visible' : 'hidden');
    for (const [id, point] of [['agency-cursor', trial.output], ['agency-raw-cursor', trial.raw]]) {
      $(`#${id}`).setAttribute('cx', point.x);
      $(`#${id}`).setAttribute('cy', point.y);
    }
    for (const [attribute, value] of Object.entries({ x1: trial.raw.x, y1: trial.raw.y, x2: trial.output.x, y2: trial.output.y })) $('#agency-correction-line').setAttribute(attribute, value);
    root.querySelectorAll('[data-gate]').forEach((gate, i) => gate.classList.toggle('is-reached', i < trial.gate));
    const target = checkpoints[trial.gate];
    $('#agency-progress').textContent = `Riferimenti raggiunti: ${trial.gate} / 8 · Cursore x ${number(trial.output.x)}, y ${number(trial.output.y)} u${target ? ` · Prossimo riferimento: x ${number(target.x)}, y ${number(target.y)} u` : ''}${automatic ? ' · Esecuzione algoritmica, nessun comando umano.' : ''}`;
  }

  function paintMetrics() {
    const m = trial.summary();
    const values = m.samples ? {
      elapsed: `${number(m.elapsed / 1000)} s`, deviation: `${number(m.meanDeviation)} u`,
      exits: String(m.exits), inside: `${number(m.insidePercent)}%`,
      correction: trial.mode === 'automatic' ? 'N.a.' : `${number(m.meanCorrection)} u`,
    } : {};
    for (const key of ['elapsed', 'deviation', 'exits', 'inside', 'correction']) $(`#metric-${key}`).textContent = values[key] ?? '—';
    $('#agency-sample-note').textContent = m.samples ? `${m.samples} campioni spaziali ${trial.mode === 'automatic' ? 'generati dal codice' : 'dalla traccia del comando umano'} · ${trial.status === 'completed' ? 'Prova completata' : trial.status === 'interrupted' ? 'Prova interrotta: misure parziali, escluse dal confronto' : 'Misure parziali'}${trial.mode === 'assisted' ? ` · Deviazione del comando originale: ${number(m.meanRawDeviation)} u` : ''}.` : 'Nessun campione registrato. Le misure appariranno dopo l’avvio.';
  }

  function paintControls() {
    const running = trial.status === 'running';
    $('#agency-start').disabled = running;
    $('#agency-start').textContent = trial.status === 'ready' ? 'Avvia prova' : 'Ripeti prova';
    $('#agency-stop').disabled = !running;
    $('#agency-strength').disabled = running || trial.mode !== 'assisted';
    $('#agency-strength').value = session.strength;
    $('#agency-strength-value').value = `${session.strength}%`;
    $('#agency-mode-note').textContent = modes[trial.mode].note;
    root.querySelectorAll('[data-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === trial.mode)));
    $('#agency-transfer').setAttribute('aria-pressed', String(trial.mode === 'transfer'));
    root.querySelectorAll('[data-direction]').forEach(button => { button.disabled = !running || trial.mode === 'automatic'; });
    surface.dataset.running = String(running);
    surface.dataset.automatic = String(trial.mode === 'automatic');
    $('#agency-assessment').hidden = trial.status !== 'completed';
    $('#agency-authorship').value = String(session.results.get(trial.mode)?.authorship ?? '');
  }

  function paintResults() {
    const body = $('#agency-results');
    body.replaceChildren();
    for (const [mode, config] of Object.entries(modes)) {
      const result = session.results.get(mode);
      const row = document.createElement('tr');
      const heading = document.createElement('th');
      heading.scope = 'row'; heading.textContent = config.label;
      const note = document.createElement('small');
      note.textContent = mode === 'transfer' ? 'Facoltativa · controllo diretto' : 'Controllo umano diretto';
      // Testi espliciti in italiano; nessuna percentuale di autonomia dedotta.
      if (mode === 'automatic') note.textContent = 'Nessuna esecuzione motoria umana';
      if (mode === 'assisted') note.textContent = result ? `Intensità impostata: ${result.strength}%` : 'Controllo umano con correzione';
      heading.append(note); row.append(heading);
      if (!result) {
        const cell = document.createElement('td'); cell.colSpan = 6; cell.className = 'not-run'; cell.textContent = 'Non eseguita'; row.append(cell);
      } else {
        const values = [`${number(result.elapsed / 1000)} s`, `${number(result.meanDeviation)} u`, String(result.exits), `${number(result.insidePercent)}%`, result.meanCorrection === null ? 'Non applicabile' : `${number(result.meanCorrection)} u`, result.authorship ? `${result.authorship} / 5` : 'Non indicata'];
        values.forEach((value, i) => {
          const cell = document.createElement('td'); cell.textContent = value;
          if (i === 1 && mode === 'assisted') {
            const raw = document.createElement('small'); raw.textContent = `Originale: ${number(result.meanRawDeviation)} u`; cell.append(raw);
          }
          row.append(cell);
        });
      }
      body.append(row);
    }
  }

  function completed() {
    if (trial.status !== 'completed' || committed) return;
    committed = true;
    session.results.set(trial.mode, trial.result());
    cancelFrame(); releasePointer();
    announce('Prova completata. Il risultato è nel confronto; puoi ripetere o scegliere un’altra modalità.');
    paintControls(); paintResults();
    // Il tasto Stop diventa disabilitato; il focus resta su un controllo utilizzabile.
    if (document.activeElement?.disabled) $('#agency-start').focus({ preventScroll: true });
  }

  function animate(now) {
    if (disposed || trial.status !== 'running') return;
    if (trial.mode === 'automatic') { trial.advanceAutomatic(now); paintGeometry(); }
    else trial.updateClock(now);
    if (now - lastPaint > 100 || trial.status === 'completed') { paintMetrics(); lastPaint = now; }
    completed();
    if (trial.status === 'running') frame = requestAnimationFrame(animate);
  }

  function stop(message = 'Prova interrotta. Automazione e assistenza sono ferme; nessun risultato parziale è salvato.') {
    if (trial.status !== 'running') return;
    trial.interrupt(performance.now());
    cancelFrame(); releasePointer(); paintControls(); paintMetrics(); announce(message);
    if (document.activeElement?.disabled) $('#agency-start').focus({ preventScroll: true });
  }

  function reset(mode = trial.mode) {
    stop(); cancelFrame(); releasePointer();
    session.mode = mode;
    trial = new AgencyTrial(mode, session.strength);
    committed = false;
    paintControls(); paintGeometry(); paintMetrics();
    announce(`${modes[mode].label}. Prova pronta; premi Avvia. I risultati completati restano nel confronto.`);
  }

  function moved() { paintGeometry(); paintMetrics(); completed(); }
  function step(direction, amount = 8) {
    const [dx, dy] = directions[direction];
    trial.moveTo({ x: trial.raw.x + dx * amount, y: trial.raw.y + dy * amount }, performance.now());
    moved();
  }

  listen($('#agency-start'), 'click', () => {
    if (trial.status !== 'ready') reset();
    trial.start(performance.now());
    paintControls(); paintGeometry(); paintMetrics();
    announce(trial.mode === 'automatic' ? 'Automazione in corso. Puoi interrompere subito.' : 'Prova avviata. Trascina il cursore o usa le frecce. Raggiungi in ordine gli otto riferimenti.');
    if (trial.mode === 'automatic') $('#agency-stop').focus({ preventScroll: true });
    else surface.focus({ preventScroll: true });
    frame = requestAnimationFrame(animate);
  });
  listen($('#agency-stop'), 'click', () => stop());
  listen($('#agency-reset'), 'click', () => reset());
  root.querySelectorAll('[data-mode]').forEach(button => listen(button, 'click', () => reset(button.dataset.mode)));
  listen($('#agency-transfer'), 'click', () => { reset('transfer'); $('#agency-start').focus({ preventScroll: true }); });
  listen($('#agency-strength'), 'input', event => {
    session.strength = Number(event.target.value);
    trial.strength = session.strength;
    $('#agency-strength-value').value = `${session.strength}%`;
  });
  listen($('#agency-clear-results'), 'click', () => {
    session.results.clear(); session.strength = 60;
    reset('manual'); paintResults();
    announce('Tutti i risultati sono stati cancellati. Modalità manuale pronta.');
  });
  listen($('#agency-authorship'), 'change', event => {
    const result = session.results.get(trial.mode);
    if (trial.status === 'completed' && result) { result.authorship = event.target.value ? Number(event.target.value) : null; paintResults(); }
  });

  function coordinates(event) {
    const matrix = surface.getScreenCTM();
    return matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()) : null;
  }
  listen(surface, 'pointerdown', event => {
    if (trial.status !== 'running' || trial.mode === 'automatic' || pointer !== null || event.button !== 0) return;
    const point = coordinates(event);
    if (!point || distance(point, trial.output) > (event.pointerType === 'touch' ? 52 : 28)) { announce('Riprendi il cursore dal punto in cui si trova, oppure usa le frecce.'); return; }
    event.preventDefault(); surface.focus({ preventScroll: true });
    pointer = event.pointerId; lastPointer = point; surface.setPointerCapture(pointer);
  });
  listen(surface, 'pointermove', event => {
    if (pointer !== event.pointerId || trial.status !== 'running') return;
    const coalesced = event.getCoalescedEvents?.() ?? [];
    for (const item of coalesced.length ? coalesced : [event]) {
      const point = coordinates(item);
      if (!point || !lastPointer) continue;
      trial.moveTo({ x: trial.raw.x + point.x - lastPointer.x, y: trial.raw.y + point.y - lastPointer.y }, performance.now());
      lastPointer = point;
      if (trial.status !== 'running') break;
    }
    moved();
  });
  listen(surface, 'pointerup', event => { if (pointer === event.pointerId) releasePointer(); });
  listen(surface, 'pointercancel', event => { if (pointer === event.pointerId) stop('Gesto annullato dal dispositivo. Prova interrotta, nessun risultato salvato.'); });
  listen(surface, 'lostpointercapture', () => { pointer = null; lastPointer = null; });
  listen(surface, 'keydown', event => {
    if (keys[event.key]) {
      event.preventDefault();
      if (trial.status === 'running' && trial.mode !== 'automatic') step(keys[event.key], event.shiftKey ? 3 : 8);
    }
  });
  root.querySelectorAll('[data-direction]').forEach(button => listen(button, 'click', () => step(button.dataset.direction)));
  listen(document, 'keydown', event => { if (event.key === 'Escape') stop(); });
  listen(document, 'visibilitychange', () => { if (document.hidden) stop('Scheda nascosta: prova interrotta per mantenere il controllo umano.'); });
  listen(document, 'click', event => { if (event.target.closest('[data-project-info]')) stop('Informazioni aperte: prova interrotta. Puoi riavviarla quando vuoi.'); });

  paintControls(); paintGeometry(); paintMetrics(); paintResults();
  announce(`${modes[trial.mode].label}. Scegli una modalità e avvia la prova.`);
  const cleanup = () => {
    disposed = true; trial.interrupt(performance.now()); cancelFrame(); releasePointer(); events.abort();
  };
  cleanup.presentation={stop,suspend:stop};
  return cleanup;
}
