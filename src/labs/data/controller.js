import { representations } from './ontology.js';
import { BIAS_CONFIG, generateDataset, trainingSet, groupNames } from './dataset.js';
import { predict } from './knn.js';
import { confusionMatrix, classificationMetrics } from './metrics.js';
import { CollapseExperiment, COLLAPSE_CONFIG, categories } from './generative.js';
import { scatter, distributions } from './charts.js';

const number = (value, decimals = 1) => value === null ? 'Non definita' : new Intl.NumberFormat('it-IT', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
const percent = value => value === null ? 'Non definita' : `${number(100 * value)}%`;
const label = value => value === 1 ? 'Positivo' : value === 0 ? 'Negativo' : 'Non classificato';

export function mountDataLab(main,{presentation=false}={}) {
  const root = main.querySelector('#data-lab');
  const $ = selector => root.querySelector(selector);
  const text = (selector, value) => { $(selector).textContent = value; };
  const events = new AbortController();
  const listen = (element, type, fn) => element.addEventListener(type, fn, { signal: events.signal });
  const dataset = generateDataset();
  const collapse = new CollapseExperiment();
  let representation = 0, triad = 0, rareCount = BIAS_CONFIG.presetRare, active = 'ontology';
  let training, predictions;
  const announce = message => text('#data-status', message);

  function selectExperiment(key, focus = false) {
    active = key;
    root.querySelectorAll('[data-experiment]').forEach(button => {
      const selected = button.dataset.experiment === key;
      button.setAttribute('aria-selected', String(selected)); button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus({ preventScroll: true });
    });
    for (const name of ['ontology', 'bias', 'collapse']) $(`#data-panel-${name}`).hidden = name !== key;
    announce({ ontology: 'Esperimento A. Scegli quale aspetto della persona rappresentare.', bias: 'Esperimento B. Modifica i rari nel training: il test resta invariato.', collapse: 'Esperimento C. Genera dataset successivi e confronta i due scenari.' }[key]);
  }

  function renderOntology() {
    const item = representations[representation];
    for (const key of ['label', 'value', 'kind', 'phenomenon', 'excluded', 'context', 'limit', 'time']) text(`#data-a-${key}`, item[key]);
    root.querySelectorAll('[data-representation]').forEach((button, i) => button.setAttribute('aria-pressed', String(i === representation)));
    root.querySelectorAll('[data-triad]').forEach((button, i) => button.setAttribute('aria-pressed', String(i === triad)));
    text('#data-triad-detail', [
      `Oggetto: la persona fittizia P-01, osservata rispetto a questo aspetto. ${item.phenomenon}`,
      `Segno: “${item.value}”. ${item.kind}. La convenzione rende comunicabile una selezione del fenomeno.`,
      `Soggetto interpretante: una persona attribuisce significato al segno. Contesto necessario: ${item.context}`,
    ][triad]);
  }

  function fillTable(selector, rows) {
    const fragment = document.createDocumentFragment();
    rows.forEach(values => {
      const row = document.createElement('tr');
      values.forEach((value, i) => {
        const cell = document.createElement(i === 0 ? 'th' : 'td');
        if (i === 0) cell.scope = 'row';
        cell.textContent = value; row.append(cell);
      });
      fragment.append(row);
    });
    $(selector).replaceChildren(fragment);
  }

  function renderProbe() {
    const index = Number($('#data-probe').value);
    const point = dataset.test[index], prediction = predictions[index];
    text('#data-probe-explanation', `${point.id} · Reale: ${groupNames[point.group]}. Predetto: ${label(prediction.label)}. Voti positivi ${prediction.votes[1]}/5, negativi ${prediction.votes[0]}/5. I vicini sono cerchiati nel training; il caso selezionato è cerchiato nel test.`);
    const neighbors = prediction.neighbors.map(({ sample, distance }) => {
      const item = document.createElement('li'); item.textContent = `${sample.id} · ${groupNames[sample.group]} · distanza ${number(distance, 3)}`; return item;
    });
    $('#data-neighbors').replaceChildren(...neighbors);
    scatter($('#data-training-plot'), training, null, null, prediction.neighbors.map(item => item.sample.id));
    scatter($('#data-test-plot'), dataset.test, predictions, point.id);
  }

  function renderBias() {
    training = trainingSet(dataset, rareCount);
    predictions = predict(training, dataset.test, BIAS_CONFIG.k);
    const matrix = confusionMatrix(dataset.test, predictions), metrics = classificationMetrics(matrix);
    $('#data-rare-count').value = rareCount;
    $('#data-rare-value').value = `${rareCount} / ${training.length}`;
    text('#data-training-n', `${training.length} campioni`);
    text('#data-training-summary', `Training: 160 negativi + 80 positivi comuni + ${rareCount} positivi rari = ${training.length} campioni. Test fisso: 144 negativi, 84 comuni e 12 rari (240 totali). Seed training ${BIAS_CONFIG.trainSeed}; test ${BIAS_CONFIG.testSeed}.`);
    for (const [key, value] of Object.entries({ accuracy: percent(metrics.accuracy), sensitivity: percent(metrics.sensitivity), 'rare-sensitivity': percent(metrics.rareSensitivity), fn: String(metrics.falseNegatives), tn: `${matrix.tn} · veri negativi`, fp: `${matrix.fp} · falsi positivi`, 'matrix-fn': `${matrix.fn} · falsi negativi`, tp: `${matrix.tp} · veri positivi` })) text(`#data-${key}`, value);
    text('#data-bias-reading', `Risultato calcolato: accuratezza ${percent(metrics.accuracy)}, sensibilità sui rari ${percent(metrics.rareSensitivity)} (${matrix.rareTP}/${matrix.rareTP + matrix.rareFN}); falsi positivi ${matrix.fp}. ${metrics.rareSensitivity < .5 ? 'Il risultato aggregato nasconde errori sul sottotipo raro.' : 'Il sottotipo raro è riconosciuto meglio rispetto al preset iniziale: controlla anche gli altri errori.'} Nessuna metrica qui certifica equità o validità clinica.`);
    fillTable('#data-training-rows', training.map(p => [p.id, groupNames[p.group], number(p.x, 3), number(p.y, 3)]));
    fillTable('#data-test-rows', dataset.test.map((p, i) => [p.id, groupNames[p.group], number(p.x, 3), number(p.y, 3), label(predictions[i].label), predictions[i].label === p.label ? 'Corretto' : 'Errore']));
    renderProbe();
  }

  function renderCollapse() {
    const snapshot = collapse.snapshot(), retained = Math.round(collapse.size * collapse.quota / 100);
    const retainedCounts = Array(categories.length).fill(0);
    collapse.reference.slice(0, retained).forEach(i => retainedCounts[i]++);
    $('#data-reference-quota').value = collapse.quota;
    $('#data-quota-value').value = `${collapse.quota}%`;
    text('#data-generation', `Generazione ${collapse.generation}`);
    text('#data-reference-count', `${collapse.generation === 0 ? 'Dalla prossima generazione: ' : ''}B: ${retained} record preservati + ${collapse.size - retained} generati · A: 200 generati`);
    for (const [name, values] of [['pure', snapshot.pure], ['mixed', snapshot.mixed]]) {
      text(`#data-${name}-present`, `${values.present} / 8`);
      text(`#data-${name}-rare`, `${percent(values.rareFrequency)} · ${values.rareCount}/200`);
      text(`#data-${name}-entropy`, `${number(values.entropy, 3)} bit`);
      text(`#data-${name}-distance`, number(values.distance, 3));
    }
    distributions($('#data-distribution-plot'), collapse.referenceCounts, collapse.pure, collapse.mixed,{rareOnly:presentation});
    fillTable('#data-distribution-rows', categories.map((name, i) => [name + (i >= 6 ? ' · rara' : ''), `${collapse.referenceCounts[i]} · ${percent(collapse.referenceCounts[i] / collapse.size)}`, `${collapse.pure[i]} · ${percent(collapse.pure[i] / collapse.size)}`, `${collapse.mixed[i]} · ${percent(collapse.mixed[i] / collapse.size)}`, `${retainedCounts[i]} / ${retained}`]));
    fillTable('#data-history-rows', collapse.history.map(s => [String(s.generation), `${s.pure.present} / ${s.mixed.present}`, `${percent(s.pure.rareFrequency)} / ${percent(s.mixed.rareFrequency)}`, `${number(s.pure.entropy, 3)} / ${number(s.mixed.entropy, 3)}`, `${number(s.pure.distance, 3)} / ${number(s.mixed.distance, 3)}`]));
    const absent = categories.filter((_, i) => collapse.pure[i] === 0);
    text('#data-collapse-reading', collapse.generation === 0 ? 'Condizioni iniziali uguali: otto categorie presenti in entrambi gli scenari. Genera dieci generazioni per esplorare il preset riproducibile, non una media statistica su molti seed.' : `Generazione ${collapse.generation}: categorie assenti in A: ${absent.join(', ') || 'nessuna'}. In B sono presenti ${snapshot.mixed.present} categorie. Entropia e distanza possono oscillare: questa singola sequenza non garantisce il vantaggio di uno scenario su ogni metrica.`);
    for (const id of ['#data-next-generation', '#data-ten-generations']) $(id).disabled = collapse.generation >= COLLAPSE_CONFIG.maxGenerations;
  }

  root.querySelectorAll('[data-experiment]').forEach(button => {
    listen(button, 'click', () => selectExperiment(button.dataset.experiment));
    listen(button, 'keydown', event => {
      const order = ['ontology', 'bias', 'collapse'];
      let next;
      if (event.key === 'ArrowRight') next = (order.indexOf(active) + 1) % 3;
      if (event.key === 'ArrowLeft') next = (order.indexOf(active) + 2) % 3;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = 2;
      if (next !== undefined) { event.preventDefault(); selectExperiment(order[next], true); }
    });
  });
  root.querySelectorAll('[data-next]').forEach(button => listen(button, 'click', () => {
    selectExperiment(button.dataset.next, true);
    $('.data-tabs').scrollIntoView({ block: 'start' });
  }));
  root.querySelectorAll('[data-representation]').forEach(button => listen(button, 'click', () => {
    representation = Number(button.dataset.representation); renderOntology(); announce(`Rappresentazione: ${representations[representation].label}. Tutti i valori sono fittizi.`);
  }));
  root.querySelectorAll('[data-triad]').forEach(button => listen(button, 'click', () => { triad = Number(button.dataset.triad); renderOntology(); announce($('#data-triad-detail').textContent); }));
  const probeOptions = dataset.test.map((point, i) => {
    const option = document.createElement('option'); option.value = i; option.textContent = `${point.id} · ${groupNames[point.group]}`; return option;
  });
  $('#data-probe').replaceChildren(...probeOptions);
  $('#data-probe').value = dataset.test.findIndex(point => point.group === 'rare');
  listen($('#data-probe'), 'change', () => { renderProbe(); announce($('#data-probe-explanation').textContent); });
  function setRare(n) { rareCount = n; renderBias(); announce(`Training aggiornato: ${training.length} campioni. ${$('#data-bias-reading').textContent}`); }
  listen($('#data-rare-count'), 'input', event => setRare(Number(event.target.value)));
  listen($('#data-balance'), 'click', () => setRare(BIAS_CONFIG.maxRare));
  for (const id of ['#data-bias-preset', '#data-bias-reset']) listen($(id), 'click', () => setRare(BIAS_CONFIG.presetRare));
  listen($('#data-reference-quota'), 'input', event => {
    collapse.reset(Number(event.target.value)); renderCollapse(); announce(`Quota ${collapse.quota}%. Entrambi gli scenari ripartono dalla generazione 0.`);
  });
  for (const [id, steps] of [['#data-next-generation', 1], ['#data-ten-generations', 10]]) listen($(id), 'click', () => {
    collapse.step(steps); renderCollapse(); announce($('#data-collapse-reading').textContent);
  });
  listen($('#data-collapse-reset'), 'click', () => { collapse.reset(); renderCollapse(); announce('Esperimento C ripristinato alla generazione 0. La quota selezionata resta invariata.'); });
  listen($('#data-reset-all'), 'click', () => {
    representation = 0; triad = 0; rareCount = BIAS_CONFIG.presetRare;
    $('#data-probe').value = dataset.test.findIndex(point => point.group === 'rare');
    collapse.reset(COLLAPSE_CONFIG.quota);
    renderOntology(); renderBias(); renderCollapse(); selectExperiment('ontology');
    announce('Percorso demo ripristinato: rappresentazione matricola, rari sottorappresentati e scenari alla generazione 0, quota 25%.');
  });
  renderOntology(); renderBias(); renderCollapse(); selectExperiment('ontology');
  const cleanup=()=>events.abort();
  cleanup.presentation={select:key=>selectExperiment(key),stop:()=>announce('Nessun processo automatico: i calcoli avanzano solo su richiesta.')};
  return cleanup;
}
