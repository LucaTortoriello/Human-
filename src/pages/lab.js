import { labs } from '../labs/registry.js';
import { icon } from '../components/icons.js';
import { courseNotes } from '../components/course-notes.js';

export function renderLab(lab) {
  const index = labs.indexOf(lab);
  const previous = labs[index - 1];
  const next = labs[index + 1];
  const back = `<a class="back-link" href="#/">${icon('back', 17)}Tutti i laboratori</a>`;
  const navigation = `<nav class="page-navigation" aria-label="Percorso tra i laboratori">
      <a class="button button-secondary" href="${previous ? `#/labs/${previous.id}` : '#/'}">${icon('back', 16)}${previous ? 'Laboratorio precedente' : 'Panoramica'}</a>
      <a class="button button-primary" href="${next ? `#/labs/${next.id}` : '#/'}">${next ? 'Laboratorio successivo' : 'Torna alla panoramica'}${icon('arrow', 16)}</a>
    </nav>`;
  if (lab.render) return `${back}${lab.render()}${courseNotes(lab.id)}${navigation}`;
  return `${back}
    <section class="lab-hero" aria-labelledby="lab-title">
      <div class="lab-hero-top"><span class="lab-icon">${icon(lab.icon, 24)}</span><div><p class="eyebrow">LABORATORIO ${lab.number} / 05</p><span class="status-label">Simulazione da sviluppare</span></div></div>
      <h1 id="lab-title">${lab.title}</h1><p class="lab-question">${lab.question}</p><p class="lab-intro">${lab.intro}</p>
      <div class="tag-list" aria-label="Temi del laboratorio">${lab.topics.map(topic => `<span class="tag">${topic}</span>`).join('')}</div>
    </section>
    <div class="lab-detail-grid">
      <section class="panel" aria-labelledby="objectives-title"><p class="eyebrow muted">COSA ESPLOREREMO</p><h2 id="objectives-title">Obiettivi del laboratorio</h2><ul class="objective-list">${lab.objectives.map(objective => `<li>${objective}</li>`).join('')}</ul></section>
      <section class="panel placeholder-panel" aria-labelledby="experience-title"><span class="lab-icon">${icon('layers', 24)}</span><h2 id="experience-title">L’esperienza prende forma.</h2><p>${lab.planned}</p><span class="eyebrow">AREA RISERVATA ALLA FUTURA SIMULAZIONE</span></section>
    </div>
    <p class="notice lab-notice">${lab.boundary}</p>
    ${navigation}`;
}
