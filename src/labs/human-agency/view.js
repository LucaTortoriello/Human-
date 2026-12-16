import { icon } from '../../components/icons.js';
import { CONFIG, ideal, pathData, checkpoints } from './geometry.js';
import { modes } from './model.js';

export function renderAgency() {
  const titleTag='h1'; return `<section id="agency-lab" aria-labelledby="agency-title">
    <header class="agency-heading"><div><p class="eyebrow">HUMAN AGENCY LAB / SIMULAZIONE DIDATTICA</p><${titleTag} id="agency-title">Il paradosso dell’automazione</${titleTag}><p>Più automazione significa necessariamente più autonomia?</p></div><span class="agency-demo-label">${icon('clock', 16)}Percorso demo · 45–60 s</span></header>
    <p class="agency-purpose">Segui la curva e confronta tre forme di controllo. <strong>La precisione del sistema e l’autonomia della persona sono domande diverse.</strong></p>
    <div id="pr-agency-modes" class="agency-modes" role="group" aria-label="Modalità del movimento">
      ${['manual', 'automatic', 'assisted'].map((key, i) => `<button class="agency-mode" data-mode="${key}" aria-pressed="false"><span class="eyebrow">MODALITÀ ${'ABC'[i]}</span><strong>${modes[key].label.slice(4)}</strong><span>${['Controllo diretto, nessuna correzione', 'Il codice esegue, tu osservi', 'Controllo umano, correzione parziale'][i]}</span></button>`).join('')}
    </div>
    <div id="pr-agency-config" class="agency-config"><p id="agency-mode-note"></p><div class="agency-slider"><label for="agency-strength">Intensità impostata <output id="agency-strength-value" for="agency-strength">60%</output></label><input id="agency-strength" type="range" min="0" max="100" step="5" value="60" aria-describedby="agency-strength-help"><span id="agency-strength-help">Parametro dimostrativo · regolabile prima della prova C</span></div></div>
    <section id="pr-agency-exercise" class="agency-exercise" aria-labelledby="exercise-title">
      <div class="agency-toolbar"><div><h2 id="exercise-title">Un percorso. Tre modi di agire.</h2><p id="agency-state" role="status" aria-live="polite">Scegli una modalità e avvia la prova.</p></div><div class="agency-actions"><button class="button button-primary" id="agency-start">${icon('arrow', 16)}Avvia prova</button><button class="button agency-stop" id="agency-stop" disabled>Interrompi subito</button><button class="button button-secondary" id="agency-reset">Reset prova</button></div></div>
      <p class="agency-instruction" id="agency-input-help">Dopo l’avvio trascina il cursore, usa le frecce sull’area (Shift: passo fine) o i pulsanti direzionali.</p>
      <svg id="agency-surface" class="agency-surface" viewBox="0 0 800 360" tabindex="0" role="group" aria-labelledby="surface-title" aria-describedby="agency-input-help agency-progress">
        <title id="surface-title">Percorso motorio: dal punto iniziale a sinistra all’arrivo a destra, passando in ordine per otto riferimenti</title>
        <defs><pattern id="agency-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#dce7e5" stroke-width=".6"/></pattern></defs>
        <rect width="800" height="360" rx="8" fill="url(#agency-grid)"/>
        <path d="${pathData(ideal)}" fill="none" stroke="#dbece6" stroke-width="${CONFIG.tolerance * 2}" stroke-linecap="round"/>
        <path d="${pathData(ideal)}" fill="none" stroke="#718f87" stroke-width="1.5" stroke-dasharray="5 5"/>
        ${checkpoints.map((p, i) => `<g class="agency-gate" data-gate="${i}" aria-hidden="true"><circle cx="${p.x}" cy="${p.y}" r="4"/><text x="${p.x}" y="${p.y + 32}">${i + 1}</text></g>`).join('')}
        <text x="60" y="218" class="agency-end-label" text-anchor="middle">INIZIO</text><text x="740" y="154" class="agency-end-label" text-anchor="middle">ARRIVO</text>
        <circle cx="60" cy="180" r="9" fill="white" stroke="#146b61" stroke-width="2"/>
        <circle cx="740" cy="180" r="12" fill="none" stroke="#146b61" stroke-width="2"/>
        <path id="agency-raw-path" fill="none" stroke="#40506d" stroke-width="2" stroke-dasharray="6 4" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="agency-output-path" fill="none" stroke="#146b61" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <line id="agency-correction-line" x1="60" y1="180" x2="60" y2="180" stroke="#9b5b28" stroke-width="1.5"/>
        <circle id="agency-raw-cursor" cx="60" cy="180" r="5" fill="white" stroke="#40506d" stroke-width="2"/>
        <circle id="agency-cursor" cx="60" cy="180" r="8" fill="#146b61" stroke="white" stroke-width="3"/>
      </svg>
      <div class="agency-stage-footer"><div><div class="agency-legend" aria-label="Legenda delle traiettorie"><span><i class="line-ideal"></i>Ideale e corridoio ±18 u</span><span><i class="line-raw"></i>Comando umano originale</span><span><i class="line-output"></i>Movimento risultante</span></div><p id="agency-progress">Riferimenti raggiunti: 0 / 8. Le coordinate sono disponibili qui durante il movimento.</p></div><div class="agency-dpad" role="group" aria-label="Controlli alternativi del cursore"><button data-direction="left" aria-label="Muovi a sinistra">←</button><button data-direction="up" aria-label="Muovi in alto">↑</button><button data-direction="down" aria-label="Muovi in basso">↓</button><button data-direction="right" aria-label="Muovi a destra">→</button></div></div>
    </section>
    <section id="pr-agency-metrics" aria-labelledby="metrics-title"><div class="section-heading"><h2 id="metrics-title">Misure della prova corrente</h2><span class="muted">Osservazioni geometriche, non indici di autonomia</span></div><dl class="agency-metrics">
      ${[['elapsed', 'Tempo', 'Dall’avvio; finale solo se completata'], ['deviation', 'Deviazione media', 'Distanza del movimento dall’ideale'], ].map(([key, title, note]) => `<div><dt>${title}</dt><dd id="metric-${key}">—</dd><small>${note}</small></div>`).join('')}
    </dl><p id="agency-sample-note" class="agency-small">Nessun campione registrato.</p></section>
    <section aria-labelledby="comparison-title" class="agency-comparison"><div class="section-heading"><div><p class="eyebrow muted">PRESTAZIONE E PARTECIPAZIONE</p><h2 id="comparison-title">Confronta le esperienze</h2></div><button class="button button-secondary" id="agency-clear-results">Reset tutti i risultati</button></div>
      <p class="agency-small">Resta l’ultima prova completata per modalità. Una prova interrotta non la sostituisce. Risultati conservati solo in questa scheda, fino al ricaricamento.</p>
      <div class="agency-table-scroll" tabindex="0" role="region" aria-label="Tabella comparativa, scorribile orizzontalmente"><table class="agency-table"><caption>Misure delle prove completate · u = unità logiche SVG, non unità corporee</caption><thead><tr><th scope="col">Modalità</th><th scope="col">Tempo</th><th scope="col">Deviazione media</th></tr></thead><tbody id="agency-results"></tbody></table></div>
      <details class="agency-method"><summary>Come sono calcolate le misure?</summary><p>Tempo dall’avvio all’arrivo, comprese esitazioni e riprese. Deviazione: distanza media dalla linea ideale dei campioni raccolti ogni 4 unità SVG. L’automatico percorre la linea in 5 secondi per costruzione; l’assistito corregge parzialmente il comando solo durante il movimento umano. Dispositivo, velocità e assistenza influenzano il confronto. Non è un protocollo sperimentale e non misura autonomia o apprendimento.</p></details>
      <details class="agency-method agency-path-description"><summary>Descrizione testuale del percorso e riferimenti</summary><p>Parti da x 60, y 180. La curva sale verso y 86, scende verso y 274 e risale fino all’arrivo x 740, y 180. L’asse x cresce verso destra, l’asse y verso il basso. Raggiungi i riferimenti in ordine; posizione corrente e prossimo riferimento sono riportati sotto l’area di movimento.</p><ol>${checkpoints.map(p => `<li>x ${p.x.toFixed(1).replace('.', ',')}, y ${p.y.toFixed(1).replace('.', ',')} u</li>`).join('')}</ol></details>
    </section>
    <section class="agency-conclusion" aria-labelledby="conclusion-title"><span class="eyebrow">LA DOMANDA CHE RESTA</span><h2 id="conclusion-title">Un percorso perfetto. Ma chi ha agito?</h2><p>La macchina può eseguire bene il compito. La partecipazione, l’autonomia e le opportunità di esercitare capacità richiedono una valutazione umana del contesto. Quale forma di aiuto sceglieresti, e per quale finalità?</p><span>Simulazione didattica · Nessuna capacità clinica validata</span></section>
  </section>`;
}
