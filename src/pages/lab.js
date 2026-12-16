import { labs } from '../labs/registry.js';
import { icon } from '../components/icons.js';


export function renderLab(lab) {
  const index = labs.indexOf(lab);
  const previous = labs[index - 1];
  const next = labs[index + 1];
  const back = `<a class="back-link" href="#/">${icon('back', 17)}Tutti i laboratori</a>`;
  const navigation = `<nav class="page-navigation" aria-label="Percorso tra i laboratori">
      <a class="button button-secondary" href="${previous ? `#/labs/${previous.id}` : '#/'}">${icon('back', 16)}${previous ? 'Laboratorio precedente' : 'Panoramica'}</a>
      <a class="button button-primary" href="${next ? `#/labs/${next.id}` : '#/'}">${next ? 'Laboratorio successivo' : 'Torna alla panoramica'}${icon('arrow', 16)}</a>
    </nav>`;
  return `${back}${lab.render()}${navigation}`;
}
